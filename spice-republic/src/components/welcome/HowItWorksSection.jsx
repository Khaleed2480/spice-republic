import { HOW_IT_WORKS_STEPS } from '../../data/welcomeData'

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-white border-b border-charcoal/10 py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-republic-red mb-2">
              Seamless Experience
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-charcoal tracking-tight">
              From welcome to table in three clear steps.
            </h2>
          </div>

          <p className="text-sm text-charcoal/65 max-w-md">
            A straightforward ordering journey designed around speed, clarity,
            and freshly prepared food.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-warm-cream/65 border border-charcoal/10 rounded-xl p-6"
            >
              <p className="text-xs font-semibold text-republic-red mb-3">
                {item.step}
              </p>
              <h3 className="font-display font-bold text-lg text-charcoal mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}