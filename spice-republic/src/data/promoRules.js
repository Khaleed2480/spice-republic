export const DEMO_DELIVERY_FEE = 1500
export const FREE_DELIVERY_THRESHOLD = 12000

export const PROMO_CODES = {
  REPUBLICWKND: {
    code: 'REPUBLICWKND',
    label: '10% Weekend Demo Discount',
    type: 'percent',
    value: 0.1,
  },
  'DEMO-LUNCH': {
    code: 'DEMO-LUNCH',
    label: 'Weekday Lunch Demo Credit',
    type: 'flat',
    value: 1000,
  },
  'DEMO-DUO': {
    code: 'DEMO-DUO',
    label: 'Duo Night Demo Credit',
    type: 'flat',
    value: 1000,
  },
  FREEDEL: {
    code: 'FREEDEL',
    label: 'Complimentary Delivery (Demo)',
    type: 'free-delivery',
    value: 0,
  },
}

export function calculateOrderTotals(items, diningMode, rawPromoCode) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const normalizedCode = (rawPromoCode || '').trim().toUpperCase()
  const promo = PROMO_CODES[normalizedCode] || null

  let discount = 0
  if (promo && subtotal > 0) {
    if (promo.type === 'percent') {
      discount = Math.round(subtotal * promo.value)
    } else if (promo.type === 'flat') {
      discount = Math.min(subtotal, promo.value)
    }
  }

  const qualifiesFreeDelivery =
    subtotal === 0 ||
    diningMode === 'pickup' ||
    subtotal >= FREE_DELIVERY_THRESHOLD ||
    promo?.type === 'free-delivery'

  const deliveryFee = qualifiesFreeDelivery ? 0 : DEMO_DELIVERY_FEE
  const total = Math.max(0, subtotal - discount + deliveryFee)
  const earnedPoints = Math.floor(subtotal / 100)

  return {
    subtotal,
    discount,
    deliveryFee,
    total,
    earnedPoints,
    appliedPromo: promo,
    qualifiesFreeDelivery,
  }
}