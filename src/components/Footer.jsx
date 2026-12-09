import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-[#1D1C19] text-[#FBF9F5] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FBF9F5]/12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-editorial text-3xl tracking-[0.22em]">UINSHME</p>
            <p className="text-sm text-[#FBF9F5]/70 max-w-md leading-relaxed">
              Receive seasonal barrier notes, lab batch releases, and a 10% welcome invitation for
              your first ritual.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#4F5D47] px-5 py-3 text-xs tracking-[0.14em] uppercase text-[#FBF9F5]">
                <Check className="w-4 h-4" />
                Welcome to the UINSHME journal
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex max-w-md gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 rounded-full border border-[#FBF9F5]/20 bg-[#FBF9F5]/5 px-5 py-3 text-sm text-[#FBF9F5] placeholder:text-[#FBF9F5]/45 focus:outline-none focus:border-[#D8DFD3]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex items-center justify-center rounded-full bg-[#D8DFD3] hover:bg-[#FBF9F5] text-[#1D1C19] px-5 py-3 text-xs tracking-[0.14em] uppercase font-semibold transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div className="space-y-3">
              <p className="tracking-[0.18em] uppercase text-[#D8DFD3] font-medium">Shop</p>
              <ul className="space-y-2.5 text-[#FBF9F5]/70">
                <li>
                  <a href="#formulations" className="hover:text-[#FBF9F5] transition-colors">
                    All Formulations
                  </a>
                </li>
                <li>
                  <a href="#ritual" className="hover:text-[#FBF9F5] transition-colors">
                    AM / PM Ritual Sets
                  </a>
                </li>
                <li>
                  <a href="#finder" className="hover:text-[#FBF9F5] transition-colors">
                    Skin Finder
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="tracking-[0.18em] uppercase text-[#D8DFD3] font-medium">Philosophy</p>
              <ul className="space-y-2.5 text-[#FBF9F5]/70">
                <li>
                  <a href="#ingredients" className="hover:text-[#FBF9F5] transition-colors">
                    Ingredient Glossary
                  </a>
                </li>
                <li>
                  <span className="text-[#FBF9F5]/55">Refillable Glass Program</span>
                </li>
                <li>
                  <span className="text-[#FBF9F5]/55">Clinical Testing</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="tracking-[0.18em] uppercase text-[#D8DFD3] font-medium">Client Care</p>
              <ul className="space-y-2.5 text-[#FBF9F5]/70">
                <li>
                  <span className="text-[#FBF9F5]/55">concierge@uinshme.skin</span>
                </li>
                <li>
                  <span className="text-[#FBF9F5]/55">Shipping &amp; Returns</span>
                </li>
                <li>
                  <span className="text-[#FBF9F5]/55">Dermatologist Consults</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.14em] uppercase text-[#FBF9F5]/50">
          <p>&copy; {new Date().getFullYear()} UINSHME Botanical Skincare. All rights reserved.</p>
          <p>Cruelty-Free · Vegan · Formulated for Reactive Skin</p>
        </div>
      </div>
    </footer>
  )
}
