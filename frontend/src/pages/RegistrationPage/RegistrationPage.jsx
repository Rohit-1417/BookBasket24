import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../LoginPage/LoginPage.css'
import { GoogleLogin } from '@react-oauth/google'
import axios from 'axios'
import { registerUser } from "../../services/authService"
import { googleLogin } from '../../services/authService'

// Password rules shown under the password field
const passwordRules = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'One uppercase letter (A-Z)', test: (p) => /[A-Z]/.test(p) },
  { label: 'One lowercase letter (a-z)', test: (p) => /[a-z]/.test(p) },
  { label: 'One number (0-9)', test: (p) => /[0-9]/.test(p) },
  { label: 'One special character (!@#$...)', test: (p) => /[^A-Za-z0-9]/.test(p) },
]

function RegistrationPage() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Stop if any password rule is not met
    const failedRule = passwordRules.find((rule) => !rule.test(password))
    if (failedRule) {
      setError(`Password needs: ${failedRule.label.toLowerCase()}`)
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    try {
      setLoading(true)

      const response = await registerUser({
        username: username.trim(),
        email: email.trim(),
        password: password
      })

      // alert(response.message)

      // Redirect to login
      navigate('/login')

    } catch (error) {
      const message =
        error.response?.data?.detail ||
        'Registration failed. Please try again.'

      setError(
        typeof message === 'string'
          ? message
          : 'Please check your registration details.'
      )

    } finally {
      setLoading(false)
    }
  }


  const handleGoogleSuccess = async (credentialResponse) => {
    setError('')

    try {
      setLoading(true)

      const credential = credentialResponse.credential

      if (!credential) {
        throw new Error('Google credential not received')
      }

      // Send Google credential to FastAPI
      const data = await googleLogin(credential)

      // Save authenticated user
      localStorage.setItem('user', JSON.stringify(data.user))

      // Save application JWT if backend returns one
      if (data.access_token) {
        localStorage.setItem('access_token', data.access_token)
      }

      // Update Navbar
      window.dispatchEvent(new Event('authChanged'))

      // Navigate to home
      navigate('/')

    } catch (error) {
      console.error('Google login error:', error)

      setError(
        error.response?.data?.detail ||
        error.message ||
        'Google authentication failed'
      )
    } finally {
      setLoading(false)
    }
  }



  const inputStyle =
    'w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-900 transition focus:border-[#a0391d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#a0391d]/20'

  return (
    <main className="login-page flex min-h-screen items-center justify-center bg-[#f7f7ff] px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xl"
      >
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Create account</h1>
          <p className="mt-1 text-sm text-slate-500">Join BookBasket24 today</p>
        </div>

        {/* Username */}
        <div className="space-y-1">
          <label htmlFor="username" className="text-sm font-medium text-slate-700">
            Username
          </label>
          <input
            id="username"
            type="text"
            required
            placeholder="Your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={inputStyle}
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputStyle}
          />
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium text-slate-700">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputStyle} pr-16`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-sm font-medium text-[#a0391d]"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          {/* Password rules checklist */}
          <ul className="mt-2 space-y-1 text-xs">
            {passwordRules.map((rule) => {
              const passed = rule.test(password)
              return (
                <li
                  key={rule.label}
                  className={`flex items-center gap-2 ${passed ? 'text-green-600' : 'text-slate-500'}`}
                >
                  <span aria-hidden="true">{passed ? '✓' : '•'}</span>
                  {rule.label}
                </li>
              )
            })}
          </ul>
        </div>

        {/* Confirm password */}
        <div className="space-y-1">
          <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            required
            placeholder="Enter the password again"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={inputStyle}
          />
        </div>

        {/* Error message */}
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Register */}
        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-lg bg-[#a0391d] py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-[#862f17] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Creating account...' : 'Create account'}
        </button>

        {/* Or divider */}
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          <span>or</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        {/* Google sign up */}
        {/* Google Sign Up */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => {
              setError('Google sign up failed. Please try again.')
            }}
            text="signup_with"
            theme="outline"
            size="large"
            shape="rectangular"
            width="350"
          />
        </div>

        {/* Already have an account */}
        <p className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="cursor-pointer font-semibold text-[#a0391d] hover:underline"
          >
            Login
          </button>
        </p>
      </form>
    </main>
  )
}

export default RegistrationPage
