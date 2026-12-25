
import {
  Smartphone,
  Shirt,
  Sofa,
  Sparkles,
  Watch,
  Headphones,
  ArrowRight
} from 'lucide-react'

const categories = [
  {
    name: 'Electronics',
    description: 'Smart gadgets & devices',
    icon: Smartphone,
  },
  {
    name: 'Fashion',
    description: 'Trendy styles for everyone',
    icon: Shirt,
  },
  {
    name: 'Home & Living',
    description: 'Make your space beautiful',
    icon: Sofa,
  },
  {
    name: 'Beauty',
    description: 'Beauty & skincare essentials',
    icon: Sparkles,
  },
  {
    name: 'Accessories',
    description: 'Complete your look',
    icon: Watch,
  },
  {
    name: 'Audio',
    description: 'Sound that moves you',
    icon: Headphones,
  },
]

function CategorySection() {
  return (
    <section
      id="categories"
      className="mx-auto max-w-7xl px-4 py-14 lg:px-8"
    >

      {/* Section Heading */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">

        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-marigold">
            Explore Collections
          </p>

          <h2 className="text-3xl font-extrabold text-deep-aubergine md:text-4xl">
            Shop by Category
          </h2>

          <p className="mt-2 text-sm text-deep-aubergine/70 md:text-base">
            Find everything you love, all in one place.
          </p>
        </div>

        <a
          href="#featured"
          className="flex items-center gap-2 font-semibold text-deep-aubergine transition hover:text-marigold"
        >
          View All
          <ArrowRight size={18} />
        </a>

      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

        {categories.map((category) => {
          const Icon = category.icon

          return (
            <a
              href="#featured"
              key={category.name}
              className="group rounded-2xl border border-deep-aubergine/10 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-marigold hover:shadow-lg"
            >

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-deep-aubergine transition duration-300 group-hover:bg-marigold">

                <Icon
                  size={29}
                  strokeWidth={1.8}
                  className="text-marigold transition group-hover:text-deep-aubergine"
                />

              </div>

              <h3 className="mt-4 font-bold text-deep-aubergine">
                {category.name}
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                {category.description}
              </p>

            </a>
          )
        })}

      </div>

    </section>
  )
}

export default CategorySection
