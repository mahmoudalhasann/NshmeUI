import { ShoppingBag, Sparkles, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ bagCount, onOpenBag }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { label: 'Formulations', href: '#formulations' },
    { label: 'Daily Ritual', href: '#ritual' },
    { label: 'Ingredients', href: '#ingredients' },
    { label: 'Skin Finder', href: '#finder' },
  ]

  return (
    <header className="sticky top-0 z-40">
      {/* Subtle announcement strip */}
      <div className="bg-[#1D1C19] text-[#FBF9F5] text-[11px] tracking-[0.18em] uppercase py-2 px-4 text-center">
        Complimentary carbon-neutral shipping &amp; glass travel dropper on orders over $95
      </div>

      {/* Main glassmorphic nav bar */}
      <nav className="border-b border-[#E5DFD3] bg-[#FBF9F5]/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Desktop Left Links */}
          <div className="hidden md:flex items-center gap-7 text-xs tracking-[0.14em] uppercase text-[#5E5A52]">
            {navLinks.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#1D1C19] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#4F5D47] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 -ml-2 text-[#1D1C19] hover:text-[#4F5D47] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Centered Brand Wordmark */}
          <a
            href="#"
            className="font-editorial text-2xl sm:text-3xl tracking-[0.22em] font-medium text-[#1D1C19] select-none"
          >
            UINSHME
          </a>

          {/* Right Controls */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="#finder"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#4F5D47] hover:text-[#1D1C19] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Skin Finder
            </a>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 rounded-full border border-[#1D1C19]/20 bg-[#F3EFE8]/70 hover:bg-[#1D1C19] hover:text-[#FBF9F5] px-4 py-1.5 text-xs tracking-[0.14em] uppercase transition-all cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Bag</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#4F5D47] text-[#FBF9F5] text-[10px] font-medium">
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#E5DFD3] bg-[#FBF9F5] px-6 py-5 flex flex-col gap-4 text-xs tracking-[0.15em] uppercase text-[#1D1C19]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 border-b border-[#E5DFD3]/60"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
