import { X, Plus, Sparkles } from 'lucide-react'

export default function ProductModal({ product, onClose, onAddToBag }) {
  if (!product) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-[#1D1C19]/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative z-10 w-full max-w-3xl rounded-[2rem] border border-[#E5DFD3] bg-[#FBF9F5] overflow-hidden shadow-2xl grid md:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#FBF9F5]/90 border border-[#E5DFD3] text-[#1D1C19] hover:bg-[#1D1C19] hover:text-[#FBF9F5] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Studio Photo */}
        <div className="bg-[#F3EFE8] aspect-square md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#4F5D47] font-medium">
              <span>{product.category}</span>
              <span>·</span>
              <span>{product.volume}</span>
            </div>

            <h3 className="font-editorial text-3xl text-[#1D1C19] leading-tight">
              {product.name}
            </h3>
            <p className="text-sm text-[#5E5A52] leading-relaxed">{product.description}</p>

            <div className="space-y-1.5 pt-1">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#1D1C19] font-semibold">
                Key Actives
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.keyActives.map((active) => (
                  <span
                    key={active}
                    className="rounded-full bg-[#F3EFE8] border border-[#E5DFD3] px-3 py-1 text-xs text-[#4F5D47]"
                  >
                    {active}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#F3EFE8]/70 border border-[#E5DFD3] p-4 space-y-1">
              <p className="text-[10px] tracking-[0.16em] uppercase text-[#4F5D47] font-semibold">
                Application Ritual
              </p>
              <p className="text-xs text-[#5E5A52] leading-relaxed">{product.howToUse}</p>
            </div>

            <div className="flex items-start gap-2 text-xs text-[#4F5D47]">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{product.clinicalNote}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5DFD3] flex items-center justify-between gap-4">
            <span className="text-2xl font-medium text-[#1D1C19]">${product.price}</span>
            <button
              type="button"
              onClick={() => {
                onAddToBag(product)
                onClose()
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#1D1C19] hover:bg-[#4F5D47] text-[#FBF9F5] px-6 py-3 text-xs tracking-[0.15em] uppercase font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
