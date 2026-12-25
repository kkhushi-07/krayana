
import { useState } from 'react'
import {
  Heart,
  ShoppingCart,
  Star,
  ArrowRight,
  Check
} from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    category: 'Electronics',
    price: 2499,
    oldPrice: 3999,
    rating: 4.8,
    reviews: 124,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
  },
  {
    id: 2,
    name: 'Classic Minimal Watch',
    category: 'Accessories',
    price: 1899,
    oldPrice: 2999,
    rating: 4.6,
    reviews: 98,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
  },
  {
    id: 3,
    name: 'Everyday Style Sneakers',
    category: 'Fashion',
    price: 2199,
    oldPrice: 3499,
    rating: 4.7,
    reviews: 156,
    badge: 'Trending',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
  },
  {
    id: 4,
    name: 'Premium Digital Camera',
    category: 'Electronics',
    price: 12999,
    oldPrice: 15999,
    rating: 4.9,
    reviews: 76,
    badge: 'Top Rated',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600'
  },
  {
    id: 5,
    name: 'Modern Smart Watch',
    category: 'Electronics',
    price: 3299,
    oldPrice: 4999,
    rating: 4.5,
    reviews: 112,
    badge: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600'
  },
  {
    id: 6,
    name: 'Designer Sunglasses',
    category: 'Accessories',
    price: 1499,
    oldPrice: 2499,
    rating: 4.7,
    reviews: 89,
    badge: 'Trending',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600'
  }
]

function FeaturedProducts() {
  const [wishlist, setWishlist] = useState([])
  const [addedProducts, setAddedProducts] = useState([])

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    )
  }

  const addToCart = (id) => {
    setAddedProducts((current) =>
      current.includes(id) ? current : [...current, id]
    )
  }

  return (
    <section
      id="featured"
      className="mx-auto max-w-7xl px-4 py-14 lg:px-8"
    >
      {/* Section Heading */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">

        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-marigold">
            Handpicked For You
          </p>

          <h2 className="text-3xl font-extrabold text-deep-aubergine md:text-4xl">
            Featured Products
          </h2>

          <p className="mt-2 text-sm text-deep-aubergine/70">
            Discover products worth adding to your collection.
          </p>
        </div>

        <a
          href="#featured"
          className="flex items-center gap-2 font-semibold text-deep-aubergine hover:text-marigold"
        >
          Explore All
          <ArrowRight size={18} />
        </a>

      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {products.map((product) => {
          const isWishlisted = wishlist.includes(product.id)
          const isAdded = addedProducts.includes(product.id)

          return (
            <article
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-deep-aubergine/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Product Image */}
              <div className="relative overflow-hidden bg-ice-silver">

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 rounded-lg bg-marigold px-3 py-1 text-xs font-bold text-deep-aubergine">
                  {product.badge}
                </span>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  aria-pressed={isWishlisted}
                  className="absolute right-3 top-3 rounded-full bg-white p-2.5 shadow-md transition hover:bg-ice-silver"
                >
                  <Heart
                    size={19}
                    className={
                      isWishlisted
                        ? 'fill-red-500 text-red-500'
                        : 'text-deep-aubergine'
                    }
                  />
                </button>

              </div>

              {/* Product Details */}
              <div className="p-5">

                <p className="text-xs font-semibold uppercase tracking-wide text-deep-aubergine/50">
                  {product.category}
                </p>

                <h3 className="mt-2 min-h-12 text-lg font-bold text-deep-aubergine">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="mt-2 flex items-center gap-2">

                  <div className="flex items-center gap-1 text-marigold">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm font-bold text-deep-aubergine">
                      {product.rating}
                    </span>
                  </div>

                  <span className="text-xs text-slate-500">
                    ({product.reviews} reviews)
                  </span>

                </div>

                {/* Price */}
                <div className="mt-4 flex items-center gap-3">

                  <span className="text-xl font-extrabold text-deep-aubergine">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>

                  <span className="text-sm text-slate-400 line-through">
                    ₹{product.oldPrice.toLocaleString('en-IN')}
                  </span>

                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={() => addToCart(product.id)}
                  disabled={isAdded}
                  className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold transition ${
                    isAdded
                      ? 'bg-green-100 text-green-800'
                      : 'bg-deep-aubergine text-white hover:bg-[#51154A]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check size={18} />
                      Added
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={18} />
                      Add to Cart
                    </>
                  )}
                </button>

              </div>
            </article>
          )
        })}

      </div>
    </section>
  )
}

export default FeaturedProducts
