import signaturePlatterImg from '../../assets/images/welcome/signature-platter.jpg'
import { BRANCHES } from '../../data/branches'
import { useOrderStore } from '../../store/useOrderStore'

export default function AuthContextCard({ step, mode }) {
  const diningMode = useOrderStore((state) => state.diningMode)
  const selectedBranchId = useOrderStore((state) => state.selectedBranchId)

  const selectedBranch =
    BRANCHES.find((branch) => branch.id === selectedBranchId) || BRANCHES[0]

  const eyebrow =
    step === 'personalise'
      ? 'Step 2 of 2 · Personalisation'
      : 'Step 1 of 2 · Account Access'

  const heading =
    step === 'personalise'
      ? 'Tailor your kitchen experience.'
      : mode === 'login'
        ? 'Welcome back to the table.'
        : 'Join the Spice Republic table.'

  const description =
    step === 'personalise'
      ? 'Share a few quick preferences so we can highlight meals, portions, and combos that suit your taste.'
      : 'Create an account or sign in to save your favourite combinations, delivery addresses, and order history.'

  return (
    <aside className="bg-sand-cream border border-charcoal/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between w-full">
      <div>
        <p className="inline-flex items-center gap-2 text-xs font-semibold text-republic-red mb-3">
          <span className="w-2 h-2 rounded-full bg-golden-accent" />
          <span>{eyebrow}</span>
        </p>

        <h1 className="font-display font-bold text-2xl sm:text-3xl text-charcoal leading-[1.12] tracking-tight">
          {heading}
        </h1>

        <p className="mt-3 text-xs sm:text-sm text-charcoal/70 leading-relaxed">
          {description}
        </p>

        <div className="mt-6 rounded-lg overflow-hidden aspect-[4/3] bg-soft-grey border border-charcoal/10">
          <img
            src={signaturePlatterImg}
            alt="Signature flame-grilled and crispy chicken platter with smoky jollof rice"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-charcoal/10 space-y-2.5 text-xs">
        <div className="flex items-center justify-between gap-4">
          <span className="text-charcoal/60">Selected kitchen</span>
          <span className="font-semibold text-charcoal text-right">
            {selectedBranch.name}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-charcoal/60">Fulfillment mode</span>
          <span className="font-semibold text-charcoal text-right">
            {diningMode === 'delivery' ? 'Delivery' : 'Store Pickup'}
          </span>
        </div>
      </div>
    </aside>
  )
}