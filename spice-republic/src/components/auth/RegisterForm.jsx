import { useState } from 'react'
import { AlertCircle, CheckCircle2, Circle, Eye, EyeOff } from 'lucide-react'
import { useAuthStore } from '../../store/useAuthStore'

export default function RegisterForm({ onSuccess, onSwitchToLogin }) {
  const registerAccount = useAuthStore((state) => state.registerAccount)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const hasMinLength = formData.password.length >= 8
  const hasLetterAndNumber =
    /[A-Za-z]/.test(formData.password) && /\d/.test(formData.password)

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}

    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    const digitsOnly = formData.phone.replace(/\D/g, '')
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid phone number (at least 10 digits).'
    }

    if (!hasMinLength || !hasLetterAndNumber) {
      nextErrors.password =
        'Password must be at least 8 characters and include a letter and number.'
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    registerAccount({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
    })
    onSuccess()
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm text-charcoal bg-white border rounded-md placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-republic-red/20 transition-colors'

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="font-display font-bold text-2xl text-charcoal tracking-tight">
        Create your account
      </h2>
      <p className="text-xs sm:text-sm text-charcoal/65 mt-1 mb-6">
        Save your delivery details, reorder favourites faster, and collect
        rewards.
      </p>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="register-name"
            className="block text-xs font-semibold text-charcoal mb-1.5"
          >
            Full name
          </label>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange('fullName')}
            placeholder="e.g. Amara Okafor"
            className={`${inputBase} ${
              errors.fullName
                ? 'border-republic-red'
                : 'border-charcoal/15 focus:border-republic-red'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-republic-red">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="register-email"
              className="block text-xs font-semibold text-charcoal mb-1.5"
            >
              Email address
            </label>
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder="name@example.com"
              className={`${inputBase} ${
                errors.email
                  ? 'border-republic-red'
                  : 'border-charcoal/15 focus:border-republic-red'
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-republic-red">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-phone"
              className="block text-xs font-semibold text-charcoal mb-1.5"
            >
              Phone number
            </label>
            <input
              id="register-phone"
              type="tel"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange('phone')}
              placeholder="+234 800 000 0000"
              className={`${inputBase} ${
                errors.phone
                  ? 'border-republic-red'
                  : 'border-charcoal/15 focus:border-republic-red'
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-republic-red">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="block text-xs font-semibold text-charcoal mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange('password')}
              placeholder="At least 8 characters"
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

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <span
              className={`inline-flex items-center gap-1 ${
                hasMinLength ? 'text-emerald-700 font-medium' : 'text-charcoal/55'
              }`}
            >
              {hasMinLength ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <Circle className="w-3.5 h-3.5" />
              )}
              <span>8+ characters</span>
            </span>

            <span
              className={`inline-flex items-center gap-1 ${
                hasLetterAndNumber
                  ? 'text-emerald-700 font-medium'
                  : 'text-charcoal/55'
              }`}
            >
              {hasLetterAndNumber ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <Circle className="w-3.5 h-3.5" />
              )}
              <span>Letter &amp; number</span>
            </span>
          </div>

          {errors.password && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-republic-red">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.password}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-confirm-password"
            className="block text-xs font-semibold text-charcoal mb-1.5"
          >
            Confirm password
          </label>
          <div className="relative">
            <input
              id="register-confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={formData.confirmPassword}
              onChange={handleChange('confirmPassword')}
              placeholder="Re-enter your password"
              className={`${inputBase} pr-10 ${
                errors.confirmPassword
                  ? 'border-republic-red'
                  : 'border-charcoal/15 focus:border-republic-red'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? 'Hide confirm password'
                  : 'Show confirm password'
              }
              className="absolute inset-y-0 right-0 px-3 flex items-center text-charcoal/50 hover:text-charcoal cursor-pointer"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-republic-red">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.confirmPassword}</span>
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full py-3 px-4 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        Create Account
      </button>

      <p className="mt-4 text-center text-xs text-charcoal/65">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-semibold text-republic-red hover:underline cursor-pointer"
        >
          Sign in instead
        </button>
      </p>
    </form>
  )
}