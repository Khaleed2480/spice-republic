import { useEffect, useState } from 'react'
import { Check, CheckCircle2, Copy, Plus } from 'lucide-react'
import { FEATURED_OFFER, SECONDARY_OFFERS } from '../../data/offersData'
import { formatNaira } from '../../data/menuData'
import { useCartStore } from '../../store/useCartStore'

export default function SpecialOffersSection() {
  const addItem = useCartStore((state) => state.addItem)
  const applyPromoCode = useCartStore((state) => state.applyPromoCode)
  const appliedPromoCode = useCartStore((state) => state.appliedPromoCode)
  const cartItems = useCartStore((state) => state.items)
  const openCart = useCartStore((state) => state.openCart)

  const [copiedCode, setCopiedCode] = useState('')
  const [notice, setNotice] = useState('')

  const totalBagItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    if (!copiedCode) return
    const timer = setTimeout(() => setCopiedCode(''), 2500)
    return () => clearTimeout(timer)
  }, [copiedCode])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3200)
    return () => clearTimeout(timer)
  }, [notice])

  const handleAddDeal = (deal) => {
    addItem(
      {
        id: deal.id,
        mealId: deal.id,
        name: deal.title,
        price: deal.price,
        image: deal.image,
        customSummary: 'Demonstration Promo Bundle',
      },
      1
    )
    setNotice(`Added "${deal.title}" to your bag.`)
  }

  const handleApplyCode = async (code) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(code)
      }
    } catch {
      // Safe fallback if clipboard access is blocked
    }
    applyPromoCode(code)
    setCopiedCode(code)
    setNotice(`Promo code "${code}" applied for checkout.`)
  }

  return (
    <section
      id="offers"
      className="bg-white border-b border-charcoal/10 py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-republic-red mb-2">
              Section 03 &middot; Demonstration Promotions
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              Special Offers &amp; Bundles
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-charcoal/65 max-w-md">
            Curated meal bundles and sample promotional codes to demonstrate
            bundle ordering and cart discount calculations.
          </p>
        </div>

        {/* Feedback Banner */}
        {notice && (
          <div className="mb-6 bg-warm-cream border border-republic-red/25 rounded-lg px-4 py-3 flex items-center gap-2 text-xs sm:text-sm text-charcoal font-medium">
            <CheckCircle2 className="w-4 h-4 text-republic-red shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* Featured Spotlight Split Card */}
        <article className="group bg-warm-cream border border-charcoal/10 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-soft-grey">
            <img
              src={FEATURED_OFFER.image}
              alt={FEATURED_OFFER.alt}
              className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-republic-red">
                {FEATURED_OFFER.eyebrow}
              </p>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-charcoal leading-tight mt-2">
                {FEATURED_OFFER.title}
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-charcoal/75 leading-relaxed">
                {FEATURED_OFFER.description}
              </p>

              <p className="mt-4 pt-3 border-t border-charcoal/10 text-xs text-charcoal/60 leading-relaxed">
                {FEATURED_OFFER.includes}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-charcoal/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-charcoal/55">
                    Demonstration Bundle Price
                  </p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-2xl font-bold text-charcoal tabular-nums">
                      {formatNaira(FEATURED_OFFER.price)}
                    </span>
                    <span className="text-xs text-charcoal/45 line-through tabular-nums">
                      {formatNaira(FEATURED_OFFER.originalPrice)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleApplyCode(FEATURED_OFFER.promoCode)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-charcoal/15 hover:border-republic-red text-xs font-semibold text-charcoal transition-colors cursor-pointer"
                >
                  {copiedCode === FEATURED_OFFER.promoCode ||
                  appliedPromoCode === FEATURED_OFFER.promoCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Applied: {FEATURED_OFFER.promoCode}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-republic-red" />
                      <span>Apply Code: {FEATURED_OFFER.promoCode}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleAddDeal(FEATURED_OFFER)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Feast to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={openCart}
                  className="py-3 px-4 rounded-md bg-white border border-charcoal/15 hover:bg-soft-grey/60 text-xs sm:text-sm font-semibold text-charcoal transition-colors cursor-pointer"
                >
                  View Bag ({totalBagItems})
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Two Secondary Offer Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SECONDARY_OFFERS.map((offer) => {
            const isApplied =
              copiedCode === offer.promoCode ||
              appliedPromoCode === offer.promoCode

            return (
              <article
                key={offer.id}
                className="group bg-white border border-charcoal/15 rounded-xl overflow-hidden shadow-xs hover:border-charcoal/30 hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-soft-grey">
                  <img
                    src={offer.image}
                    alt={offer.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-republic-red">
                      {offer.eyebrow}
                    </p>

                    <h3 className="font-display font-bold text-xl text-charcoal mt-2 group-hover:text-republic-red transition-colors duration-300">
                      {offer.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed mt-2.5">
                      {offer.description}
                    </p>

                    <p className="mt-3 pt-3 border-t border-charcoal/10 text-xs text-charcoal/55">
                      {offer.includes}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-charcoal/10">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-charcoal/50">
                          Demo Bundle Price
                        </p>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span className="text-lg font-bold text-charcoal tabular-nums">
                            {formatNaira(offer.price)}
                          </span>
                          <span className="text-xs text-charcoal/45 line-through tabular-nums">
                            {formatNaira(offer.originalPrice)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApplyCode(offer.promoCode)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-charcoal/15 hover:border-republic-red text-xs font-semibold text-charcoal transition-colors cursor-pointer"
                      >
                        {isApplied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Applied {offer.promoCode}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-republic-red" />
                            <span>Apply {offer.promoCode}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddDeal(offer)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Bundle to Bag</span>
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-8 text-xs text-charcoal/55">
          Note: Promotional bundles, savings, and promo codes shown above are
          demonstration data for portfolio preview.
        </p>
      </div>
    </section>
  )
}