import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../LoginPage/LoginPage.css'

// Steps: 1 = enter email, 2 = verify OTP, 3 = set new password
function ForgotPasswordPage() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const navigate = useNavigate()

  // Step 1: send OTP to email
  const handleSendOtp = (e) => {
    e.preventDefault()
    setError('')
    // Backend endpoint to send OTP (not wired up yet)
    console.log('Send OTP to', email)
    setMessage(`We sent a 6-digit code to ${email}`)
    setStep(2)
  }

  // Step 2: check the OTP
  const handleVerifyOtp = (e) => {
    e.preventDefault()
    setError('')
    if (otp.length !== 6) {
      setError('Enter the 6-digit code')
      return
    }
    // Backend endpoint to verify OTP (not wired up yet)
    console.log('Verify OTP', otp)
    setMessage('')
    setStep(3)
  }

  // Step 3: save the new password
  const handleResetPassword = (e) => {
    e.preventDefault()
    setError('')
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    // Backend endpoint to reset password (not wired up yet)
    console.log('Reset password for', email)
    navigate('/login')
  }

  const inputStyle =
    'w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-900 transition focus:border-[#a0391d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#a0391d]/20'

  const buttonStyle =
    'w-full cursor-pointer rounded-lg bg-[#a0391d] py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-[#862f17]'

  const titles = {
    1: ['Forgot password?', 'Enter your email to get a reset code'],
    2: ['Verify code', 'Enter the code sent to your email'],
    3: ['New password', 'Create a new password for your account'],
  }

  const submitHandlers = { 1: handleSendOtp, 2: handleVerifyOtp, 3: handleResetPassword }

  return (
    <main className="login-page flex min-h-screen items-center justify-center bg-[#f7f7ff] px-4">
      <form
        onSubmit={submitHandlers[step]}
        className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xl"
      >
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">{titles[step][0]}</h1>
          <p className="mt-1 text-sm text-slate-500">{titles[step][1]}</p>
        </div>

        {/* Step bar */}
        <div className="flex gap-2">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`h-1.5 flex-1 rounded-full ${n <= step ? 'bg-[#a0391d]' : 'bg-slate-200'}`}
            />
          ))}
        </div>

        {/* Info message */}
        {message && (
          <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{message}</p>
        )}

        {/* Step 1: Email */}
        {step === 1 && (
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
        )}

        {/* Step 2: OTP */}
        {step === 2 && (
          <div className="space-y-1">
            <label htmlFor="otp" className="text-sm font-medium text-slate-700">
              Verification code
            </label>
            <input
              id="otp"
              type="text"
              required
              inputMode="numeric"
              maxLength={6}
              placeholder="------"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className={`${inputStyle} text-center text-xl tracking-[0.5em]`}
            />
            <button
              type="button"
              onClick={handleSendOtp}
              className="cursor-pointer text-sm text-[#a0391d] hover:underline"
            >
              Resend code
            </button>
          </div>
        )}

        {/* Step 3: New password */}
        {step === 3 && (
          <>
            <div className="space-y-1">
              <label htmlFor="newPassword" className="text-sm font-medium text-slate-700">
                New password
              </label>
              <div className="relative">
                <input
                  id="newPassword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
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
            </div>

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
          </>
        )}

        {/* Error message */}
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Main button */}
        <button type="submit" className={buttonStyle}>
          {step === 1 && 'Send code'}
          {step === 2 && 'Verify code'}
          {step === 3 && 'Reset password'}
        </button>

        {/* Back to login */}
        <p className="text-center text-sm text-slate-600">
          Remember your password?{' '}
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

export default ForgotPasswordPage
