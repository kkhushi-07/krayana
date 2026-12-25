
import {
  ArrowRight,
  Tag,
  Smartphone,
  Shirt,
  Gift,
  Sparkles
} from 'lucide-react'

const offers = [
  {
    title: 'Tech Deals',
    description: 'Explore deals on gadgets and electronics.',
    icon: Smartphone,
    discount: 'UP TO 30% OFF',
  },
  {
    title: 'Style Deals',
    description: 'Discover fresh looks and everyday fashion.',
    icon: Shirt,
    discount: 'UP TO 40% OFF',
  },
]

function OfferSection() {
  return (
    <section
      id="deals"
      className="mx-auto max-w-7xl px-4 py-14 lg:px-8"
    >
      {/* Section Heading */}
      <div className="mb-8">
        <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-marigold">
          <Sparkles size={16} />
          Specially Selected For You
        </p>

        <h2 className="text-3xl font-extrabold text-deep-aubergine md:text-4xl">
          Exclusive Deals
        </h2>

        <p className="mt-2 text-sm text-deep-aubergine/70 md:text-base">
          Great finds deserve even better prices.
        </p>
      </div>

      {/* Main Offer Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-deep-aubergine p-7 md:p-12">

        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-marigold/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">

          <div className="max-w-xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-marigold/30 bg-white/5 px-4 py-2 text-xs font-bold tracking-wider text-marigold">
              <Tag size={15} />
              KRAYANA SPECIAL OFFERS
            </span>

            <h3 className="mt-6 text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Upgrade Your Lifestyle.
              <span className="block text-marigold">
                Save Up to 40%
              </span>
            </h3>

            <p className="mt-4 max-w-md leading-7 text-ice-silver">
              Discover exciting offers across selected collections
              and make every shopping experience worthwhile.
            </p>

            <a
              href="#featured"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-marigold px-6 py-3 font-bold text-deep-aubergine transition hover:bg-yellow-400"
            >
              Shop Deals
              <ArrowRight size={19} />
            </a>

          </div>

          <div className="flex justify-center">
            <div className="flex h-44 w-44 rotate-6 flex-col items-center justify-center rounded-full border-4 border-dashed border-marigold bg-white/5 text-center md:h-56 md:w-56">

              <Gift size={40} className="text-marigold" />

              <span className="mt-3 text-sm font-bold text-white">
                SPECIAL
              </span>

              <span className="text-4xl font-extrabold text-marigold">
                40%
              </span>

              <span className="text-xs font-semibold text-ice-silver">
                SELECTED DEALS
              </span>

            </div>
          </div>

        </div>
      </div>

      {/* Individual Offer Cards */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">

        {offers.map((offer) => {
          const Icon = offer.icon

          return (
            <div
              key={offer.title}
              className="group rounded-2xl border border-deep-aubergine/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-marigold hover:shadow-lg"
            >

              <div className="flex items-start justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-deep-aubergine text-marigold transition group-hover:bg-marigold group-hover:text-deep-aubergine">
                  <Icon size={27} />
                </div>

                <span className="rounded-lg bg-marigold/20 px-3 py-2 text-xs font-extrabold text-deep-aubergine">
                  {offer.discount}
                </span>

              </div>

              <h3 className="mt-5 text-xl font-bold text-deep-aubergine">
                {offer.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {offer.description}
              </p>

              <a
                href="#featured"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-deep-aubergine transition hover:text-marigold"
              >
                Explore Offers
                <ArrowRight size={17} />
              </a>

            </div>
          )
        })}

      </div>

    </section>
  )
}

export default OfferSection
