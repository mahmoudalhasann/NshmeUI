import { useState } from 'react'
import { Sparkles, RotateCcw, Plus } from 'lucide-react'
import { PRODUCTS } from '../data/skincareData'

const QUESTIONS = [
  {
    key: 'skinType',
    prompt: 'How does your skin feel by midday?',
    options: [
      { value: 'Dry', label: 'Tight or flaky around cheeks' },
      { value: 'Sensitive', label: 'Flushed, reactive, or easily stung' },
      { value: 'Combination', label: 'Dewy T-zone, dry perimeter' },
      { value: 'Oily', label: 'Balanced to shiny throughout' },
    ],
  },
  {
    key: 'goal',
    prompt: 'What is your primary 30-day goal?',
    options: [
      { value: 'barrier', label: 'Calm redness & repair damaged barrier' },
      { value: 'glow', label: 'Deep hydration & glass-skin bounce' },
      { value: 'protect', label: 'Sheer daily UV defense without breakouts' },
    ],
  },
]

export default function SkinFinder({ onAddBundle }) {
  const [answers, setAnswers] = useState({ skinType: null, goal: null })

  const isComplete = answers.skinType && answers.goal

  const recommended = (() => {
    if (!isComplete) return []
    const cleanser = PRODUCTS[0]
    const serum = PRODUCTS[1]
    const third = answers.goal === 'protect' ? PRODUCTS[3] : PRODUCTS[2]
    return [cleanser, serum, third]
  })()

  const reset = () => setAnswers({ skinType: null, goal: null })

  return (
    <section id="finder" className="py-20 lg:py-28 bg-[#1D1C19] text-[#FBF9F5]">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FBF9F5]/20 bg-[#FBF9F5]/5 px-4 py-1.5 text-[11px] tracking-[0.18em] uppercase text-[#D8DFD3] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Personalized Diagnostic
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl leading-tight">
            Find your quiet{' '}
            <span className="italic font-normal text-[#D8DFD3]">three-step ritual.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FBF9F5]/70 mt-3">
            Select your skin behavior and 30-day focus to generate a balanced routine tailored to
            your barrier.
          </p>
        </div>

        <div className="rounded-3xl border border-[#FBF9F5]/15 bg-[#272521] p-6 sm:p-10 space-y-8">
          {QUESTIONS.map((q, idx) => (
            <div key={q.key} className="space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#D8DFD3]">
                0{idx + 1} · {q.prompt}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt) => {
                  const selected = answers[q.key] === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.key]: opt.value }))}
                      className={`text-left rounded-2xl border px-5 py-4 text-sm transition-all cursor-pointer ${
                        selected
                          ? 'border-[#D8DFD3] bg-[#4F5D47] text-[#FBF9F5]'
                          : 'border-[#FBF9F5]/12 bg-[#1D1C19]/60 text-[#FBF9F5]/80 hover:border-[#FBF9F5]/35'
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}

          {/* Result Reveal */}
          {isComplete && (
            <div className="pt-6 border-t border-[#FBF9F5]/15 space-y-6 animate-fade-in-up">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#D8DFD3]">
                    Curated for {answers.skinType} Skin
                  </p>
                  <h3 className="font-editorial text-3xl text-[#FBF9F5] mt-0.5">
                    Your Recommended UINSHME Trio
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#FBF9F5]/65 hover:text-[#FBF9F5] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recommended.map((prod, index) => (
                  <div
                    key={prod.id}
                    className="rounded-2xl border border-[#FBF9F5]/12 bg-[#1D1C19] p-4 flex items-center gap-4"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-16 h-16 rounded-xl object-cover bg-[#F3EFE8] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] tracking-[0.16em] uppercase text-[#D8DFD3]">
                        Step 0{index + 1} · {prod.category}
                      </p>
                      <p className="font-editorial text-lg text-[#FBF9F5] truncate">{prod.name}</p>
                      <p className="text-xs text-[#FBF9F5]/65">${prod.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onAddBundle(recommended)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D8DFD3] hover:bg-[#FBF9F5] text-[#1D1C19] px-7 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Personalized Trio to Bag
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
