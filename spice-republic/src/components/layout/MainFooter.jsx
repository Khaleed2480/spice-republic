import { Link } from 'react-router'
import BrandLogo from '../common/BrandLogo'
import { BRANCHES } from '../../data/branches'
import { useOrderStore } from '../../store/useOrderStore'

const STOREFRONT_LINKS = [
  { label: 'Featured Highlights', href: '#hero' },
  { label: 'Food Categories', href: '#menu' },
  { label: 'Popular Meals', href: '#popular-meals' },
  { label: 'Special Offers', href: '#offers' },
  { label: 'Budget Meal Finder', href: '#budget-finder' },
]

export default function MainFooter() {
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)
  const selectedBranch =
    BRANCHES.find((branch) => branch.id === selectedBranchId) || BRANCHES[0]

  return (
    <footer className="bg-charcoal text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Active Kitchen */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 text-xs sm:text-sm text-white/70 leading-relaxed max-w-xs">
              Freshly marinated flame-grilled and crispy chicken, smoky jollof
              rice, and crisp sides crafted daily across our demonstration
              kitchens.
            </p>
            <p className="mt-4 text-xs font-medium text-golden-accent">
              Active Kitchen: {selectedBranch.name}
            </p>
          </div>

          {/* Column 2: Storefront */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-wider text-white/50 uppercase mb-4">
              Storefront
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
              {STOREFRONT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-golden-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Account */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-wider text-white/50 uppercase mb-4">
              Account
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
              <li>
                <Link
                  to="/"
                  className="hover:text-golden-accent transition-colors"
                >
                  Welcome Page
                </Link>
              </li>
              <li>
                <Link
                  to="/auth?mode=register"
                  className="hover:text-golden-accent transition-colors"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  to="/auth?mode=login"
                  className="hover:text-golden-accent transition-colors"
                >
                  Customer Sign In
                </Link>
              </li>
              <li>
                <a
                  href="#rewards"
                  className="hover:text-golden-accent transition-colors"
                >
                  Republic Rewards
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-golden-accent transition-colors"
                >
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Demonstration Kitchens */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-wider text-white/50 uppercase mb-4">
              Demonstration Kitchens
            </h3>
            <ul className="space-y-3.5">
              {BRANCHES.map((branch) => (
                <li key={branch.id}>
                  <p className="text-xs font-semibold text-white">
                    {branch.name}
                  </p>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    {branch.address} &middot; {branch.closingTime}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>
            &copy; {new Date().getFullYear()} Spice Republic. Demonstration
            restaurant ordering storefront.
          </p>
          <p>
            Demonstration menu &amp; sample pricing shown for portfolio preview.
          </p>
        </div>
      </div>
    </footer>
  )
}