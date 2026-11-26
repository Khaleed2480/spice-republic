import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, CheckCircle2, Gift } from 'lucide-react'
import {
  REWARD_GOAL_POINTS,
  REWARD_ITEMS,
  REWARD_STEPS,
} from '../../data/rewardsData'
import { useAuthStore } from '../../store/useAuthStore'
import { useCartStore } from '../../store/useCartStore'

export default function RewardsSection() {
  const user = useAuthStore((state) => state.user)
  const demoPoints = useAuthStore((state) => state.demoPoints)
  const redeemPoints = useAuthStore((state) => state.redeemPoints)

  const cartItems = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)

  const [redeemNotice, setRedeemNotice] = useState('')

  useEffect(() => {
    if (!redeemNotice) return
    const timer = setTimeout(() => setRedeemNotice(''), 3200)
    return () => clearTimeout(timer)
  }, [redeemNotice])

  const displayName = user?.fullName || 'Guest Member'
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const pendingPoints = Math.floor(cartSubtotal / 100)
  const progressPercent = Math.min(
    100,
    Math.round((demoPoints / REWARD_GOAL_POINTS) * 100)
  )

  const handleRedeem = (reward) => {
    if (demoPoints < reward.points) return

    redeemPoints(reward.points)
    addItem(
      {
        id: `${reward.id}-redeemed`,
        mealId: reward.id,
        name: `${reward.title} (Reward)`,
        price: 0,
        image: reward.image,
        customSummary: `Redeemed for ${reward.points} demo pts`,
      },
      1
    )
    setRedeemNotice(`Redeemed "${reward.title}" to your order bag!`)
  }

  return (
    <section
      id="rewards"
      className="bg-white border-b border-charcoal/10 py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Explanation & CTAs */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-republic-red mb-2">
              Section 05 &middot; Republic Rewards
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-charcoal leading-[1.1] tracking-tight">
              Earn Points on Every Craving.
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-charcoal/70 leading-relaxed">
              Every flame-grilled platter, crispy box, and lunch combo brings
              you closer to complimentary drinks, sides, and signature meals.
            </p>

            {/* 3 Numbered Steps */}
            <div className="mt-7 divide-y divide-charcoal/10 border-t border-b border-charcoal/10">
              {REWARD_STEPS.map((step) => (
                <div key={step.number} className="py-4 flex items-start gap-4">
                  <span className="text-xs font-semibold text-republic-red pt-0.5 shrink-0">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-charcoal">
                      {step.title}
                    </h3>
                    <p className="text-xs text-charcoal/65 mt-1 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/auth?mode=register"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Manage Account</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#popular-meals"
                className="inline-flex items-center px-5 py-3 rounded-md bg-white border border-charcoal/15 hover:bg-soft-grey/60 text-xs sm:text-sm font-semibold text-charcoal transition-colors"
              >
                Browse Meals ({cartItems.reduce((s, i) => s + i.quantity, 0)} in Bag)
              </a>
            </div>
          </div>

          {/* Right Column: Live Member Dashboard */}
          <div className="lg:col-span-7 bg-warm-cream border border-charcoal/10 rounded-xl p-6 sm:p-7">
            {/* Balance Header */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs text-charcoal/65">
                  {displayName} &middot; Member Balance
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display font-bold text-3xl sm:text-4xl text-charcoal tabular-nums">
                    {demoPoints}
                  </span>
                  <span className="text-xs font-semibold text-republic-red">
                    demo pts
                  </span>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-[11px] text-charcoal/60">
                  Pending from current bag
                </p>
                <p className="text-sm font-semibold text-charcoal mt-0.5 tabular-nums">
                  +{pendingPoints} pts
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2 text-xs mb-2">
                <span className="text-charcoal/70">
                  Progress toward Quarter Flame-Grilled Meal
                </span>
                <span className="font-semibold text-charcoal tabular-nums">
                  {demoPoints} / {REWARD_GOAL_POINTS} pts
                </span>
              </div>
              <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-charcoal/10">
                <div
                  className="h-full bg-republic-red transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Redeem Feedback */}
            {redeemNotice && (
              <div className="mt-5 bg-white border border-emerald-600/30 rounded-lg px-4 py-2.5 flex items-center gap-2 text-xs text-emerald-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{redeemNotice}</span>
              </div>
            )}

            {/* Redeemable Rewards List */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal">
                  <Gift className="w-3.5 h-3.5 text-republic-red" />
                  <span>Redeem Demonstration Rewards</span>
                </p>
                <span className="text-[11px] text-charcoal/55">
                  Instant bag credit
                </span>
              </div>

              <div className="space-y-3">
                {REWARD_ITEMS.map((reward) => {
                  const canRedeem = demoPoints >= reward.points
                  const missingPts = reward.points - demoPoints

                  return (
                    <div
                      key={reward.id}
                      className="bg-white border border-charcoal/10 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-16 h-12 rounded-md overflow-hidden bg-soft-grey shrink-0">
                          <img
                            src={reward.image}
                            alt={reward.alt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-semibold text-charcoal truncate">
                            {reward.title}
                          </h4>
                          <p className="text-[11px] text-charcoal/60 truncate mt-0.5">
                            {reward.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                        <span className="text-xs font-semibold text-charcoal tabular-nums">
                          {reward.points} pts
                        </span>

                        <button
                          type="button"
                          disabled={!canRedeem}
                          onClick={() => handleRedeem(reward)}
                          className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors ${
                            canRedeem
                              ? 'bg-republic-red hover:bg-republic-red-dark text-white cursor-pointer'
                              : 'bg-soft-grey text-charcoal/45 cursor-not-allowed'
                          }`}
                        >
                          {canRedeem
                            ? 'Redeem to Bag'
                            : `Need ${missingPts} pts`}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}