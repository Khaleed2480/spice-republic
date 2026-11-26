import { Link } from 'react-router'
import { BRANCHES } from '../../data/branches'
import { useAuthStore } from '../../store/useAuthStore'
import { useOrderStore } from '../../store/useOrderStore'

export default function OrderContextBar() {
  const user = useAuthStore((state) => state.user)
  const preferences = useAuthStore((state) => state.preferences)
  const diningMode = useOrderStore((state) => state.diningMode)
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)

  const selectedBranch =
    BRANCHES.find((branch) => branch.id === selectedBranchId) || BRANCHES[0]

  const modeLabel = diningMode === 'delivery' ? 'Delivery' : 'Store Pickup'
  const signedInName = user?.fullName || 'Guest'

  return (
    <section
      aria-label="Active ordering details"
      className="bg-warm-cream border-b border-charcoal/10 py-5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-republic-red">
            Active Kitchen Session &middot; {modeLabel}
          </p>
          <p className="text-xs sm:text-sm text-charcoal/75 mt-1">
            Active kitchen: <strong>{selectedBranch.name}</strong> ({modeLabel})
            &middot; Signed in as <strong>{signedInName}</strong>
            {preferences.deliveryLocation && (
              <>
                {' '}
                &middot; Area: <strong>{preferences.deliveryLocation}</strong>
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/auth?mode=register"
            className="px-4 py-2 rounded-md bg-white border border-charcoal/15 hover:bg-soft-grey/60 text-xs font-semibold text-charcoal transition-colors"
          >
            Account Preferences
          </Link>
          <Link
            to="/"
            className="px-2 py-2 text-xs font-semibold text-charcoal/75 hover:text-charcoal transition-colors"
          >
            Welcome Page
          </Link>
        </div>
      </div>
    </section>
  )
}