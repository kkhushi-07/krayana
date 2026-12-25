
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react'

function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">

      <div className="relative overflow-hidden rounded-3xl bg-deep-aubergine px-6 py-12 md:px-12 lg:py-16">

        {/* Decorative Background */}
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-marigold/10 blur-3xl" />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">

          {/* Left Content */}
          <div className="max-w-xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-marigold/30 bg-white/5 px-4 py-2 text-sm text-marigold">
              <Sparkles size={16} />
              THE SMARTER WAY TO SHOP
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Discover More.
              <span className="block text-marigold">
                Shop Smarter.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-ice-silver md:text-lg">
              Find your favourites, explore new collections and
              discover a shopping experience designed around you.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-xl bg-marigold px-6 py-3.5 font-bold text-deep-aubergine transition hover:bg-yellow-400"
              >
                Explore Collection
                <ArrowRight size={19} />
              </a>

              <a
                href="#featured"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Discover Products
              </a>

            </div>

            {/* Trust Highlights */}
            <div className="mt-10 flex flex-wrap gap-6">

              <div className="flex items-center gap-2 text-sm text-ice-silver">
                <ShieldCheck size={19} className="text-marigold" />
                Smart Shopping
              </div>

              <div className="flex items-center gap-2 text-sm text-ice-silver">
                <ShoppingBag size={19} className="text-marigold" />
                Curated Collections
              </div>

            </div>

          </div>

          {/* Right Product Showcase */}
          <div className="relative mx-auto w-full max-w-md">

            {/* Main Product Image */}
            <div className="overflow-hidden rounded-3xl border-4 border-white/10 bg-white p-3 shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=85"
                alt="Premium red sneakers"
                className="h-72 w-full rounded-2xl object-cover md:h-96"
              />

              <div className="flex items-center justify-between px-2 py-4">
                <div>
                  <p className="font-bold text-deep-aubergine">
                    Style Meets Comfort
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Explore your next favourite.
                  </p>
                </div>

                <div className="rounded-full bg-marigold p-3">
                  <ArrowRight size={20} className="text-deep-aubergine" />
                </div>
              </div>

            </div>

            {/* Floating Label */}
            <div className="absolute -left-5 top-10 rounded-xl border border-white/20 bg-white px-4 py-3 shadow-xl md:-left-10">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-marigold" />
                <span className="text-sm font-bold text-deep-aubergine">
                  Discover More
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  )
}

export default Hero
