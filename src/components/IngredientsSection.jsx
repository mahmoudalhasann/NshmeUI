import { useState } from 'react'
import { Check, Leaf } from 'lucide-react'
import { INGREDIENTS } from '../data/skincareData'

export default function IngredientsSection() {
  const [selectedId, setSelectedId] = useState(INGREDIENTS[0].id)
  const selected = INGREDIENTS.find((item) => item.id === selectedId) || INGREDIENTS[0]

  return (
    <section id="ingredients" className="py-20 lg:py-28 border-b border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Macro Texture Editorial Photo */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] overflow-hidden border border-[#E5DFD3] bg-[#F3EFE8] aspect-[4/3] shadow-[0_24px_60px_-24px_rgba(29,28,25,0.16)]">
              <img
                src="/images/texture-editorial.jpg"
                alt="Velvety ceramide barrier cream ribbon beside translucent hyaluronic serum droplets"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-5 left-5 rounded-full bg-[#FBF9F5]/90 backdrop-blur-md border border-[#E5DFD3] px-4 py-1.5 flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#1D1C19]">
                <Leaf className="w-3.5 h-3.5 text-[#4F5D47]" />
                Zero Essential Oils · Zero Silicones
              </div>
            </div>
          </div>

          {/* Interactive Active Glossary */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#4F5D47] font-medium mb-2">
                Ingredient Transparency
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#1D1C19] leading-tight">
                Clinical concentrations,{' '}
                <span className="italic font-normal text-[#4F5D47]">botanical soul.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#5E5A52] mt-3 leading-relaxed">
                Every UINSHME bottle lists exact active percentages and batch origin. Select an
                active below to inspect how it works inside your barrier.
              </p>
            </div>

            {/* Active Selector Tabs */}
            <div className="flex flex-wrap gap-2">
              {INGREDIENTS.map((item) => {
                const active = item.id === selected.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#1D1C19] text-[#FBF9F5] border-[#1D1C19]'
                        : 'bg-[#F3EFE8] text-[#5E5A52] border-[#E5DFD3] hover:border-[#4F5D47] hover:text-[#1D1C19]'
                    }`}
                  >
                    {item.name.split('(')[0].trim()}
                  </button>
                )
              })}
            </div>

            {/* Detail Panel */}
            <div className="rounded-3xl border border-[#E5DFD3] bg-[#F3EFE8]/60 p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5DFD3] pb-3.5">
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#1D1C19]">
                  {selected.name}
                </h3>
                <span className="rounded-full bg-[#D8DFD3] px-3 py-1 text-[11px] tracking-[0.14em] uppercase font-semibold text-[#4F5D47]">
                  {selected.concentration}
                </span>
              </div>

              <p className="text-[11px] tracking-[0.16em] uppercase text-[#5E5A52]">
                Origin: <span className="text-[#1D1C19] font-medium">{selected.origin}</span>
              </p>

              <p className="text-sm sm:text-base text-[#1D1C19]/85 leading-relaxed">
                {selected.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                {selected.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-2 rounded-xl bg-[#FBF9F5] border border-[#E5DFD3] px-3 py-2 text-xs text-[#1D1C19]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#4F5D47] shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
