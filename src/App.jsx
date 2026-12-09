import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductSection from './components/ProductSection'
import RitualSection from './components/RitualSection'
import IngredientsSection from './components/IngredientsSection'
import SkinFinder from './components/SkinFinder'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import BagDrawer from './components/BagDrawer'
import ProductModal from './components/ProductModal'

export default function App() {
  const [bagItems, setBagItems] = useState([])
  const [isBagOpen, setIsBagOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  const handleAddToBag = (product) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const handleAddBundle = (products) => {
    setBagItems((prev) => {
      const next = [...prev]
      for (const product of products) {
        const idx = next.findIndex((item) => item.id === product.id)
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 }
        } else {
          next.push({ ...product, qty: 1 })
        }
      }
      return next
    })
    setIsBagOpen(true)
  }

  const handleUpdateQty = (id, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const handleRemoveItem = (id) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearBag = () => setBagItems([])

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1D1C19]">
      <Navbar bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main className="flex-1">
        <Hero />
        <ProductSection
          onAddToBag={handleAddToBag}
          onQuickView={(product) => setQuickViewProduct(product)}
        />
        <RitualSection onAddBundle={handleAddBundle} />
        <IngredientsSection />
        <SkinFinder onAddBundle={handleAddBundle} />
        <Testimonials />
      </main>

      <Footer />

      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={handleAddToBag}
      />
    </div>
  )
}
