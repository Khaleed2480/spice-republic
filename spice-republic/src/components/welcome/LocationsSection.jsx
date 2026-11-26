import { Check, Clock } from 'lucide-react'
import { BRANCHES } from '../../data/branches'
import { useOrderStore } from '../../store/useOrderStore'

export default function LocationsSection() {
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)
  const setSelectedBranch = useOrderStore((state) => state.setSelectedBranch)

  return (
    <section id="locations" className="bg-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-charcoal/60 mb-2">
              Demonstration Locations
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-charcoal tracking-tight">
              Select your nearest kitchen.
            </h2>
          </div>

          <p className="text-sm text-charcoal/65">
            Choose a branch to preview delivery and counter pickup times.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRANCHES.map((branch) => {
            const isSelected = branch.id === selectedBranchId

            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedBranch(branch.id)}
                aria-pressed={isSelected}
                className={`text-left rounded-xl p-6 bg-white transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[1.5px] border-republic-red shadow-xs'
                    : 'border border-charcoal/15 hover:border-charcoal/30'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-base text-charcoal">
                      {branch.name}
                    </h3>
                    <p className="text-xs text-charcoal/65 mt-1">
                      {branch.address}
                    </p>
                  </div>

                  {isSelected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-republic-red shrink-0">
                      <Check className="w-3.5 h-3.5" />
                      <span>Selected</span>
                    </span>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-charcoal/10 flex items-center gap-2 text-xs text-charcoal/65">
                  <Clock className="w-3.5 h-3.5 text-golden-accent shrink-0" />
                  <span>
                    {branch.closingTime} · {branch.prepTime}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}