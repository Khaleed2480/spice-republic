import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react'
import { HERO_SLIDES } from '../../data/heroSlides'

const SLIDE_DURATION_MS = 6000
const TICK_MS = 60

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [progress, setProgress] = useState(0)

  const currentSlide = HERO_SLIDES[activeIndex]

  const goToSlide = (index) => {
    setActiveIndex(index)
    setProgress(0)
  }

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    setProgress(0)
  }

  const goToPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    )
    setProgress(0)
  }

  useEffect(() => {
    if (isPaused) return

    const step = (TICK_MS / SLIDE_DURATION_MS) * 100
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIndex((idx) => (idx + 1) % HERO_SLIDES.length)
          return 0
        }
        return prev + step
      })
    }, TICK_MS)

    return () => clearInterval(timer)
  }, [isPaused])

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') goToNext()
    if (e.key === 'ArrowLeft') goToPrev()
  }

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="Featured restaurant showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative bg-charcoal text-white overflow-hidden focus:outline-none"
    >
      {/* Background Photography with Smooth Crossfade */}
      <div className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] flex flex-col justify-between">
        <div className="absolute inset-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.alt}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Dark Scrim for Effortless Readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-charcoal/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/25"
          />
        </div>

        {/* Slide Content Area */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="max-w-xl">
              <AnimatePresence mode="wait">
                <motion.div key={currentSlide.id}>
                  {/* Promotional Badge */}
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="inline-block px-3 py-1 rounded-sm bg-golden-accent text-charcoal text-xs font-semibold mb-4"
                  >
                    {currentSlide.badge}
                  </motion.span>

                  {/* Animated Heading */}
                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.35rem] text-white leading-[1.06] tracking-tight"
                  >
                    {currentSlide.heading}
                  </motion.h1>

                  {/* Description */}
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.12, ease: 'easeOut' }}
                    className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed"
                  >
                    {currentSlide.description}
                  </motion.p>

                  {/* CTA Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, delay: 0.18, ease: 'easeOut' }}
                    className="mt-7 flex flex-wrap items-center gap-3"
                  >
                    <a
                      href="#menu"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-sm font-semibold transition-colors"
                    >
                      <span>Order Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <a
                      href="#menu"
                      className="inline-flex items-center px-5 py-3 rounded-md bg-charcoal/55 hover:bg-charcoal/75 border border-white/25 text-white text-sm font-semibold transition-colors"
                    >
                      Explore Menu
                    </a>
                  </motion.div>

                  {/* Demonstration Info Line */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35, delay: 0.24 }}
                    className="mt-6 text-xs text-white/65"
                  >
                    {currentSlide.meta}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Control Dock */}
        <div className="relative z-10 bg-charcoal/90 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Slide Indicators + Progress Bar */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 flex-1 max-w-md">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex
                const fillPercent = isActive ? progress : index < activeIndex ? 100 : 0

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to slide ${slide.number}: ${slide.shortLabel}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="text-left group cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span
                        className={`font-semibold transition-colors ${
                          isActive
                            ? 'text-white'
                            : 'text-white/55 group-hover:text-white/80'
                        }`}
                      >
                        {slide.number}
                      </span>
                      <span
                        className={`transition-colors ${
                          isActive
                            ? 'text-white/90 font-medium'
                            : 'text-white/45 group-hover:text-white/75'
                        }`}
                      >
                        {slide.shortLabel}
                      </span>
                    </div>

                    <div className="h-0.5 w-full bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-golden-accent transition-[width] duration-75 ease-linear"
                        style={{ width: isActive ? `${fillPercent}%` : '0%' }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Counter, Prev/Next & Pause/Play */}
            <div className="flex items-center justify-between sm:justify-end gap-2">
              <span className="text-xs text-white/75 mr-1.5 tabular-nums">
                {activeIndex + 1} / {HERO_SLIDES.length}
              </span>

              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-md border border-white/20 hover:border-white/50 focus-visible:border-golden-accent flex items-center justify-center text-white/85 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="w-8 h-8 rounded-md border border-white/20 hover:border-golden-accent focus-visible:border-golden-accent flex items-center justify-center text-white/85 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Play hero carousel' : 'Pause hero carousel'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/20 hover:border-white/50 text-xs font-medium text-white/90 hover:text-white transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}