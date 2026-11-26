import { useEffect, useRef } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { FOOD_CATEGORIES } from '../../data/categoriesData'
import { useAuthStore } from '../../store/useAuthStore'
import { useOrderStore } from '../../store/useOrderStore'

const PREFERENCE_TO_CATEGORY = {
  'flame-grilled': 'flame-grilled',
  'crispy-fried': 'crispy-fried',
  'jollof-rice': 'jollof-bowls',
  'burgers-wraps': 'burgers-wraps',
  'wings-sides': 'wings-sides',
  'drinks-treats': 'drinks-treats',
}

export default function FoodCategoriesSection() {
  const favouriteCategories = useAuthStore(
    (state) => state.preferences.favouriteCategories
  )
  const selectedCategoryId = useOrderStore((state) => state.selectedCategoryId)
  const setSelectedCategory = useOrderStore(
    (state) => state.setSelectedCategory
  )

  const hasSyncedInitialPref = useRef(false)

  useEffect(() => {
    if (hasSyncedInitialPref.current) return
    hasSyncedInitialPref.current = true

    const firstPref = favouriteCategories?.[0]
    const mappedId = firstPref && PREFERENCE_TO_CATEGORY[firstPref]
    if (mappedId) {
      setSelectedCategory(mappedId)
    }
  }, [favouriteCategories, setSelectedCategory])

  const activeCategory =
    FOOD_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ||
    FOOD_CATEGORIES[0]

  return (
    <section
      id="menu"
      className="bg-white border-b border-charcoal/10 py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-republic-red mb-2">
              Section 01 &middot; Explore the Kitchen
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              Browse by Food Category
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-charcoal/65 max-w-md">
            Pick a category to focus your menu selection. Each kitchen prepares
            all six ranges fresh to order.
          </p>
        </div>

        {/* 6-Card Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOOD_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory.id

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                aria-pressed={isSelected}
                className={`group text-left rounded-xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col ${
                  isSelected
                    ? 'border-[1.5px] border-republic-red bg-warm-cream shadow-xs'
                    : 'border border-charcoal/15 bg-white hover:border-charcoal/30 hover:shadow-md'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-soft-grey">
                  <img
                    src={category.image}
                    alt={category.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <p className="text-xs">
                      <span className="font-semibold text-republic-red">
                        {category.number}
                      </span>
                      <span className="text-charcoal/55">
                        {' '}
                        &middot; {category.countLabel}
                      </span>
                    </p>

                    <h3
                      className={`font-display font-bold text-lg mt-1.5 transition-colors duration-300 ${
                        isSelected
                          ? 'text-charcoal'
                          : 'text-charcoal group-hover:text-republic-red'
                      }`}
                    >
                      {category.title}
                    </h3>

                    <p className="text-xs text-charcoal/70 leading-relaxed mt-1.5">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-charcoal/10 flex items-center justify-between gap-3 text-xs">
                    <span
                      className={`font-semibold ${
                        isSelected ? 'text-republic-red' : 'text-charcoal'
                      }`}
                    >
                      {isSelected ? 'Selected Category' : 'Explore Category'}
                    </span>

                    {isSelected ? (
                      <Check className="w-4 h-4 text-republic-red shrink-0" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-charcoal/70 group-hover:text-republic-red group-hover:translate-x-0.5 transition-all shrink-0" />
                    )}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Active Filter Summary Bar */}
        <div className="mt-8 bg-warm-cream border border-charcoal/10 rounded-xl px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-republic-red">
              Active Filter &middot; {activeCategory.title}
            </p>
            <p className="text-xs sm:text-sm text-charcoal/80 mt-1">
              Demonstration highlights in this range:{' '}
              <strong className="font-semibold text-charcoal">
                {activeCategory.highlights.join(' · ')}
              </strong>
            </p>
          </div>

          <p className="text-xs text-charcoal/55 shrink-0">
            Selecting a category prepares the filter for Section 02: Popular
            Meals.
          </p>
        </div>
      </div>
    </section>
  )
}