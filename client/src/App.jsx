import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Koleksi from './components/Koleksi.jsx'
import TentangKami from './components/TentangKami.jsx'
import CartSidebar from './components/CartSidebar.jsx'
import Footer from './components/Footer.jsx'
import Chatbot from './components/Chatbot.jsx'

export default function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  function addToCart(name, price) {
    setCart(prev => {
      const existing = prev.find(item => item.name === name)
      if (existing) {
        return prev.map(item =>
          item.name === name ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { name, price, quantity: 1 }]
    })
    setCartOpen(true)
  }

  function removeFromCart(name) {
    setCart(prev => prev.filter(item => item.name !== name))
  }

  function changeQuantity(name, change) {
    setCart(prev => {
      const updated = prev.map(item =>
        item.name === name ? { ...item, quantity: item.quantity + change } : item
      )
      return updated.filter(item => item.quantity > 0)
    })
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="bg-florist-cream font-sans text-florist-dark antialiased">
      <Navbar totalItems={totalItems} onCartToggle={() => setCartOpen(o => !o)} />
      <Hero />
      <Koleksi onAddToCart={addToCart} />
      <TentangKami />
      <Footer />
      <CartSidebar
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onChangeQty={changeQuantity}
      />
      <Chatbot cartOpen={cartOpen} />
    </div>
  )
}
