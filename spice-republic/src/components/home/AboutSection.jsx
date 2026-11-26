import { Check, Clock, MapPin } from 'lucide-react'
import aboutKitchenImg from '../../assets/images/about/about-kitchen.jpg'
import { BRANCHES } from '../../data/branches'
import { useOrderStore } from '../../store/useOrderStore'

const KITCHEN_METRICS = [
  { value: '24 hrs', label: 'Signature Herb & Spice Marinade' },
  { value: '3', label: 'Demonstration Kitchens' },
  { value: '15–20m', label: 'Fresh Counter Preparation' },
]

export default function AboutSection() {
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)
  const setSelectedBranch = useOrderStore((state) => state.setSelectedBranch)

  return (
    <section
      id="about"
      className="bg-warm-cream border-b border-charcoal/10 py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Framed Kitchen Photo Card */}
          <div className="lg:col-span-6">
            <figure className="group bg-white rounded-xl border border-charcoal/10 overflow-hidden shadow-xs">
              <div className="aspect-[5/4] w-full overflow-hidden bg-soft-grey">
                <img
                  src={aboutKitchenImg}
                  alt="Chef grilling spiced chicken over open flame with bowls of fresh herbs and West African spices"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-5 py-3.5 flex items-center justify-between gap-4 bg-white border-t border-charcoal/10 text-xs">
                <span className="text-charcoal/65">
                  Open-flame grill &amp; spice prep inside our demonstration
                  kitchen
                </span>
                <span className="font-semibold text-republic-red shrink-0">
                  Prepared Daily
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Story, Metrics & Branch Switcher */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-republic-red mb-2">
              Section 06 &middot; About the Restaurant
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-charcoal leading-[1.1] tracking-tight">
              Honest Spice, Open Flame, Everyday Hospitality.
            </h2>

            <p className="mt-4 text-xs sm:text-sm text-charcoal/75 leading-relaxed">
              Spice Republic is built around a simple kitchen rule: bold West
              African flavour takes patience. Every chicken cut rests for 24
              hours in our signature blend of roasted peppers, thyme, ginger,
              and garlic before it ever meets the grill or fryer.
            </p>

            <p className="mt-3 text-xs sm:text-sm text-charcoal/75 leading-relaxed">
              Whether you are picking up a quick weekday jollof bowl on your way
              home or sharing a weekend platter with family, every plate is
              cooked in small batches for crisp texture and steady warmth.
            </p>

            {/* 3 Kitchen Metrics */}
            <div className="mt-7 py-5 border-t border-b border-charcoal/10 grid grid-cols-3 gap-4">
              {KITCHEN_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display font-bold text-2xl sm:text-3xl text-charcoal">
                    {metric.value}
                  </p>
                  <p className="text-[11px] sm:text-xs text-charcoal/60 mt-1 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Kitchen Switcher */}
            <div className="mt-6">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal mb-3">
                <MapPin className="w-3.5 h-3.5 text-republic-red" />
                <span>Switch Active Demonstration Kitchen</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {BRANCHES.map((branch) => {
                  const isSelected = branch.id === selectedBranchId

                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranch(branch.id)}
                      aria-pressed={isSelected}
                      className={`text-left p-3 rounded-lg transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-white border-[1.5px] border-republic-red shadow-xs'
                          : 'bg-white/80 border border-charcoal/15 hover:border-charcoal/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <span className="text-xs font-semibold text-charcoal leading-snug">
                          {branch.name}
                        </span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-republic-red shrink-0 mt-0.5" />
                        )}
                      </div>

                      <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-charcoal/60">
                        <Clock className="w-3 h-3 text-golden-accent shrink-0" />
                        <span>{branch.closingTime}</span>
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}