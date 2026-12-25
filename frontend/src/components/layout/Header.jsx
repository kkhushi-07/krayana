import SearchBar from '../common/SearchBar'

import {
  ShoppingBag,
  Search,
  UserRound,
  Package,
  ShoppingCart,
  Heart,
  
} from 'lucide-react'

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-deep-aubergine/10 bg-ice-silver">

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 lg:px-8">

        {/* Brand Logo */}
        <a href="/" className="flex shrink-0 items-center gap-2">
          <div className="rounded-xl bg-deep-aubergine p-2.5">
            <ShoppingBag size={25} className="text-marigold" />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-deep-aubergine">
            Krayana<span className="text-marigold">.</span>
          </span>
        </a>

        {/* Search Bar */}
        <div className="order-3 w-full md:order-none md:flex-1 md:max-w-xl">
          <SearchBar />
        </div>


        {/* Action Icons */}
        <div className="flex items-center gap-4 sm:gap-6">

          <button
            type="button"
            aria-label="Account"
            className="flex flex-col items-center gap-1 text-deep-aubergine transition hover:text-marigold"
          >
            <UserRound size={22} />
            <span className="hidden text-xs font-medium sm:block">Account</span>
          </button>

          <button
            type="button"
            aria-label="Wishlist"
            className="flex flex-col items-center gap-1 text-deep-aubergine transition hover:text-marigold"
          >
            <Heart size={22} />
            <span className="hidden text-xs font-medium sm:block">Wishlist</span>
          </button>

          <button
            type="button"
            aria-label="Orders"
            className="flex flex-col items-center gap-1 text-deep-aubergine transition hover:text-marigold"
          >
            <Package size={22} />
            <span className="hidden text-xs font-medium sm:block">Orders</span>
          </button>

          <button
            type="button"
            aria-label="Shopping cart"
            className="relative flex flex-col items-center gap-1 text-deep-aubergine transition hover:text-marigold"
          >
            <ShoppingCart size={22} />

            <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-marigold text-[10px] font-bold text-deep-aubergine">
              0
            </span>

            <span className="hidden text-xs font-medium sm:block">Cart</span>
          </button>

        </div>
      </div>

      {/* Category Navigation */}
      <nav className="border-t border-deep-aubergine/10 bg-white/60">
        <div className="mx-auto flex max-w-7xl items-center gap-8 overflow-x-auto whitespace-nowrap px-4 py-3 text-sm font-medium text-deep-aubergine lg:px-8">

          <a href="#categories" className="hover:text-marigold">
            All Categories
          </a>

          <a href="#categories" className="hover:text-marigold">
            Electronics
          </a>

          <a href="#categories" className="hover:text-marigold">
            Fashion
          </a>

          <a href="#categories" className="hover:text-marigold">
            Home & Living
          </a>

          <a href="#categories" className="hover:text-marigold">
            Beauty
          </a>

          <a href="#deals" className="font-bold text-deep-aubergine hover:text-marigold">
            Special Offers ✨
          </a>

        </div>
      </nav>

    </header>
  )
}

export default Header
