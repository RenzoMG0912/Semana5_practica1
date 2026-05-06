import { ShoppingCart, Menu } from 'lucide-react'

const Header = ({ cartCount, onCartToggle }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-lg border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center">
            <span className="text-2xl font-bold text-white">🍔</span>
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900">FastBite</h1>
            <p className="text-sm text-orange-600 font-medium">Comida rápida 24/7</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={onCartToggle}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Ver Carrito
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
