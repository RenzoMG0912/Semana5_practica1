const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center">
              <span className="text-2xl font-bold">🍔</span>
            </div>
            <div>
              <h3 className="text-2xl font-black">FastBite</h3>
            </div>
          </div>
          <p className="text-gray-400 leading-relaxed">
            La mejor comida rápida, siempre fresca y lista en minutos.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Menú</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Hamburguesas</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pollo</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Combos</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Contacto</h4>
          <ul className="space-y-2 text-gray-400">
            <li>📱 WhatsApp: +1 234 567 890</li>
            <li>📍 Av. Siempre 123</li>
            <li>🕒 24/7</li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Síguenos</h4>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-orange-500 transition-colors">📘</a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-orange-500 transition-colors">📷</a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-orange-500 transition-colors">🐦</a>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
        <p>&copy; 2024 FastBite. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
