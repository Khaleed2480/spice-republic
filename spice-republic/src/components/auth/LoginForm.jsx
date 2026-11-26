import { useState } from 'react'
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { useAuthStore } from '../../store/useAuthStore'

export default function LoginForm({ onSuccess, onSwitchToRegister }) {
  const loginAccount = useAuthStore((state) => state.loginAccount)

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const [showForgotBox, setShowForgotBox] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetSent, setResetSent] = useState(false)

  const validate = () => {
    const nextErrors = {}
    const trimmed = identifier.trim()

    if (!trimmed) {
      nextErrors.identifier = 'Enter your email address or phone number.'
    } else if (trimmed.includes('@')) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        nextErrors.identifier = 'Enter a valid email address.'
      }
    } else if (trimmed.replace(/\D/g, '').length < 10) {
      nextErrors.identifier = 'Enter a valid email or 10+ digit phone number.'
    }

    if (!password) {
      nextErrors.password = 'Enter your password.'
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    loginAccount({ identifier, rememberMe })
    onSuccess()
  }

  const handleResetSend = () => {
    if (!resetEmail.trim()) return
    setResetSent(true)
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm text-charcoal bg-white border rounded-md placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-republic-red/20 transition-colors'

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="font-display font-bold text-2xl text-charcoal tracking-tight">
        Welcome back
      </h2>
      <p className="text-xs sm:text-sm text-charcoal/65 mt-1 mb-6">
        Sign in to access your saved addresses, favourites, and rewards.
      </p>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="login-identifier"
            className="block text-xs font-semibold text-charcoal mb-1.5"
          >
            Email or phone number
          </label>
          <input
            id="login-identifier"
            type="text"
            autoComplete="username"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value)
              if (errors.identifier) {
                setErrors((prev) => ({ ...prev, identifier: '' }))
              }
            }}
            placeholder="name@example.com or +234 800 000 0000"
            className={`${inputBase} ${
              errors.identifier
                ? 'border-republic-red'
                : 'border-charcoal/15 focus:border-republic-red'
            }`}
          />
          {errors.identifier && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-republic-red">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.identifier}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-xs font-semibold text-charcoal mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: '' }))
                }
              }}
              placeholder="Enter your password"
              className={`${inputBase} pr-10 ${
                errors.password
                  ? 'border-republic-red'
                  : 'border-charcoal/15 focus:border-republic-red'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 px-3 flex items-center text-charcoal/50 hover:text-charcoal cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-republic-red">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.password}</span>
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <label className="inline-flex items-center gap-2 text-xs text-charcoal/75 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-charcoal/25 accent-republic-red cursor-pointer"
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={() => {
              setShowForgotBox((prev) => !prev)
              setResetSent(false)
              if (!resetEmail && identifier) setResetEmail(identifier)
            }}
            className="text-xs font-semibold text-republic-red hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        {showForgotBox && (
          <div className="bg-warm-cream border border-charcoal/10 rounded-lg p-3.5 text-xs">
            {resetSent ? (
              <p className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Demo notice: A password reset link has been prepared for{' '}
                  <strong>{resetEmail}</strong>.
                </span>
              </p>
            ) : (
              <div className="space-y-2.5">
                <p className="text-charcoal/75">
                  Enter your email or phone to receive a demonstration reset
                  link:
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="flex-1 px-3 py-1.5 bg-white border border-charcoal/15 rounded-md text-xs text-charcoal focus:outline-none focus:border-republic-red"
                  />
                  <button
                    type="button"
                    onClick={handleResetSend}
                    className="px-3 py-1.5 bg-charcoal text-white font-semibold rounded-md hover:bg-charcoal/90 cursor-pointer shrink-0"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="mt-6 w-full py-3 px-4 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        Sign In
      </button>

      <p className="mt-4 text-center text-xs text-charcoal/65">
        New to Spice Republic?{' '}
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="font-semibold text-republic-red hover:underline cursor-pointer"
        >
          Create an account
        </button>
      </p>
    </form>
  )
}