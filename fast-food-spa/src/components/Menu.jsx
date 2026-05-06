import { useState } from 'react'
import { Plus } from 'lucide-react'

const menuItems = [
  {
    id: 1,
    name: 'Big Cheese Burger',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    category: 'burgers'
  },
  {
    id: 2,
    name: 'Crispy Chicken',
    price: 7.49,
    image: 'https://mymorningmocha.com/wp-content/uploads/2022/04/Easy-Crispy-Chilli-Chicken-Recipe.jpeg',
    category: 'chicken'
  },
  {
    id: 3,
    name: 'Papas Deluxe',
    price: 4.99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSJloVq1R7ZNhiokaFG85kMSOnX-CBgMuH0g&s',
    category: 'sides'
  },
  {
    id: 4,
    name: 'Combo Familiar',
    price: 24.99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlzSY5xi2mhRmk7FLUyySi2F4_YwcIFjEp-w&s',
    category: 'combos'
  }
]

const Menu = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
          Nuestro Menú
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Selecciona tu categoría favorita y empieza a pedir
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {['all', 'burgers', 'chicken', 'sides', 'combos'].map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
              activeCategory === category
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
            }`}
          >
            {category === 'all' ? 'Todos' : 
             category === 'burgers' ? '🍔 Burgers' :
             category === 'chicken' ? '🍗 Pollo' :
             category === 'sides' ? '🥔 Acompañamientos' : '🍽️ Combos'}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredItems.map(item => (
          <MenuItem key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}

const MenuItem = ({ item, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden">
      <div className="relative mb-4 h-48 rounded-2xl overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-gray-800">
          ${item.price.toFixed(2)}
        </div>
      </div>
      
      <h3 className="font-bold text-xl text-gray-900 mb-2">{item.name}</h3>
      <p className="text-gray-600 text-sm mb-4">Delicioso y crujiente</p>
      
      <button
        onClick={() => onAddToCart(item)}
        className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
      >
        <Plus size={20} />
        <span>Agregar al carrito</span>
      </button>
    </div>
  )
}

export default Menu
