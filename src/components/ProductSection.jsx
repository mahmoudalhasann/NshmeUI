import { useState } from 'react'
import { Plus, Eye, Check } from 'lucide-react'
import { PRODUCTS } from '../data/skincareData'

const CATEGORIES = ['All', 'Cleanse', 'Treat', 'Nourish', 'Protect']

export default function ProductSection({ onAddToBag, onQuickView }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [recentlyAddedId, setRecentlyAddedId] = useState(null)

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory)

  const handleAdd = (product) => {
    onAddToBag(product)
    setRecentlyAddedId(product.id)
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev))
    }, 1200)
  }

  return (
    <section id="formulations" className="py-20 lg:py-28 border-b border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading + Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#4F5D47] font-medium mb-2">
              The Core Collection
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#1D1C19] leading-tight">
              Four intentional{' '}
              <span className="italic font-normal text-[#4F5D47]">formulations.</span>
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter formulations">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs tracking-[0.14em] uppercase transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1D1C19] text-[#FBF9F5]'
                      : 'bg-[#F3EFE8] text-[#5E5A52] hover:bg-[#E5DFD3] hover:text-[#1D1C19]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id
            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between rounded-3xl border border-[#E5DFD3] bg-[#FBF9F5] overflow-hidden hover:border-[#4F5D47]/50 transition-all duration-300 hover:shadow-[0_20px_45px_-20px_rgba(29,28,25,0.12)]"
              >
                <div>
                  {/* Image Frame */}
                  <div className="relative aspect-square bg-[#F3EFE8] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FBF9F5]/90 backdrop-blur-sm border border-[#E5DFD3] px-3 py-1 text-[10px] tracking-[0.15em] uppercase text-[#1D1C19] font-medium">
                      {product.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FBF9F5]/92 backdrop-blur-sm border border-[#E5DFD3] px-3 py-1.5 text-[11px] tracking-[0.12em] uppercase text-[#1D1C19] opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity hover:bg-[#1D1C19] hover:text-[#FBF9F5] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Details
                    </button>
                  </div>

                  {/* Card Copy */}
                  <div className="p-5 pb-3">
                    <div className="flex items-center justify-between text-[11px] tracking-[0.15em] uppercase text-[#5E5A52] mb-1.5">
                      <span>{product.category}</span>
                      <span>{product.volume}</span>
                    </div>
                    <h3 className="font-editorial text-2xl text-[#1D1C19] leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#5E5A52] mt-1 leading-relaxed">
                      {product.subtitle}
                    </p>

                    {/* Active chips */}
                    <div className="flex flex-wrap gap-1.5 mt-3.5">
                      {product.keyActives.slice(0, 2).map((active) => (
                        <span
                          key={active}
                          className="rounded-md bg-[#F3EFE8] px-2 py-0.5 text-[10px] text-[#4F5D47] font-medium"
                        >
                          {active}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price + Add Action */}
                <div className="p-5 pt-3 mt-2 border-t border-[#E5DFD3]/70 flex items-center justify-between gap-3">
                  <span className="text-base font-medium text-[#1D1C19]">${product.price}</span>
                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] tracking-[0.14em] uppercase font-medium transition-all cursor-pointer ${
                      isAdded
                        ? 'bg-[#4F5D47] text-[#FBF9F5]'
                        : 'bg-[#1D1C19] text-[#FBF9F5] hover:bg-[#4F5D47]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> Add to Bag
                      </>
                    )}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
