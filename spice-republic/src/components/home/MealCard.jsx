import { Minus, Plus, SlidersHorizontal } from 'lucide-react'
import { formatNaira } from '../../data/menuData'
import { useCartStore } from '../../store/useCartStore'

export default function MealCard({ meal, onOpenDetails }) {
  const items = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)

  const quickCartItem = items.find((item) => item.id === meal.id)
  const totalForMeal = items
    .filter((item) => item.id === meal.id || item.mealId === meal.id)
    .reduce((sum, item) => sum + item.quantity, 0)

  const handleQuickAdd = () => {
    addItem(
      {
        id: meal.id,
        mealId: meal.id,
        name: meal.name,
        price: meal.price,
        image: meal.image,
      },
      1
    )
  }

  return (
    <article className="group bg-white border border-charcoal/10 rounded-xl overflow-hidden shadow-xs hover:border-charcoal/25 hover:shadow-md transition-all duration-300 flex flex-col">
      {/* Clickable Photo -> Opens Pop-Out */}
      <button
        type="button"
        onClick={() => onOpenDetails(meal)}
        aria-label={`View details for ${meal.name}`}
        className="aspect-[16/10] w-full overflow-hidden bg-soft-grey block cursor-pointer"
      >
        <img
          src={meal.image}
          alt={meal.alt}
          className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
        />
      </button>

      {/* Spacious Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-charcoal/55">
            <span className="font-semibold text-republic-red">
              {meal.categoryLabel}
            </span>{' '}
            &middot; {meal.prepTime}
          </p>

          <button
            type="button"
            onClick={() => onOpenDetails(meal)}
            className="text-left block w-full cursor-pointer"
          >
            <h3 className="font-display font-bold text-lg text-charcoal mt-2 group-hover:text-republic-red transition-colors duration-300 leading-snug">
              {meal.name}
            </h3>
          </button>

          <p className="text-xs text-charcoal/70 leading-relaxed mt-2.5">
            {meal.description}
          </p>

          <p className="text-[11px] text-charcoal/50 mt-3">
            {meal.portionMeta}
          </p>
        </div>

        {/* Clean Price Row + Dedicated Button Row */}
        <div className="mt-5 pt-4 border-t border-charcoal/10">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-charcoal/55">Demo Price</span>
            <span className="text-lg font-bold text-charcoal tabular-nums">
              {formatNaira(meal.price)}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onOpenDetails(meal)}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-white border border-charcoal/15 hover:bg-soft-grey/60 text-xs font-semibold text-charcoal transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>

            {quickCartItem ? (
              <div className="inline-flex items-center justify-between rounded-md border border-republic-red/40 bg-warm-cream overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(meal.id, quickCartItem.quantity - 1)
                  }
                  aria-label={`Decrease ${meal.name} quantity`}
                  className="px-3 py-2.5 text-republic-red hover:bg-republic-red hover:text-white transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-semibold text-charcoal tabular-nums">
                  {totalForMeal}
                </span>
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  aria-label={`Increase ${meal.name} quantity`}
                  className="px-3 py-2.5 text-republic-red hover:bg-republic-red hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleQuickAdd}
                className="inline-flex items-center justify-center py-2.5 px-3 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Add to Bag
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}