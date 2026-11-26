import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import BrandLogo from '../common/BrandLogo'
import { BRANCHES } from '../../data/branches'
import { useOrderStore } from '../../store/useOrderStore'

export default function AuthHeader() {
  const diningMode = useOrderStore((state) => state.diningMode)
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)

  const selectedBranch =
    BRANCHES.find((branch) => branch.id === selectedBranchId) || BRANCHES[0]

  const modeLabel = diningMode === 'delivery' ? 'Delivery' : 'Store Pickup'

  return (
    <header className="bg-white border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" aria-label="Spice Republic Welcome Page">
          <BrandLogo />
        </Link>

        <p className="hidden sm:block text-xs text-charcoal/60">
          {modeLabel} &middot; {selectedBranch.name}
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-charcoal bg-white border border-charcoal/15 rounded-md hover:bg-soft-grey/60 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Welcome</span>
        </Link>
      </div>
    </header>
  )
}