import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import BrandLogo from '../common/BrandLogo'
import { useAuthStore } from '../../store/useAuthStore'
import { useCartStore } from '../../store/useCartStore'

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#hero' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'offers', label: 'Offers', href: '#offers' },
  { id: 'rewards', label: 'Rewards', href: '#rewards' },
  { id: 'about', label: 'About', href: '#about' },
]

export default function MainNavbar() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const cartItems = useCartStore((state) => state.items)
  const openCart = useCartStore((state) => state.openCart)

  const [activeNav, setActiveNav] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const displayName = user?.fullName || 'Guest'

  const handleNavClick = (id) => {
    setActiveNav(id)
    setMobileMenuOpen(false)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    setSearchOpen(false)
    const menuEl = document.getElementById('popular-meals')
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSignOut = () => {
    logout()
    setAccountMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link
          to="/home"
          onClick={() => setActiveNav('home')}
          aria-label="Spice Republic Homepage"
        >
          <BrandLogo />
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeNav === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-charcoal'
                    : 'font-medium text-charcoal/65 hover:text-charcoal'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-republic-red rounded-full" />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right: Search, Cart, Account & Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Close search' : 'Search menu'}
            aria-expanded={searchOpen}
            className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
              searchOpen
                ? 'border-republic-red text-republic-red bg-warm-cream'
                : 'border-charcoal/15 text-charcoal/75 hover:bg-soft-grey/60'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Cart Button (Opens Slide-Over Bag) */}
          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping cart with ${totalCartItems} items`}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-charcoal/15 bg-white hover:bg-soft-grey/60 text-xs sm:text-sm font-semibold text-charcoal transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-republic-red" />
            <span className="hidden sm:inline">Cart</span>
            <span className="px-1.5 py-0.5 rounded bg-soft-grey text-charcoal text-xs font-semibold tabular-nums">
              {totalCartItems}
            </span>
          </button>

          {/* Account Pill + Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setAccountMenuOpen((prev) => !prev)}
              aria-expanded={accountMenuOpen}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <User className="w-4 h-4 shrink-0" />
              <span className="max-w-[95px] sm:max-w-[130px] truncate">
                {displayName}
              </span>
            </button>

            {accountMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-charcoal/10 rounded-xl shadow-lg py-2 z-50">
                <div className="px-4 py-2 border-b border-charcoal/10">
                  <p className="text-xs font-semibold text-charcoal truncate">
                    {displayName}
                  </p>
                  <p className="text-[11px] text-charcoal/55 truncate">
                    {user?.email || user?.phone || 'Demonstration session'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen(false)
                    openCart()
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-medium text-charcoal/80 hover:bg-warm-cream hover:text-charcoal cursor-pointer"
                >
                  Open Order Bag ({totalCartItems})
                </button>
                <Link
                  to="/auth?mode=register"
                  onClick={() => setAccountMenuOpen(false)}
                  className="block px-4 py-2 text-xs font-medium text-charcoal/80 hover:bg-warm-cream hover:text-charcoal"
                >
                  Account &amp; Preferences
                </Link>
                <Link
                  to="/"
                  onClick={() => setAccountMenuOpen(false)}
                  className="block px-4 py-2 text-xs font-medium text-charcoal/80 hover:bg-warm-cream hover:text-charcoal"
                >
                  Change Kitchen Branch
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full text-left px-4 py-2 text-xs font-semibold text-republic-red hover:bg-warm-cream cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-9 h-9 rounded-md border border-charcoal/15 flex items-center justify-center text-charcoal hover:bg-soft-grey/60 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Inline Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-charcoal/10 bg-warm-cream/60"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-charcoal/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search grilled chicken, jollof rice, burgers, wings..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-charcoal/15 rounded-md text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-republic-red"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-charcoal/10 bg-white"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeNav === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
                      isActive
                        ? 'bg-warm-cream text-republic-red font-semibold'
                        : 'text-charcoal/80 hover:bg-soft-grey/60'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}