import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  Check,
  CheckCircle2,
  ChefHat,
  Copy,
  CreditCard,
  Landmark,
  Lock,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Store,
  Truck,
} from 'lucide-react'
import BrandLogo from '../components/common/BrandLogo'
import { BRANCHES } from '../data/branches'
import { formatNaira } from '../data/menuData'
import { calculateOrderTotals } from '../data/promoRules'
import { useAuthStore } from '../store/useAuthStore'
import { useCartStore } from '../store/useCartStore'
import { useOrderStore } from '../store/useOrderStore'

const PAYMENT_METHODS = [
  {
    id: 'card',
    title: 'Card Payment (Demo)',
    subtitle: 'Simulated Visa / Mastercard / Verve preview',
    Icon: CreditCard,
  },
  {
    id: 'transfer',
    title: 'Bank Transfer (Demo)',
    subtitle: 'Simulated virtual account transfer',
    Icon: Landmark,
  },
  {
    id: 'cash',
    title: 'Pay on Delivery / Counter Pickup',
    subtitle: 'POS terminal or cash upon handoff',
    Icon: Banknote,
  },
]

export default function CheckoutPage() {
  const navigate = useNavigate()

  const user = useAuthStore((state) => state.user)
  const preferences = useAuthStore((state) => state.preferences)
  const earnDemoPoints = useAuthStore((state) => state.earnDemoPoints)

  const items = useCartStore((state) => state.items)
  const appliedPromoCode = useCartStore((state) => state.appliedPromoCode)
  const clearCart = useCartStore((state) => state.clearCart)

  const diningMode = useOrderStore((state) => state.diningMode)
  const setDiningMode = useOrderStore((state) => state.setDiningMode)
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)
  const setSelectedBranch = useOrderStore((state) => state.setSelectedBranch)
  const placeOrder = useOrderStore((state) => state.placeOrder)
  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus)

  const selectedBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0]

  const totals = calculateOrderTotals(items, diningMode, appliedPromoCode)

  const [fullName, setFullName] = useState(user?.fullName || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [address, setAddress] = useState(preferences?.deliveryLocation || '')
  const [deliveryNote, setDeliveryNote] = useState('')

  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [transferConfirmed, setTransferConfirmed] = useState(false)
  const [copiedAccount, setCopiedAccount] = useState(false)

  const [errors, setErrors] = useState({})
  const [isProcessing, setIsProcessing] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState(null)

  const handleFillDemoCard = () => {
    setCardNumber('4242 4242 4242 4242')
    setCardExpiry('12/28')
    setCardCvv('424')
    setErrors((prev) => ({
      ...prev,
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
    }))
  }

  const handleCopyAccount = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText('0123456789')
      }
    } catch {
      // Safe fallback
    }
    setCopiedAccount(true)
    setTimeout(() => setCopiedAccount(false), 2000)
  }

  const validate = () => {
    const nextErrors = {}

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }

    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Enter a valid phone number (at least 10 digits).'
    }

    if (diningMode === 'delivery' && address.trim().length < 4) {
      nextErrors.address = 'Please enter your delivery street or area.'
    }

    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\D/g, '').length < 12) {
        nextErrors.cardNumber =
          'Enter a valid demo card number (or tap "Fill Demo Card").'
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry.trim())) {
        nextErrors.cardExpiry = 'Use MM/YY format.'
      }
      if (cardCvv.replace(/\D/g, '').length < 3) {
        nextErrors.cardCvv = 'Enter 3-digit CVV.'
      }
    }

    if (paymentMethod === 'transfer' && !transferConfirmed) {
      nextErrors.transferConfirmed =
        'Please tick the box to confirm your demonstration transfer.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmitOrder = (e) => {
    e.preventDefault()
    if (!validate() || items.length === 0) return

    setIsProcessing(true)

    setTimeout(() => {
      const orderRef = `SR-${Math.floor(1000 + Math.random() * 9000)}`
      const paymentLabel =
        PAYMENT_METHODS.find((p) => p.id === paymentMethod)?.title ||
        'Demo Payment'

      const newOrder = {
        id: orderRef,
        createdAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        customerName: fullName.trim(),
        phone: phone.trim(),
        diningMode,
        branch: selectedBranch,
        address: diningMode === 'delivery' ? address.trim() : selectedBranch.address,
        deliveryNote: deliveryNote.trim(),
        paymentLabel,
        items: [...items],
        totals,
        status: 'received', // 'received' | 'preparing' | 'ready'
      }

      placeOrder(newOrder)
      earnDemoPoints(totals.earnedPoints)
      clearCart()
      setConfirmedOrder(newOrder)
      setIsProcessing(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 600)
  }

  const handleAdvanceStatus = () => {
    if (!confirmedOrder) return
    const next =
      confirmedOrder.status === 'received'
        ? 'preparing'
        : confirmedOrder.status === 'preparing'
          ? 'ready'
          : 'ready'
    updateOrderStatus(confirmedOrder.id, next)
    setConfirmedOrder((prev) => ({ ...prev, status: next }))
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm text-charcoal bg-white border rounded-md placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-republic-red/20 transition-colors'

  // Confirmed Order & Live Tracker View
  if (confirmedOrder) {
    const trackerSteps = [
      {
        id: 'received',
        label: 'Order Received',
        hint: `Sent to ${confirmedOrder.branch.name}`,
        Icon: PackageCheck,
      },
      {
        id: 'preparing',
        label: 'Preparing in Kitchen',
        hint: '24-hr marinated chicken cooking fresh',
        Icon: ChefHat,
      },
      {
        id: 'ready',
        label:
          confirmedOrder.diningMode === 'delivery'
            ? 'Out for Delivery'
            : 'Ready for Counter Pickup',
        hint:
          confirmedOrder.diningMode === 'delivery'
            ? confirmedOrder.branch.deliveryEstimate
            : confirmedOrder.branch.pickupEstimate,
        Icon: confirmedOrder.diningMode === 'delivery' ? Truck : Store,
      },
    ]

    const currentStepIdx = trackerSteps.findIndex(
      (s) => s.id === confirmedOrder.status
    )

    return (
      <div className="min-h-screen flex flex-col bg-warm-cream">
        <header className="bg-white border-b border-charcoal/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link to="/home">
              <BrandLogo />
            </Link>
            <Link
              to="/home"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-charcoal hover:text-republic-red"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 py-10 lg:py-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto px-4 sm:px-6"
          >
            <div className="bg-white border border-charcoal/10 rounded-xl p-6 sm:p-9 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-charcoal/10">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Demonstration Order Confirmed</span>
                  </p>
                  <h1 className="font-display font-bold text-2xl sm:text-3xl text-charcoal">
                    Thank you, {confirmedOrder.customerName}!
                  </h1>
                  <p className="text-xs sm:text-sm text-charcoal/65 mt-1">
                    Order Reference: <strong>#{confirmedOrder.id}</strong>{' '}
                    &middot; Placed at {confirmedOrder.createdAt}
                  </p>
                </div>

                <div className="bg-warm-cream border border-charcoal/10 rounded-lg px-4 py-2.5 text-right">
                  <p className="text-[11px] text-charcoal/60">
                    Points Earned
                  </p>
                  <p className="text-sm font-bold text-republic-red">
                    +{confirmedOrder.totals.earnedPoints} demo pts
                  </p>
                </div>
              </div>

              {/* Live Order Progress Tracker */}
              <div className="py-7 border-b border-charcoal/10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <h2 className="text-sm font-semibold text-charcoal">
                    Live Order Tracker
                  </h2>
                  {confirmedOrder.status !== 'ready' && (
                    <button
                      type="button"
                      onClick={handleAdvanceStatus}
                      className="px-3 py-1.5 rounded-md bg-soft-grey hover:bg-warm-cream border border-charcoal/15 text-xs font-semibold text-charcoal transition-colors cursor-pointer"
                    >
                      Simulate Next Kitchen Step
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {trackerSteps.map((step, idx) => {
                    const isDone = idx <= currentStepIdx
                    const isCurrent = idx === currentStepIdx
                    const Icon = step.Icon

                    return (
                      <div
                        key={step.id}
                        className={`p-4 rounded-xl border transition-colors ${
                          isCurrent
                            ? 'bg-warm-cream border-republic-red'
                            : isDone
                              ? 'bg-white border-emerald-600/40'
                              : 'bg-soft-grey/40 border-charcoal/10 opacity-60'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2.5">
                          <Icon
                            className={`w-5 h-5 ${
                              isCurrent
                                ? 'text-republic-red'
                                : isDone
                                  ? 'text-emerald-600'
                                  : 'text-charcoal/50'
                            }`}
                          />
                          {isDone && (
                            <Check className="w-4 h-4 text-emerald-600" />
                          )}
                        </div>
                        <p className="text-xs font-semibold text-charcoal">
                          {step.label}
                        </p>
                        <p className="text-[11px] text-charcoal/60 mt-1">
                          {step.hint}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Receipt Summary */}
              <div className="pt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-lg bg-soft-grey/50">
                    <p className="text-charcoal/55">Kitchen &amp; Mode</p>
                    <p className="font-semibold text-charcoal mt-1">
                      {confirmedOrder.branch.name} (
                      {confirmedOrder.diningMode === 'delivery'
                        ? 'Delivery'
                        : 'Store Pickup'}
                      )
                    </p>
                    <p className="text-charcoal/65 mt-0.5">
                      {confirmedOrder.address}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-soft-grey/50">
                    <p className="text-charcoal/55">Payment Method</p>
                    <p className="font-semibold text-charcoal mt-1">
                      {confirmedOrder.paymentLabel}
                    </p>
                    <p className="text-charcoal/65 mt-0.5">
                      Total Paid (Demo):{' '}
                      <strong>{formatNaira(confirmedOrder.totals.total)}</strong>
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/home')}
                    className="px-6 py-3 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Back to Homepage
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      {/* Top Checkout Header */}
      <header className="bg-white border-b border-charcoal/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/home">
            <BrandLogo />
          </Link>

          <p className="hidden sm:inline-flex items-center gap-1.5 text-xs text-charcoal/65">
            <Lock className="w-3.5 h-3.5 text-republic-red" />
            <span>Demonstration Checkout &amp; Payment</span>
          </p>

          <Link
            to="/home"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-charcoal/15 bg-white hover:bg-soft-grey/60 text-xs sm:text-sm font-semibold text-charcoal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Menu</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div className="max-w-md mx-auto bg-white border border-charcoal/10 rounded-xl p-8 text-center shadow-xs">
              <div className="w-12 h-12 rounded-full bg-warm-cream mx-auto flex items-center justify-center text-republic-red mb-4">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h1 className="font-display font-bold text-2xl text-charcoal">
                Your order bag is empty
              </h1>
              <p className="text-xs sm:text-sm text-charcoal/65 mt-2">
                Add meals or bundles from the menu before proceeding to payment.
              </p>
              <Link
                to="/home"
                className="mt-6 inline-block px-6 py-3 rounded-md bg-republic-red hover:bg-republic-red-dark text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Explore the Menu
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmitOrder}
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Details & Payment Method */}
              <div className="lg:col-span-7 space-y-6">
                {/* Card 1: Fulfillment & Contact */}
                <section className="bg-white border border-charcoal/10 rounded-xl p-6 sm:p-7 shadow-xs">
                  <p className="text-xs font-semibold text-republic-red mb-1">
                    Step 1 of 2
                  </p>
                  <h1 className="font-display font-bold text-2xl text-charcoal">
                    Contact &amp; Fulfillment Details
                  </h1>

                  {/* Delivery vs Pickup Switcher */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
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
                          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-md border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-warm-cream border-republic-red text-republic-red'
                              : 'bg-white border-charcoal/15 text-charcoal/70 hover:border-charcoal/30'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{label}</span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Kitchen Branch Selector */}
                  <div className="mt-5">
                    <label
                      htmlFor="checkout-branch"
                      className="block text-xs font-semibold text-charcoal mb-1.5"
                    >
                      Preparing kitchen
                    </label>
                    <select
                      id="checkout-branch"
                      value={selectedBranch.id}
                      onChange={(e) => setSelectedBranch(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-charcoal bg-white border border-charcoal/15 rounded-md focus:outline-none focus:border-republic-red"
                    >
                      {BRANCHES.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.name} ({branch.address})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name & Phone */}
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value)
                          if (errors.fullName)
                            setErrors((prev) => ({ ...prev, fullName: '' }))
                        }}
                        placeholder="e.g. Amara Okafor"
                        className={`${inputBase} ${
                          errors.fullName
                            ? 'border-republic-red'
                            : 'border-charcoal/15 focus:border-republic-red'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-republic-red">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-phone"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Phone number
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value)
                          if (errors.phone)
                            setErrors((prev) => ({ ...prev, phone: '' }))
                        }}
                        placeholder="+234 800 000 0000"
                        className={`${inputBase} ${
                          errors.phone
                            ? 'border-republic-red'
                            : 'border-charcoal/15 focus:border-republic-red'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-republic-red">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Delivery Address or Pickup Info */}
                  {diningMode === 'delivery' ? (
                    <div className="mt-4 space-y-4">
                      <div>
                        <label
                          htmlFor="checkout-address"
                          className="block text-xs font-semibold text-charcoal mb-1.5"
                        >
                          Delivery address / area
                        </label>
                        <input
                          id="checkout-address"
                          type="text"
                          value={address}
                          onChange={(e) => {
                            setAddress(e.target.value)
                            if (errors.address)
                              setErrors((prev) => ({ ...prev, address: '' }))
                          }}
                          placeholder="e.g. 14 Adeola Odeku Street, Victoria Island"
                          className={`${inputBase} ${
                            errors.address
                              ? 'border-republic-red'
                              : 'border-charcoal/15 focus:border-republic-red'
                          }`}
                        />
                        {errors.address && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-republic-red">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.address}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-note"
                          className="block text-xs font-semibold text-charcoal mb-1.5"
                        >
                          Delivery instructions (optional)
                        </label>
                        <input
                          id="checkout-note"
                          type="text"
                          value={deliveryNote}
                          onChange={(e) => setDeliveryNote(e.target.value)}
                          placeholder="e.g. Call on arrival at the gate"
                          className={`${inputBase} border-charcoal/15 focus:border-republic-red`}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 p-4 rounded-lg bg-warm-cream border border-charcoal/10 flex items-start gap-3 text-xs">
                      <MapPin className="w-4 h-4 text-republic-red shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-charcoal">
                          Counter Pickup at {selectedBranch.name}
                        </p>
                        <p className="text-charcoal/70 mt-0.5">
                          {selectedBranch.address} &middot;{' '}
                          {selectedBranch.pickupEstimate}
                        </p>
                      </div>
                    </div>
                  )}
                </section>

                {/* Card 2: Demonstration Payment Method */}
                <section className="bg-white border border-charcoal/10 rounded-xl p-6 sm:p-7 shadow-xs">
                  <p className="text-xs font-semibold text-republic-red mb-1">
                    Step 2 of 2
                  </p>
                  <h2 className="font-display font-bold text-2xl text-charcoal">
                    Payment Method
                  </h2>
                  <p className="text-xs text-charcoal/65 mt-1">
                    Demonstration payment preview — no real card or bank
                    account is charged.
                  </p>

                  {/* 3 Payment Options */}
                  <div className="mt-5 space-y-3">
                    {PAYMENT_METHODS.map(({ id, title, subtitle, Icon }) => {
                      const active = paymentMethod === id
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setPaymentMethod(id)
                            setErrors({})
                          }}
                          className={`w-full text-left p-4 rounded-xl border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            active
                              ? 'bg-warm-cream border-[1.5px] border-republic-red'
                              : 'bg-white border-charcoal/15 hover:border-charcoal/30'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-republic-red text-white'
                                  : 'bg-soft-grey text-charcoal/70'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-xs sm:text-sm font-semibold text-charcoal">
                                {title}
                              </p>
                              <p className="text-[11px] text-charcoal/60 mt-0.5">
                                {subtitle}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              active
                                ? 'border-republic-red bg-republic-red'
                                : 'border-charcoal/30'
                            }`}
                          >
                            {active && (
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Option 1 Details: Card Demo */}
                  {paymentMethod === 'card' && (
                    <div className="mt-5 p-4 rounded-xl bg-soft-grey/45 border border-charcoal/10 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-charcoal">
                          Simulated Card Details
                        </p>
                        <button
                          type="button"
                          onClick={handleFillDemoCard}
                          className="text-xs font-semibold text-republic-red hover:underline cursor-pointer"
                        >
                          Fill Demo Card
                        </button>
                      </div>

                      <div>
                        <label
                          htmlFor="demo-card-number"
                          className="block text-xs font-medium text-charcoal/75 mb-1"
                        >
                          Card number
                        </label>
                        <input
                          id="demo-card-number"
                          type="text"
                          value={cardNumber}
                          onChange={(e) => {
                            setCardNumber(e.target.value)
                            if (errors.cardNumber)
                              setErrors((p) => ({ ...p, cardNumber: '' }))
                          }}
                          placeholder="4242 4242 4242 4242"
                          className={`${inputBase} ${
                            errors.cardNumber
                              ? 'border-republic-red'
                              : 'border-charcoal/15'
                          }`}
                        />
                        {errors.cardNumber && (
                          <p className="mt-1 text-xs text-republic-red">
                            {errors.cardNumber}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="demo-card-expiry"
                            className="block text-xs font-medium text-charcoal/75 mb-1"
                          >
                            Expiry (MM/YY)
                          </label>
                          <input
                            id="demo-card-expiry"
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => {
                              setCardExpiry(e.target.value)
                              if (errors.cardExpiry)
                                setErrors((p) => ({ ...p, cardExpiry: '' }))
                            }}
                            placeholder="12/28"
                            className={`${inputBase} ${
                              errors.cardExpiry
                                ? 'border-republic-red'
                                : 'border-charcoal/15'
                            }`}
                          />
                          {errors.cardExpiry && (
                            <p className="mt-1 text-xs text-republic-red">
                              {errors.cardExpiry}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="demo-card-cvv"
                            className="block text-xs font-medium text-charcoal/75 mb-1"
                          >
                            CVV
                          </label>
                          <input
                            id="demo-card-cvv"
                            type="password"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => {
                              setCardCvv(e.target.value)
                              if (errors.cardCvv)
                                setErrors((p) => ({ ...p, cardCvv: '' }))
                            }}
                            placeholder="424"
                            className={`${inputBase} ${
                              errors.cardCvv
                                ? 'border-republic-red'
                                : 'border-charcoal/15'
                            }`}
                          />
                          {errors.cardCvv && (
                            <p className="mt-1 text-xs text-republic-red">
                              {errors.cardCvv}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Option 2 Details: Bank Transfer Demo */}
                  {paymentMethod === 'transfer' && (
                    <div className="mt-5 p-4 rounded-xl bg-soft-grey/45 border border-charcoal/10 space-y-3 text-xs">
                      <p className="font-semibold text-charcoal">
                        Simulated Transfer Account
                      </p>
                      <div className="bg-white border border-charcoal/10 rounded-lg p-3.5 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-charcoal/60">
                            Wema Demo Bank &middot; Spice Republic Kitchen
                          </p>
                          <p className="text-base font-bold text-charcoal tracking-wide mt-0.5 tabular-nums">
                            0123456789
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyAccount}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-charcoal/15 hover:border-republic-red text-xs font-semibold text-charcoal cursor-pointer"
                        >
                          {copiedAccount ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-republic-red" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <label className="flex items-center gap-2 text-xs text-charcoal/80 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={transferConfirmed}
                          onChange={(e) => {
                            setTransferConfirmed(e.target.checked)
                            if (errors.transferConfirmed)
                              setErrors((p) => ({
                                ...p,
                                transferConfirmed: '',
                              }))
                          }}
                          className="w-4 h-4 accent-republic-red cursor-pointer"
                        />
                        <span>
                          I have completed this demonstration transfer (
                          {formatNaira(totals.total)})
                        </span>
                      </label>
                      {errors.transferConfirmed && (
                        <p className="text-xs text-republic-red">
                          {errors.transferConfirmed}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Option 3 Details: Pay on Delivery / Pickup */}
                  {paymentMethod === 'cash' && (
                    <div className="mt-5 p-4 rounded-xl bg-soft-grey/45 border border-charcoal/10 text-xs text-charcoal/75 leading-relaxed">
                      No online payment required now. You can settle{' '}
                      <strong>{formatNaira(totals.total)}</strong> via POS
                      terminal or cash{' '}
                      {diningMode === 'delivery'
                        ? 'when the rider arrives at your address.'
                        : `at the ${selectedBranch.name} pickup counter.`}
                    </div>
                  )}
                </section>
              </div>

              {/* Right Column: Sticky Order Summary */}
              <aside className="lg:col-span-5 bg-white border border-charcoal/10 rounded-xl p-6 sm:p-7 shadow-xs lg:sticky lg:top-24">
                <h2 className="font-display font-bold text-xl text-charcoal pb-4 border-b border-charcoal/10">
                  Order Summary
                </h2>

                <ul className="divide-y divide-charcoal/10 max-h-72 overflow-y-auto">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="py-3.5 flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-charcoal">
                          {item.quantity}&times; {item.name}
                        </p>
                        {item.customSummary && (
                          <p className="text-charcoal/55 mt-0.5">
                            {item.customSummary}
                          </p>
                        )}
                      </div>
                      <span className="font-semibold text-charcoal tabular-nums shrink-0">
                        {item.price === 0
                          ? 'Free'
                          : formatNaira(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-charcoal/10 space-y-2 text-xs">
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
                      <span>
                        Promo ({totals.appliedPromo?.code})
                      </span>
                      <span className="tabular-nums">
                        -{formatNaira(totals.discount)}
                      </span>
                    </div>
                  )}

                  <div className="pt-3 mt-2 border-t border-charcoal/10 flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-charcoal">
                      Total (Demo)
                    </span>
                    <span className="font-display font-bold text-2xl text-charcoal tabular-nums">
                      {formatNaira(totals.total)}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-charcoal/60">
                  Completing this order adds{' '}
                  <strong className="text-republic-red">
                    +{totals.earnedPoints} demo pts
                  </strong>{' '}
                  to your Republic Rewards balance.
                </p>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="mt-5 w-full py-3.5 px-5 rounded-md bg-republic-red hover:bg-republic-red-dark disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {isProcessing
                    ? 'Processing Demo Order...'
                    : `Place Demo Order · ${formatNaira(totals.total)}`}
                </button>
              </aside>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}