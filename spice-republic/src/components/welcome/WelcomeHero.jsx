import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight, MapPin, Store, Truck } from 'lucide-react'
import { BRANCHES } from '../../data/branches'
import { FEATURED_SHOWCASE } from '../../data/welcomeData'
import { useOrderStore } from '../../store/useOrderStore'

const FADE_UP = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
}

export default function WelcomeHero() {
  const diningMode = useOrderStore((state) => state.diningMode)
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)
  const setDiningMode = useOrderStore((state) => state.setDiningMode)

  const selectedBranch =
    BRANCHES.find((branch) => branch.id === selectedBranchId) || BRANCHES[0]

  return (
    <section id="the-kitchen" className="bg-warm-cream border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div {...FADE_UP} className="lg:col-span-5">
            <p className="text-xs font-semibold text-republic-red tracking-wide mb-4">
              Freshly Marinated Daily · Delivery &amp; Store Pickup
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl text-charcoal leading-[1.08] tracking-tight">
              Crafted for Real Cravings, Served Fresh Every Day.
            </h1>

            <p className="mt-5 text-sm sm:text-base text-charcoal/75 leading-relaxed">
              Welcome to Spice Republic. Experience signature 24-hour marinated
              fried and flame-grilled chicken, smoky jollof rice, and crisp
              sides prepared to order from your nearest kitchen.
            </p>

            <div className="mt-7">
              <p className="text-xs font-medium text-charcoal/70 mb-2">
                How would you like your meal today?
              </p>

              <div
                role="group"
                aria-label="Dining mode"
                className="inline-flex w-full max-w-sm p-1 bg-soft-grey rounded-lg border border-charcoal/10"
              >
                {[
                  { id: 'delivery', label: 'Delivery', Icon: Truck },
                  { id: 'pickup', label: 'Store Pickup', Icon: Store },
                ].map(({ id, label, Icon }) => {
                  const isActive = diningMode === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDiningMode(id)}
                      aria-pressed={isActive}
                      className={`relative flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs sm:text-sm rounded-md transition-colors cursor-pointer ${
                        isActive
                          ? 'text-republic-red font-semibold'
                          : 'text-charcoal/70 font-medium hover:text-charcoal'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="diningModePill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 bg-white rounded-md shadow-xs border border-charcoal/5"
                        />
                      )}
                      <Icon className="relative z-10 w-4 h-4" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  )
                })}
              </div>

              <p className="mt-2.5 flex items-center gap-1.5 text-xs text-charcoal/70">
                <MapPin className="w-3.5 h-3.5 text-republic-red shrink-0" />
                <span>
                  {diningMode === 'delivery'
                    ? `Delivering from ${selectedBranch.name} · ${selectedBranch.deliveryEstimate}`
                    : `Pickup from ${selectedBranch.name} · ${selectedBranch.pickupEstimate}`}
                </span>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/auth?mode=register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-sm font-semibold transition-colors"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/auth?mode=login"
                className="inline-flex items-center px-5 py-3 rounded-md bg-white border border-charcoal/15 hover:bg-soft-grey/50 text-charcoal text-sm font-semibold transition-colors"
              >
                Existing customer? Sign In
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-charcoal/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-charcoal/60">
              <span>24-Hour Signature Marinade</span>
              <span>Flame-Grilled &amp; Crispy Classics</span>
              <span>Freshly Prepared Sides</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            {FEATURED_SHOWCASE.map((item) => (
              <article
                key={item.id}
                className="group bg-white rounded-xl border border-charcoal/10 overflow-hidden shadow-xs hover:border-charcoal/20 hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-soft-grey">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-4 bg-white">
                  <div>
                    <h2 className="text-sm font-semibold text-charcoal group-hover:text-republic-red transition-colors duration-300">
                      {item.title}
                    </h2>
                    <p className="text-xs text-charcoal/65 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <span
                    className={`text-xs shrink-0 ${
                      item.highlightTag
                        ? 'font-semibold text-republic-red'
                        : 'font-medium text-charcoal/60'
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}