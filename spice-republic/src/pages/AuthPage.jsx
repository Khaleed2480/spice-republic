import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import AuthHeader from '../components/auth/AuthHeader'
import AuthContextCard from '../components/auth/AuthContextCard'
import RegisterForm from '../components/auth/RegisterForm'
import LoginForm from '../components/auth/LoginForm'
import PersonalisationForm from '../components/auth/PersonalisationForm'
import AuthFooter from '../components/auth/AuthFooter'

export default function AuthPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const mode = searchParams.get('mode') === 'login' ? 'login' : 'register'
  const [step, setStep] = useState('auth')

  const switchMode = (nextMode) => {
    setSearchParams({ mode: nextMode })
  }

  const handleAuthSuccess = () => {
    setStep('personalise')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleEnterHomepage = () => {
    navigate('/home')
  }

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <AuthHeader />

      <main className="flex-1 flex items-center py-10 lg:py-14">
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 flex">
              <AuthContextCard step={step} mode={mode} />
            </div>

            <div className="lg:col-span-7 bg-white border border-charcoal/10 rounded-xl p-6 sm:p-9 shadow-xs">
              {step === 'auth' && (
                <div
                  role="tablist"
                  aria-label="Account access mode"
                  className="flex p-1 bg-soft-grey rounded-lg border border-charcoal/5 mb-7"
                >
                  {[
                    { id: 'register', label: 'Create Account' },
                    { id: 'login', label: 'Sign In' },
                  ].map(({ id, label }) => {
                    const isActive = mode === id
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => switchMode(id)}
                        className={`relative flex-1 py-2.5 text-xs sm:text-sm rounded-md transition-colors cursor-pointer ${
                          isActive
                            ? 'text-charcoal font-semibold'
                            : 'text-charcoal/60 font-medium hover:text-charcoal'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="authTabPill"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 34,
                            }}
                            className="absolute inset-0 bg-white rounded-md shadow-xs border border-charcoal/5"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    )
                  })}
                </div>
              )}

              <AnimatePresence mode="wait">
                {step === 'auth' ? (
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  >
                    {mode === 'register' ? (
                      <RegisterForm
                        onSuccess={handleAuthSuccess}
                        onSwitchToLogin={() => switchMode('login')}
                      />
                    ) : (
                      <LoginForm
                        onSuccess={handleAuthSuccess}
                        onSwitchToRegister={() => switchMode('register')}
                      />
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="personalise"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  >
                    <PersonalisationForm
                      onComplete={handleEnterHomepage}
                      onSkip={handleEnterHomepage}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  )
}