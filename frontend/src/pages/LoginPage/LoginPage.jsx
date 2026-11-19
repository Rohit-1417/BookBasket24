import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginPage.css'
import { loginUser } from '../../services/authService'
import { GoogleLogin } from '@react-oauth/google'
import { googleLogin } from '../../services/authService'


function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true);
    setError("");

    try {
      const data = await loginUser(email, password);

      console.log("Login successful:", data);

      // Save user details (if returned by backend)
      localStorage.setItem("user", JSON.stringify(data));
      window.dispatchEvent(new Event("authChanged"));

      // redirect to home page
      navigate("/");

    } catch (err) {
      setError(
        err.response?.data?.detail || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }


  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setError('')
      setLoading(true)

      const credential = credentialResponse.credential

      if (!credential) {
        throw new Error('Google credential not received')
      }

      const data = await googleLogin(credential)

      localStorage.setItem('user', JSON.stringify(data.user))

      if (data.access_token) {
        localStorage.setItem('access_token', data.access_token)
      }

      window.dispatchEvent(new Event('authChanged'))

      navigate('/')
    } catch (error) {
      console.error('Google login error:', error)

      setError(
        error.response?.data?.detail ||
        error.message ||
        'Google login failed'
      )
    } finally {
      setLoading(false)
    }
  }

  const inputStyle =
    'w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-900 transition focus:border-[#a0391d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#a0391d]/20'

  return (
    <main className="login-page flex min-h-screen items-center justify-center bg-[#f7f7ff] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xl"
      >
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">Login to your BookBasket24 account</p>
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
              placeholder="Enter your password"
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
          <button
            type="button"
            onClick={() => navigate('/forgot-password')}
            className="cursor-pointer text-sm text-[#a0391d] hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {/* Login */}
        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-[#a0391d] py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-[#862f17]"
        >
          Login
        </button>

        {/* Or divider */}
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          <span>or</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        {/* Google login */}
        <div className="flex justify-center mt-4">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google login failed. Please try again.')}
            text="signin_with"
            theme="outline"
            size="large"
            shape="rectangular"
            width="350"
          />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          <span>New to BookBasket24 ?</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        {/* Create account */}
        <button
          type="button"
          onClick={() => navigate('/register')}
          className="w-full cursor-pointer rounded-lg border border-[#a0391d] py-2.5 font-semibold text-[#a0391d] transition-colors hover:bg-[#a0391d]/10"
        >
          Create account
        </button>
      </form>
    </main>
  )
}

export default LoginPage
