import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { MEAL_FILTERS, POPULAR_MEALS } from '../../data/menuData'
import { useOrderStore } from '../../store/useOrderStore'
import MealCard from './MealCard'
import MealDetailsModal from './MealDetailsModal'

export default function PopularMealsSection() {
  const selectedCategoryId = useOrderStore((state) => state.selectedCategoryId)

  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedMeal, setSelectedMeal] = useState(null)
  const [addedNotice, setAddedNotice] = useState('')

  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    setActiveFilter(selectedCategoryId)
  }, [selectedCategoryId])

  useEffect(() => {
    if (!addedNotice) return
    const timer = setTimeout(() => setAddedNotice(''), 3000)
    return () => clearTimeout(timer)
  }, [addedNotice])

  const filteredMeals =
    activeFilter === 'all'
      ? POPULAR_MEALS
      : POPULAR_MEALS.filter((meal) => meal.categoryId === activeFilter)

  return (
    <section
      id="popular-meals"
      className="bg-warm-cream border-b border-charcoal/10 py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-republic-red mb-2">
              Section 02 &middot; Kitchen Favourites
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              Popular Meals
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-charcoal/65 max-w-md">
            Customer favourites prepared fresh to order. Sample demonstration
            prices are shown for portfolio preview.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter popular meals"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {MEAL_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={isActive}
                className={`px-3.5 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-charcoal border-charcoal text-white'
                    : 'bg-white border-charcoal/15 text-charcoal/75 hover:border-charcoal/30'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* Cart Confirmation Banner */}
        {addedNotice && (
          <div className="mb-6 bg-white border border-emerald-600/30 rounded-lg px-4 py-3 flex items-center gap-2 text-xs sm:text-sm text-emerald-800 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Added {addedNotice} to your bag.</span>
          </div>
        )}

        {/* Meal Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMeals.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              onOpenDetails={(item) => setSelectedMeal(item)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMeal && (
          <MealDetailsModal
            meal={selectedMeal}
            onClose={() => setSelectedMeal(null)}
            onAdded={(label) => setAddedNotice(label)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}