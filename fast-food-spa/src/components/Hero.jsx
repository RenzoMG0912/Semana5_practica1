const Hero = () => {
  return (
    <section className="text-center py-24 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl mb-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
          Comida Rápida
          <span className="block text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-500 text-transparent">
            Deliciosa y Rápida
          </span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
          Hamburguesas jugosas, papas crujientes y bebidas heladas. 
          Listo en menos de 10 minutos.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
            Pedir Ahora
          </button>
          <div className="flex items-center space-x-6 text-gray-600 font-medium">
            <div className="flex items-center space-x-1">
              <span className="text-2xl">⚡</span>
              <span>Entrega 30min</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-2xl">⭐</span>
              <span>4.9 rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
