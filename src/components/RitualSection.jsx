import { useState } from 'react'
import { Sun, Moon, Clock, ArrowRight } from 'lucide-react'
import { RITUALS, PRODUCTS } from '../data/skincareData'

export default function RitualSection({ onAddBundle }) {
  const [mode, setMode] = useState('AM')
  const current = RITUALS[mode]

  const handleAddSet = () => {
    const bundleItems = current.productIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean)
    onAddBundle(bundleItems)
  }

  return (
    <section id="ritual" className="py-20 lg:py-28 bg-[#F3EFE8]/70 border-b border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header & AM/PM Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-xl">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#4F5D47] font-medium mb-2">
              Three-Minute Cadence
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#1D1C19] leading-tight">
              A measured ritual for{' '}
              <span className="italic font-normal text-[#4F5D47]">morning &amp; night.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5E5A52] mt-3 leading-relaxed">
              {current.tagline}
            </p>
          </div>

          {/* Pill Toggle */}
          <div className="inline-flex p-1.5 rounded-full bg-[#E5DFD3]/70 border border-[#D7CFC0] self-start">
            <button
              type="button"
              onClick={() => setMode('AM')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-medium transition-all cursor-pointer ${
                mode === 'AM'
                  ? 'bg-[#1D1C19] text-[#FBF9F5] shadow-sm'
                  : 'text-[#5E5A52] hover:text-[#1D1C19]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Morning AM
            </button>
            <button
              type="button"
              onClick={() => setMode('PM')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-medium transition-all cursor-pointer ${
                mode === 'PM'
                  ? 'bg-[#1D1C19] text-[#FBF9F5] shadow-sm'
                  : 'text-[#5E5A52] hover:text-[#1D1C19]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Evening PM
            </button>
          </div>
        </div>

        {/* 3-Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {current.steps.map((item) => (
            <div
              key={`${mode}-${item.step}`}
              className="rounded-3xl border border-[#E5DFD3] bg-[#FBF9F5] p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-4 mb-5">
                  <span className="font-editorial text-3xl text-[#4F5D47]">{item.step}</span>
                  <div className="flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#5E5A52]">
                    <Clock className="w-3.5 h-3.5 text-[#4F5D47]" />
                    <span>{item.duration}</span>
                  </div>
                </div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#4F5D47] font-medium mb-1">
                  {item.phase}
                </p>
                <h3 className="font-editorial text-2xl text-[#1D1C19] mb-3">{item.title}</h3>
                <p className="text-sm text-[#5E5A52] leading-relaxed">{item.instruction}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bundle Callout Strip */}
        <div className="mt-10 rounded-3xl border border-[#D8DFD3] bg-[#FBF9F5] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#4F5D47] font-semibold">
              {current.label} Set · Save 15%
            </p>
            <p className="font-editorial text-2xl sm:text-3xl text-[#1D1C19] mt-1">
              Complete 3-Piece {mode} Barrier Trio{' '}
              <span className="text-lg font-sans text-[#5E5A52] line-through ml-2">
                ${current.originalPrice}
              </span>{' '}
              <span className="text-xl font-sans font-semibold text-[#4F5D47] ml-1">
                ${current.bundlePrice}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddSet}
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4F5D47] hover:bg-[#1D1C19] text-[#FBF9F5] px-7 py-3.5 text-xs tracking-[0.15em] uppercase font-medium transition-colors shrink-0 cursor-pointer"
          >
            Add {mode} Trio to Bag
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
