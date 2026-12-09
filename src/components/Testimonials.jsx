import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/skincareData'

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-24 border-b border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#4F5D47] font-medium mb-2">
              Community Notes
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#1D1C19]">
              Measured calm,{' '}
              <span className="italic font-normal text-[#4F5D47]">in their words.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
            <div className="flex items-center gap-0.5 text-[#4F5D47]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span>4.9 / 5 average across 1,400+ rituals</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="rounded-3xl border border-[#E5DFD3] bg-[#F3EFE8]/45 p-7 flex flex-col justify-between gap-6"
            >
              <p className="font-editorial text-2xl text-[#1D1C19] leading-snug">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="border-t border-[#E5DFD3] pt-4 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-[#1D1C19]">{item.author}</p>
                  <p className="text-[#5E5A52]">{item.profile}</p>
                </div>
                <span className="rounded-full bg-[#D8DFD3]/70 px-3 py-1 text-[10px] tracking-[0.14em] uppercase text-[#4F5D47] font-medium">
                  {item.timeframe}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
