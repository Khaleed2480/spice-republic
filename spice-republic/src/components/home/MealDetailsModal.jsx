import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Minus, Plus, X } from 'lucide-react'
import {
  PAIRING_OPTIONS,
  SPICE_LEVELS,
  formatNaira,
} from '../../data/menuData'
import { useCartStore } from '../../store/useCartStore'

export default function MealDetailsModal({ meal, onClose, onAdded }) {
  const addItem = useCartStore((state) => state.addItem)

  const [spiceId, setSpiceId] = useState(SPICE_LEVELS[1].id)
  const [pairingId, setPairingId] = useState(PAIRING_OPTIONS[0].id)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!meal) return null

  const selectedSpice =
    SPICE_LEVELS.find((s) => s.id === spiceId) || SPICE_LEVELS[1]
  const selectedPairing =
    PAIRING_OPTIONS.find((p) => p.id === pairingId) || PAIRING_OPTIONS[0]

  const unitPrice =
    meal.price + (meal.customisable ? selectedPairing.extraPrice : 0)
  const totalPrice = unitPrice * quantity

  const handleSubmit = (e) => {
    e.preventDefault()

    const isDefault =
      !meal.customisable ||
      (spiceId === 'classic' && pairingId === 'herb-dip')

    const cartId = isDefault ? meal.id : `${meal.id}-${spiceId}-${pairingId}`

    const customSummary = meal.customisable
      ? `${selectedSpice.label} · ${selectedPairing.label}`
      : ''

    addItem(
      {
        id: cartId,
        mealId: meal.id,
        name: meal.name,
        price: unitPrice,
        image: meal.image,
        customSummary,
      },
      quantity
    )

    onAdded(`${quantity}× ${meal.name}`)
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-meal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-charcoal/10 shadow-xl"
      >
        <div className="relative aspect-[16/10] bg-soft-grey">
          <img
            src={meal.image}
            alt={meal.alt}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close meal details"
            className="absolute top-3 right-3 w-8 h-8 rounded-md bg-white border border-charcoal/10 flex items-center justify-center text-charcoal hover:bg-soft-grey cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <p className="text-xs font-semibold text-republic-red">
            {meal.categoryLabel} &middot; {meal.prepTime}
          </p>

          <div className="mt-1 flex items-start justify-between gap-4">
            <h3
              id="modal-meal-title"
              className="font-display font-bold text-2xl text-charcoal leading-tight"
            >
              {meal.name}
            </h3>
            <span className="text-base font-bold text-charcoal tabular-nums shrink-0">
              {formatNaira(unitPrice)}
            </span>
          </div>

          <p className="text-xs text-charcoal/70 mt-2.5 leading-relaxed">
            {meal.description}
          </p>

          {meal.customisable && (
            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-charcoal mb-2">
                  Choose Spice / Preparation
                </p>
                <div className="flex flex-wrap gap-2">
                  {SPICE_LEVELS.map((level) => {
                    const active = spiceId === level.id
                    return (
                      <button
                        key={level.id}
                        type="button"
                        onClick={() => setSpiceId(level.id)}
                        className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-warm-cream border-republic-red text-republic-red font-semibold'
                            : 'bg-white border-charcoal/15 text-charcoal/75 hover:border-charcoal/30'
                        }`}
                      >
                        {level.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-charcoal mb-2">
                  Choose Pairing / Side
                </p>
                <div className="flex flex-wrap gap-2">
                  {PAIRING_OPTIONS.map((pairing) => {
                    const active = pairingId === pairing.id
                    return (
                      <button
                        key={pairing.id}
                        type="button"
                        onClick={() => setPairingId(pairing.id)}
                        className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-warm-cream border-republic-red text-republic-red font-semibold'
                            : 'bg-white border-charcoal/15 text-charcoal/75 hover:border-charcoal/30'
                        }`}
                      >
                        {pairing.label}
                        {pairing.extraPrice > 0
                          ? ` (+${formatNaira(pairing.extraPrice)})`
                          : ''}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-charcoal/10 flex items-center gap-3">
            <div className="inline-flex items-center rounded-md border border-charcoal/15 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-2.5 text-charcoal hover:text-republic-red cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2.5 text-xs font-semibold text-charcoal tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-2.5 text-charcoal hover:text-republic-red cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Add to Bag &middot; {formatNaira(totalPrice)}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}