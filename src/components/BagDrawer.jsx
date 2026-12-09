import { useState } from 'react'
import { X, Plus, Minus, Trash2, CheckCircle2, ShoppingBag } from 'lucide-react'

const FREE_SHIPPING_THRESHOLD = 95

export default function BagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}) {
  const [checkedOut, setCheckedOut] = useState(false)

  if (!isOpen) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  const handleCheckout = () => {
    setCheckedOut(true)
    onClearBag()
  }

  const handleClose = () => {
    setCheckedOut(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1D1C19]/45 backdrop-blur-xs"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        aria-label="Shopping Bag"
        className="relative z-10 w-full max-w-md bg-[#FBF9F5] border-l border-[#E5DFD3] h-full flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5DFD3] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#4F5D47]" />
            <h2 className="font-editorial text-2xl text-[#1D1C19]">Your Ritual Bag</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="p-2 rounded-full hover:bg-[#F3EFE8] text-[#5E5A52] hover:text-[#1D1C19] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shipping Progress */}
        {!checkedOut && (
          <div className="px-6 py-3.5 bg-[#F3EFE8]/70 border-b border-[#E5DFD3] space-y-2">
            <p className="text-xs text-[#1D1C19]">
              {remaining === 0 ? (
                <span className="text-[#4F5D47] font-medium">
                  Unlocked: Complimentary shipping &amp; glass travel dropper
                </span>
              ) : (
                <>
                  Add <span className="font-semibold">${remaining}</span> more for complimentary
                  shipping &amp; travel dropper
                </>
              )}
            </p>
            <div className="h-1.5 w-full rounded-full bg-[#E5DFD3] overflow-hidden">
              <div
                className="h-full bg-[#4F5D47] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="w-14 h-14 rounded-full bg-[#D8DFD3] text-[#4F5D47] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-editorial text-3xl text-[#1D1C19]">
                Ritual Order Confirmed
              </h3>
              <p className="text-sm text-[#5E5A52] max-w-xs leading-relaxed">
                Your cold-pressed batch is being prepared in UV-protective glass. A confirmation
                note has been queued for your inbox.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-[#1D1C19] text-[#FBF9F5] px-7 py-3 text-xs tracking-[0.15em] uppercase cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
              <p className="font-editorial text-2xl text-[#1D1C19]">Your bag is quietly empty</p>
              <p className="text-xs text-[#5E5A52] max-w-xs leading-relaxed">
                Explore our core formulations or take the Skin Finder to assemble your daily
                barrier ritual.
              </p>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 pb-5 border-b border-[#E5DFD3] last:border-b-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-2xl object-cover bg-[#F3EFE8] border border-[#E5DFD3] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-editorial text-xl text-[#1D1C19] leading-tight">
                          {item.name}
                        </h3>
                        <p className="text-[11px] text-[#5E5A52] mt-0.5">{item.volume}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#5E5A52] hover:text-[#1D1C19] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center rounded-full border border-[#E5DFD3] bg-[#F3EFE8]/60">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#1D1C19] hover:text-[#4F5D47] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#1D1C19] hover:text-[#4F5D47] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium text-[#1D1C19]">
                        ${item.price * item.qty}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {!checkedOut && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E5DFD3] bg-[#F3EFE8]/50 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5E5A52]">Subtotal</span>
              <span className="text-lg font-semibold text-[#1D1C19]">${subtotal}</span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-full bg-[#1D1C19] hover:bg-[#4F5D47] text-[#FBF9F5] py-3.5 text-xs tracking-[0.16em] uppercase font-medium transition-colors cursor-pointer"
            >
              Complete Ritual Order
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
