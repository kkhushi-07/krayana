
import { useState } from 'react'
import { Search } from 'lucide-react'

const suggestions = [
  'Smartphones',
  'Laptops',
  'Wireless Headphones',
  'Smart Watches',
  'Men Fashion',
  'Women Fashion',
  'Shoes',
  'Home Decor',
  'Skincare',
  'Beauty Products',
  'Gaming Accessories',
  'Bluetooth Speakers',
]

function SearchBar() {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const filteredSuggestions = suggestions.filter((item) =>
    item.toLowerCase().includes(query.trim().toLowerCase())
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowSuggestions(false)
  }

  return (
    <div className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className="flex items-center overflow-hidden rounded-xl border border-deep-aubergine/20 bg-white shadow-sm"
      >
        <Search size={20} className="ml-4 shrink-0 text-deep-aubergine" />

        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setShowSuggestions(true)
          }}
          onFocus={() => setShowSuggestions(true)}
          placeholder="Search products, brands and more..."
          aria-label="Search products"
          className="w-full px-3 py-3 text-sm text-deep-aubergine outline-none placeholder:text-slate-400"
        />

        <button
          type="submit"
          aria-label="Submit search"
          className="bg-deep-aubergine px-5 py-3 text-white transition hover:bg-[#51154A]"
        >
          <Search size={19} />
        </button>
      </form>

      {showSuggestions && query.trim() && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-deep-aubergine/10 bg-white shadow-xl">

          {filteredSuggestions.length > 0 ? (
            filteredSuggestions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setQuery(item)
                  setShowSuggestions(false)
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-deep-aubergine transition hover:bg-ice-silver"
              >
                <Search size={16} className="text-marigold" />
                {item}
              </button>
            ))
          ) : (
            <p className="px-4 py-3 text-sm text-slate-500">
              No suggestions found.
            </p>
          )}

        </div>
      )}
    </div>
  )
}

export default SearchBar
