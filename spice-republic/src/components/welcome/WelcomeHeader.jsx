import { Link } from 'react-router'
import BrandLogo from '../common/BrandLogo'

export default function WelcomeHeader() {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#the-kitchen" aria-label="Spice Republic Home">
          <BrandLogo />
        </a>

        <nav
          aria-label="Welcome page navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-charcoal/75"
        >
          <a href="#the-kitchen" className="hover:text-charcoal transition-colors">
            The Kitchen
          </a>
          <a href="#how-it-works" className="hover:text-charcoal transition-colors">
            How It Works
          </a>
          <a href="#locations" className="hover:text-charcoal transition-colors">
            Locations
          </a>
        </nav>

        <Link
          to="/auth?mode=login"
          className="px-4 py-2 text-sm font-semibold text-charcoal bg-white border border-charcoal/15 rounded-md hover:bg-soft-grey/60 transition-colors"
        >
          Sign In
        </Link>
      </div>
    </header>
  )
}