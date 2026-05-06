import { X, Trash2, Minus, Plus } from 'lucide-react'

const Cart = ({ isOpen, cart, total, onClose, onUpdateQuantity }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end md:items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-gray-900">Tu Carrito</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-3xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">🛒</span>
              </div>
              <p className="text-xl font-semibold text-gray-700 mb-2">Carrito vacío</p>
              <p className="text-gray-500">Agrega productos para continuar</p>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <CartItem 
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                />
              ))}
              
              {/* Total */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex justify-between items-center text-2xl font-black">
                  <span>Total:</span>
                  <span className="text-orange-500">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                  Confirmar Pedido
                </button>
                <button className="w-full border-2 border-gray-200 text-gray-700 py-4 px-6 rounded-2xl font-semibold hover:bg-gray-50 transition-all duration-200">
                  Continuar Comprando
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

const CartItem = ({ item, onUpdateQuantity }) => {
  return (
    <div className="flex items-center space-x-4 p-4 border border-gray-100 rounded-2xl mb-4 hover:shadow-md transition-all">
      <img 
        src={item.image} 
        alt={item.name}
        className="w-20 h-20 object-cover rounded-xl"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-lg text-gray-900 truncate">{item.name}</h3>
        <p className="text-sm text-gray-600">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center space-x-3">
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="p-1 hover:bg-white rounded hover:shadow-sm transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="px-3 font-semibold min-w-[2rem] text-center">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="p-1 hover:bg-white rounded hover:shadow-sm transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
        <div className="text-lg font-bold text-gray-900">
          ${(item.price * item.quantity).toFixed(2)}
        </div>
      </div>
    </div>
  )
}

export default Cart
