import { ArrowRight, Check } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-10 pb-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D8DFD3] bg-[#F3EFE8] px-3.5 py-1.5 text-[11px] tracking-[0.18em] uppercase text-[#4F5D47] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4F5D47]" />
              Botanical Barrier Science
            </div>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.03] tracking-[-0.015em] text-[#1D1C19]">
              Restore your skin&rsquo;s{' '}
              <span className="italic font-normal text-[#4F5D47]">quiet strength.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5E5A52] leading-relaxed max-w-xl">
              Cold-pressed botanical hydrosols paired with bio-identical 3:1:1 ceramides and 2%
              ectoin. Thoughtfully formulated without essential oils, synthetic fragrance, or harsh
              actives—designed to leave sensitive barriers calm, resilient, and luminous.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#formulations"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1D1C19] text-[#FBF9F5] hover:bg-[#4F5D47] px-7 py-3.5 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
              >
                Explore Formulations
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#finder"
                className="inline-flex items-center gap-2 rounded-full border border-[#1D1C19]/25 hover:border-[#1D1C19] bg-transparent px-7 py-3.5 text-xs tracking-[0.16em] uppercase font-medium text-[#1D1C19] transition-colors"
              >
                Take the Skin Finder
              </a>
            </div>

            {/* Trust Micro-credentials */}
            <div className="pt-4 border-t border-[#E5DFD3] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#5E5A52]">
              {['Dermatologist Tested', '100% Fragrance-Free', 'Refillable UV Glass'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#D8DFD3] text-[#4F5D47] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Hero Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2rem] overflow-hidden bg-[#F3EFE8] border border-[#E5DFD3] aspect-[4/5] max-h-[620px] w-full shadow-[0_24px_60px_-20px_rgba(29,28,25,0.14)]">
              <img
                src="/images/hero-ritual.jpg"
                alt="UINSHME amber dropper serum bottle and ceramic barrier cream on natural travertine stone"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle warm vignette for floating badge legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1C19]/25 via-transparent to-transparent pointer-events-none" />

              {/* Floating Clinical Stat Card */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-xs rounded-2xl bg-[#FBF9F5]/92 backdrop-blur-md border border-[#E5DFD3] p-4 shadow-lg">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#4F5D47] font-semibold">
                  14-Day Clinical Panel
                </p>
                <p className="font-editorial text-2xl text-[#1D1C19] mt-0.5 leading-snug">
                  94% saw calmer, less reactive skin
                </p>
                <p className="text-[11px] text-[#5E5A52] mt-1">
                  Independent study · 62 sensitive-skin participants
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Press & Philosophy Strip */}
      <div className="border-t border-[#E5DFD3] bg-[#F3EFE8]/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-6">
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#5E5A52]">
            As featured in
          </span>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-2 font-editorial text-xl sm:text-2xl tracking-[0.14em] text-[#1D1C19]/75">
            <span>VOGUE</span>
            <span>ALLURE</span>
            <span>HARPER&rsquo;S BAZAAR</span>
            <span>ELLE</span>
            <span>MONOCLE</span>
          </div>
        </div>
      </div>
    </section>
  )
}
