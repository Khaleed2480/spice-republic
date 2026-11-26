import { useState } from 'react'
import { ArrowRight, Check, MapPin, Store, Truck } from 'lucide-react'
import {
  BUDGET_OPTIONS,
  FOOD_CATEGORY_PREFERENCES,
  POPULAR_DELIVERY_AREAS,
} from '../../data/personalisationData'
import { useAuthStore } from '../../store/useAuthStore'
import { useOrderStore } from '../../store/useOrderStore'

export default function PersonalisationForm({ onComplete, onSkip }) {
  const user = useAuthStore((state) => state.user)
  const savePreferences = useAuthStore((state) => state.savePreferences)
  const skipPersonalisation = useAuthStore((state) => state.skipPersonalisation)

  const diningMode = useOrderStore((state) => state.diningMode)
  const setDiningMode = useOrderStore((state) => state.setDiningMode)

  const [deliveryLocation, setDeliveryLocation] = useState('')
  const [favouriteCategories, setFavouriteCategories] = useState([])
  const [budgetRange, setBudgetRange] = useState('')

  const firstName = user?.fullName?.split(' ')[0]

  const toggleCategory = (categoryId) => {
    setFavouriteCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const handleSave = (e) => {
    e.preventDefault()
    savePreferences({
      deliveryLocation: deliveryLocation.trim(),
      favouriteCategories,
      budgetRange,
    })
    onComplete()
  }

  const handleSkip = () => {
    skipPersonalisation()
    onSkip()
  }

  return (
    <form onSubmit={handleSave}>
      <p className="text-xs font-semibold text-republic-red mb-1.5">
        Optional &middot; 30 seconds
      </p>
      <h2 className="font-display font-bold text-2xl text-charcoal tracking-tight">
        {firstName ? `Welcome, ${firstName}.` : 'Personalise your experience.'}
      </h2>
      <p className="text-xs sm:text-sm text-charcoal/65 mt-1 mb-6">
        Tell us what you enjoy so we can surface relevant meals and combos. You
        can skip this anytime.
      </p>

      <div className="space-y-6">
        <div>
          <label
            htmlFor="pref-location"
            className="block text-xs font-semibold text-charcoal mb-1.5"
          >
            Preferred delivery location
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="pref-location"
              type="text"
              value={deliveryLocation}
              onChange={(e) => setDeliveryLocation(e.target.value)}
              placeholder="e.g. Victoria Island, Lekki Phase 1, Wuse II"
              className="w-full pl-10 pr-3.5 py-2.5 text-sm text-charcoal bg-white border border-charcoal/15 rounded-md placeholder:text-charcoal/40 focus:outline-none focus:border-republic-red focus:ring-2 focus:ring-republic-red/20 transition-colors"
            />
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {POPULAR_DELIVERY_AREAS.map((area) => {
              const isChosen = deliveryLocation === area
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => setDeliveryLocation(area)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                    isChosen
                      ? 'bg-warm-cream border-republic-red text-republic-red font-medium'
                      : 'bg-white border-charcoal/10 text-charcoal/65 hover:border-charcoal/25'
                  }`}
                >
                  {area}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-charcoal mb-2">
            Delivery or pickup preference
          </p>
          <div className="grid grid-cols-2 gap-3">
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
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-md border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-warm-cream border-republic-red text-republic-red font-semibold'
                      : 'bg-white border-charcoal/15 text-charcoal/70 hover:border-charcoal/30'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-charcoal mb-2">
            Favourite food categories
          </p>
          <div className="flex flex-wrap gap-2">
            {FOOD_CATEGORY_PREFERENCES.map((category) => {
              const isSelected = favouriteCategories.includes(category.id)
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-republic-red border-republic-red text-white'
                      : 'bg-white border-charcoal/15 text-charcoal/75 hover:border-charcoal/30'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  <span>{category.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-charcoal mb-2">
            Typical meal budget
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {BUDGET_OPTIONS.map((option) => {
              const isSelected = budgetRange === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBudgetRange(option.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-3 rounded-md border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-warm-cream border-republic-red'
                      : 'bg-white border-charcoal/15 hover:border-charcoal/30'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-republic-red' : 'text-charcoal'
                    }`}
                  >
                    {option.label}
                  </p>
                  <p className="text-[11px] text-charcoal/55 mt-0.5">
                    {option.hint}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-col sm:flex-row items-center gap-3">
        <button
          type="submit"
          className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <span>Save &amp; Enter Kitchen</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="w-full sm:w-auto py-3 px-5 rounded-md bg-white border border-charcoal/15 hover:bg-soft-grey/60 text-charcoal/75 text-sm font-semibold transition-colors cursor-pointer"
        >
          Skip for now
        </button>
      </div>
    </form>
  )
}