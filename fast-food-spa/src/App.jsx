import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Cart from './components/Cart'
import Footer from './components/Footer'

function App() {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(cartItem => cartItem.id === item.id)
      if (existing) {
        return prev.map(cartItem => 
          cartItem.id === item.id 
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== id))
      return
    }
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ))
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <Header 
        cartCount={cart.length} 
        onCartToggle={() => setShowCart(!showCart)}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Hero />
        <Menu onAddToCart={addToCart} />
      </main>

      <Cart 
        isOpen={showCart}
        cart={cart}
        total={total}
        onClose={() => setShowCart(false)}
        onUpdateQuantity={updateQuantity}
      />

      <Footer />
    </div>
  )
}

export default App
