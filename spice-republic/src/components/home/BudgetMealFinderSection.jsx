import { useState } from 'react'
import { Plus, RotateCcw, Users, Wallet } from 'lucide-react'
import {
  BUDGET_MEAL_OPTIONS,
  BUDGET_PRESETS,
  DINING_SIZES,
  DRINK_ADDON_PRICE,
} from '../../data/budgetMealsData'
import { formatNaira } from '../../data/menuData'
import { useCartStore } from '../../store/useCartStore'

export default function BudgetMealFinderSection() {
  const addItem = useCartStore((state) => state.addItem)

  const [maxBudget, setMaxBudget] = useState(5500)
  const [diningSize, setDiningSize] = useState('solo')
  const [includeDrink, setIncludeDrink] = useState(false)
  const [recentAddedId, setRecentAddedId] = useState('')

  const matchingMeals = BUDGET_MEAL_OPTIONS.map((meal) => {
    const addDrinkCost = includeDrink && !meal.isDrink ? DRINK_ADDON_PRICE : 0
    const effectivePrice = meal.price + addDrinkCost
    return {
      ...meal,
      effectivePrice,
      spareAmount: maxBudget - effectivePrice,
      includesDrinkPairing: includeDrink && !meal.isDrink,
    }
  })
    .filter(
      (meal) =>
        meal.servingSize === diningSize && meal.effectivePrice <= maxBudget
    )
    .sort((a, b) => b.effectivePrice - a.effectivePrice)

  const handleAddMeal = (meal) => {
    const cartItemId = meal.includesDrinkPairing
      ? `${meal.id}-with-drink`
      : meal.id

    addItem(
      {
        id: cartItemId,
        mealId: meal.id,
        name: meal.includesDrinkPairing
          ? `${meal.name} + Chilled Cooler`
          : meal.name,
        price: meal.effectivePrice,
        image: meal.image,
        customSummary: meal.includesDrinkPairing
          ? 'Includes Chilled Spiced Cooler'
          : '',
      },
      1
    )

    setRecentAddedId(meal.id)
    setTimeout(() => setRecentAddedId(''), 1600)
  }

  const handleResetFilters = () => {
    setMaxBudget(15000)
    setIncludeDrink(false)
  }

  return (
    <section
      id="budget-finder"
      className="bg-warm-cream border-b border-charcoal/10 py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-republic-red mb-2">
              Section 04 &middot; Smart Value Planner
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              Budget Meal Finder
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-charcoal/65 max-w-md">
            Set your spending limit and dining size to instantly see every
            demonstration dish and drink pairing that fits your budget.
          </p>
        </div>

        {/* Two-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Control Card */}
          <aside className="lg:col-span-4 bg-white border border-charcoal/10 rounded-xl p-6 shadow-xs lg:sticky lg:top-24">
            {/* Budget Slider */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="budget-slider"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-charcoal"
                >
                  <Wallet className="w-4 h-4 text-republic-red" />
                  <span>Maximum Demo Budget</span>
                </label>
                <span className="font-display font-bold text-lg text-republic-red tabular-nums">
                  {formatNaira(maxBudget)}
                </span>
              </div>

              <input
                id="budget-slider"
                type="range"
                min={1800}
                max={15000}
                step={100}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full mt-4 accent-republic-red cursor-pointer"
              />

              <div className="flex items-center justify-between text-[11px] text-charcoal/50 mt-1 tabular-nums">
                <span>₦1,800</span>
                <span>₦8,500</span>
                <span>₦15,000</span>
              </div>
            </div>

            {/* Quick Budget Presets */}
            <div className="mt-6">
              <p className="text-xs font-medium text-charcoal/70 mb-2.5">
                Quick Budget Presets
              </p>
              <div className="grid grid-cols-2 gap-2">
                {BUDGET_PRESETS.map((preset) => {
                  const isActive = maxBudget === preset.value
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setMaxBudget(preset.value)}
                      aria-pressed={isActive}
                      className={`py-2 px-3 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-warm-cream border-republic-red text-republic-red font-semibold'
                          : 'bg-white border-charcoal/15 text-charcoal/75 hover:border-charcoal/30'
                      }`}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Who Is Eating? */}
            <div className="mt-6">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal/70 mb-2.5">
                <Users className="w-3.5 h-3.5 text-republic-red" />
                <span>Who is eating?</span>
              </p>
              <div className="grid grid-cols-3 gap-2">
                {DINING_SIZES.map((size) => {
                  const isActive = diningSize === size.id
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => {
                        setDiningSize(size.id)
                        if (size.id === 'duo' && maxBudget < 6800) {
                          setMaxBudget(9600)
                        }
                        if (size.id === 'group' && maxBudget < 9200) {
                          setMaxBudget(15000)
                        }
                      }}
                      aria-pressed={isActive}
                      className={`text-left p-2.5 rounded-md border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-warm-cream border-republic-red'
                          : 'bg-white border-charcoal/15 hover:border-charcoal/30'
                      }`}
                    >
                      <p
                        className={`text-xs font-semibold ${
                          isActive ? 'text-republic-red' : 'text-charcoal'
                        }`}
                      >
                        {size.label}
                      </p>
                      <p className="text-[11px] text-charcoal/55 mt-0.5">
                        {size.hint}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Include Chilled Drink Toggle */}
            <div className="mt-6 pt-5 border-t border-charcoal/10 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-charcoal">
                  Include a chilled drink
                </p>
                <p className="text-[11px] text-charcoal/55 mt-0.5">
                  Adds Spiced Hibiscus or Citrus Cooler (+₦1,800)
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={includeDrink}
                aria-label="Include a chilled drink"
                onClick={() => setIncludeDrink((prev) => !prev)}
                className={`relative w-11 h-6 rounded-full transition-colors shrink-0 cursor-pointer ${
                  includeDrink ? 'bg-republic-red' : 'bg-charcoal/20'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                    includeDrink ? 'translate-x-5.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </aside>

          {/* Right Matching Meal Rows */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-xs sm:text-sm font-semibold text-charcoal">
                {matchingMeals.length}{' '}
                {matchingMeals.length === 1 ? 'option fits' : 'options fit'}{' '}
                within {formatNaira(maxBudget)}
              </p>

              <a
                href="#popular-meals"
                className="text-xs font-semibold text-republic-red hover:underline"
              >
                Review Full Menu
              </a>
            </div>

            {matchingMeals.length === 0 ? (
              <div className="bg-white border border-charcoal/10 rounded-xl p-8 text-center">
                <p className="font-display font-bold text-lg text-charcoal">
                  No options fit within {formatNaira(maxBudget)}
                </p>
                <p className="text-xs sm:text-sm text-charcoal/65 mt-1.5 max-w-md mx-auto">
                  Try sliding your budget higher or turning off the chilled
                  drink pairing to reveal matching dishes.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Show All Up to ₦15,000</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {matchingMeals.map((meal) => {
                  const justAdded = recentAddedId === meal.id

                  return (
                    <article
                      key={meal.id}
                      className="bg-white border border-charcoal/10 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-charcoal/25 transition-colors"
                    >
                      {/* Thumbnail + Info */}
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-24 h-16 sm:w-28 sm:h-[72px] rounded-lg overflow-hidden bg-soft-grey shrink-0">
                          <img
                            src={meal.image}
                            alt={meal.alt}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[11px] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            <span className="font-semibold text-republic-red">
                              {meal.categoryLabel}
                            </span>
                            <span className="text-charcoal/45">&middot;</span>
                            <span className="text-charcoal/60">
                              {meal.prepTime}
                            </span>
                            <span className="text-charcoal/45">&middot;</span>
                            <span className="font-semibold text-emerald-700">
                              {formatNaira(meal.spareAmount)} spare
                            </span>
                          </p>

                          <h3 className="font-display font-bold text-base sm:text-lg text-charcoal mt-0.5 truncate">
                            {meal.name}
                          </h3>

                          <p className="text-xs text-charcoal/60 truncate mt-0.5">
                            {meal.subtitle}
                            {meal.includesDrinkPairing
                              ? ' + Chilled Cooler'
                              : ''}
                          </p>
                        </div>
                      </div>

                      {/* Price + Add Button */}
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-charcoal/10">
                        <span className="text-sm font-bold text-charcoal tabular-nums">
                          Demo {formatNaira(meal.effectivePrice)}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleAddMeal(meal)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                            justAdded
                              ? 'bg-emerald-700 text-white'
                              : 'bg-republic-red hover:bg-republic-red-dark text-white'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{justAdded ? 'Added!' : 'Add to Bag'}</span>
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}