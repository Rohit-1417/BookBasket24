import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginPage.css'
import { loginUser } from '../../services/authService'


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
        <button
          type="button"
          onClick={() => console.log('Google login clicked')}
          className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white py-2.5 font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        >
          <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
          </svg>
          Continue with Google
        </button>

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
