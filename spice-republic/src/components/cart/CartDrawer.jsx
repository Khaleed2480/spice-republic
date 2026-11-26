import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { BRANCHES } from '../../data/branches'
import { formatNaira } from '../../data/menuData'
import { PROMO_CODES, calculateOrderTotals } from '../../data/promoRules'
import { useCartStore } from '../../store/useCartStore'
import { useOrderStore } from '../../store/useOrderStore'

export default function CartDrawer() {
  const navigate = useNavigate()

  const items = useCartStore((state) => state.items)
  const isCartOpen = useCartStore((state) => state.isCartOpen)
  const appliedPromoCode = useCartStore((state) => state.appliedPromoCode)
  const closeCart = useCartStore((state) => state.closeCart)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const applyPromoCode = useCartStore((state) => state.applyPromoCode)
  const clearPromoCode = useCartStore((state) => state.clearPromoCode)

  const diningMode = useOrderStore((state) => state.diningMode)
  const setDiningMode = useOrderStore((state) => state.setDiningMode)
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)

  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')

  const selectedBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0]

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totals = calculateOrderTotals(items, diningMode, appliedPromoCode)

  useEffect(() => {
    if (!isCartOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isCartOpen, closeCart])

  const handlePromoSubmit = (e) => {
    e.preventDefault()
    const clean = promoInput.trim().toUpperCase()
    if (!clean) return

    if (!PROMO_CODES[clean]) {
      setPromoError(
        'Invalid demo code. Try REPUBLICWKND, DEMO-LUNCH, DEMO-DUO, or FREEDEL.'
      )
      return
    }

    setPromoError('')
    applyPromoCode(clean)
    setPromoInput('')
  }

  const handleProceedToCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  const handleBrowseMeals = () => {
    closeCart()
    const el = document.getElementById('popular-meals')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/home')
    }
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your Order Bag"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 bg-charcoal/55"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-charcoal/10 flex flex-col"
          >
            {/* Top Drawer Header */}
            <div className="p-5 border-b border-charcoal/10">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-republic-red" />
                  <h2 className="font-display font-bold text-xl text-charcoal">
                    Your Order Bag
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-soft-grey text-xs font-semibold text-charcoal tabular-nums">
                    {totalItems}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close order bag"
                  className="w-8 h-8 rounded-md border border-charcoal/15 flex items-center justify-center text-charcoal hover:bg-soft-grey/60 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Delivery vs Pickup Switcher */}
              <div className="mt-4 grid grid-cols-2 gap-2 p-1 bg-soft-grey rounded-lg">
                {[
                  { id: 'delivery', label: 'Delivery', Icon: Truck },
                  { id: 'pickup', label: 'Store Pickup', Icon: Store },
                ].map(({ id, label, Icon }) => {
                  const active = diningMode === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDiningMode(id)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-republic-red shadow-xs'
                          : 'text-charcoal/65 hover:text-charcoal'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </button>
                  )
                })}
              </div>

              <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-charcoal/65">
                <MapPin className="w-3.5 h-3.5 text-republic-red shrink-0" />
                <span>
                  {selectedBranch.name} &middot;{' '}
                  {diningMode === 'delivery'
                    ? selectedBranch.deliveryEstimate
                    : selectedBranch.pickupEstimate}
                </span>
              </p>
            </div>

            {/* Cart Items or Empty State */}
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-warm-cream border border-charcoal/10 flex items-center justify-center text-republic-red mb-4">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-charcoal">
                    Your bag is empty
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal/65 mt-1.5 max-w-xs leading-relaxed">
                    Add flame-grilled meals, crispy boxes, or special bundles to
                    preview checkout and reward points.
                  </p>
                  <button
                    type="button"
                    onClick={handleBrowseMeals}
                    className="mt-6 px-5 py-2.5 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Browse Popular Meals
                  </button>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-3.5 p-3 rounded-xl border border-charcoal/10 bg-white"
                    >
                      <div className="w-16 h-14 rounded-lg overflow-hidden bg-soft-grey shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-semibold text-charcoal leading-snug">
                            {item.name}
                          </h4>
                          <span className="text-xs sm:text-sm font-bold text-charcoal tabular-nums shrink-0">
                            {item.price === 0
                              ? 'Free'
                              : formatNaira(item.price * item.quantity)}
                          </span>
                        </div>

                        {item.customSummary && (
                          <p className="text-[11px] text-charcoal/60 mt-0.5">
                            {item.customSummary}
                          </p>
                        )}

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-md border border-charcoal/15 bg-soft-grey/40">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label={`Decrease ${item.name}`}
                              className="p-1.5 text-charcoal hover:text-republic-red cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-charcoal tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label={`Increase ${item.name}`}
                              className="p-1.5 text-charcoal hover:text-republic-red cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-charcoal/55 hover:text-republic-red transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {items.length > 0 && (
              <div className="p-5 border-t border-charcoal/10 bg-warm-cream">
                {/* Promo Code Input or Applied Pill */}
                {totals.appliedPromo ? (
                  <div className="mb-4 flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-emerald-600/30 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-emerald-800 font-medium">
                      <Tag className="w-3.5 h-3.5 text-emerald-600" />
                      <span>
                        <strong>{totals.appliedPromo.code}</strong> &middot;{' '}
                        {totals.appliedPromo.label}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={clearPromoCode}
                      aria-label="Remove promo code"
                      className="text-charcoal/50 hover:text-republic-red cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePromoSubmit} className="mb-4">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value)
                          if (promoError) setPromoError('')
                        }}
                        placeholder="Promo code (e.g. REPUBLICWKND)"
                        className="flex-1 px-3 py-2 bg-white border border-charcoal/15 rounded-md text-xs text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-republic-red"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-md bg-charcoal text-white text-xs font-semibold hover:bg-charcoal/90 cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="mt-1.5 text-[11px] text-republic-red">
                        {promoError}
                      </p>
                    )}
                  </form>
                )}

                {/* Price Breakdown */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-charcoal/70">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      {formatNaira(totals.subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-charcoal/70">
                    <span>
                      {diningMode === 'delivery'
                        ? 'Delivery Fee (Demo)'
                        : 'Store Pickup'}
                    </span>
                    <span className="tabular-nums">
                      {totals.deliveryFee === 0
                        ? 'Free'
                        : formatNaira(totals.deliveryFee)}
                    </span>
                  </div>

                  {totals.discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Promo Discount</span>
                      <span className="tabular-nums">
                        -{formatNaira(totals.discount)}
                      </span>
                    </div>
                  )}

                  <div className="pt-2.5 mt-2 border-t border-charcoal/10 flex justify-between items-baseline">
                    <span className="text-sm font-semibold text-charcoal">
                      Total (Demo)
                    </span>
                    <span className="font-display font-bold text-xl text-charcoal tabular-nums">
                      {formatNaira(totals.total)}
                    </span>
                  </div>
                </div>

                <p className="mt-2 text-[11px] text-charcoal/60">
                  You will earn{' '}
                  <strong className="text-republic-red">
                    +{totals.earnedPoints} demo pts
                  </strong>{' '}
                  toward Republic Rewards.
                </p>

                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}