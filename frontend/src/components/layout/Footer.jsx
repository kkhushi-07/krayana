import {
  ShoppingBag,
  ArrowRight,
  Globe,
  Share2,
  Mail,
} from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-deep-aubergine text-ice-silver">

      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-marigold p-2">
                <ShoppingBag
                  size={25}
                  className="text-deep-aubergine"
                />
              </div>

              <h2 className="text-2xl font-extrabold text-white">
                Krayana<span className="text-marigold">.</span>
              </h2>
            </div>

            <p className="mt-5 max-w-xs text-sm leading-7 text-ice-silver/75">
              Discover. Compare. Shop Smarter.
              Your smarter shopping destination for
              discovering products and making better choices.
            </p>

            {/* Social Media */}
            <div className="mt-5 flex items-center gap-4">
              <a href="#" aria-label="Instagram" className="hover:text-marigold">
                <Globe size={20} />
              </a>

              <a href="#" aria-label="Facebook" className="hover:text-marigold">
                <span className="text-xl font-bold leading-none">f</span>
              </a>

              <a href="#" aria-label="YouTube" className="hover:text-marigold">
                <Share2 size={20} />
              </a>

              <a href="#" aria-label="Email" className="hover:text-marigold">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="mb-5 font-bold text-white">
              Explore
            </h3>

            <ul className="space-y-3 text-sm text-ice-silver/75">
              <li>
                <a href="#categories" className="hover:text-marigold">
                  Shop Categories
                </a>
              </li>
              <li>
                <a href="#featured" className="hover:text-marigold">
                  Featured Products
                </a>
              </li>
              <li>
                <a href="#deals" className="hover:text-marigold">
                  Special Offers
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-5 font-bold text-white">
              Customer Care
            </h3>

            <ul className="space-y-3 text-sm text-ice-silver/75">
              <li>Help Centre</li>
              <li>Shipping Information</li>
              <li>Returns & Refunds</li>
              <li>Frequently Asked Questions</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-5 font-bold text-white">
              Stay Updated
            </h3>

            <p className="mb-4 text-sm leading-6 text-ice-silver/75">
              Get updates about new collections and special offers.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex overflow-hidden rounded-lg bg-white"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                aria-label="Email address"
                className="min-w-0 flex-1 px-3 py-3 text-sm text-deep-aubergine outline-none"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-marigold px-4 text-deep-aubergine hover:bg-yellow-400"
              >
                <ArrowRight size={20} />
              </button>
            </form>

            <p className="mt-3 text-xs text-ice-silver/60">
              Newsletter subscription will be connected later.
            </p>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 border-t border-white/15 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row">

            <p className="text-xs text-ice-silver/70">
              © {new Date().getFullYear()} Krayana. All rights reserved.
            </p>

            <p className="text-sm font-medium text-marigold">
              Discover. Compare. Shop Smarter.
            </p>

          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
