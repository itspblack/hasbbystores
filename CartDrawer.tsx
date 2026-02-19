
import React from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-emerald-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-emerald-700" size={24} />
            <h2 className="text-xl font-bold text-emerald-900">Your Basket</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-emerald-100 rounded-full text-emerald-800">
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="bg-gray-50 p-8 rounded-full">
                <ShoppingBag size={64} className="text-gray-300" />
              </div>
              <p className="text-gray-500 font-medium">Your basket is empty!</p>
              <button 
                onClick={onClose}
                className="text-emerald-600 font-bold hover:underline"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-20 object-cover rounded-xl border border-gray-100"
                />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-bold text-gray-800 line-clamp-1">{item.name}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-sm text-gray-500">{item.unit}</p>
                  <div className="flex justify-between items-center mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 px-2 hover:bg-gray-50 text-gray-600"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 px-2 hover:bg-gray-50 text-gray-600"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-bold text-emerald-700">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-gray-50 border-t border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-600 font-medium">Total Amount</span>
              <span className="text-2xl font-black text-emerald-900">
                ₦{getCartTotal().toLocaleString()}
              </span>
            </div>
            <button 
              onClick={() => {
                onClose();
                window.location.hash = '#/checkout';
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-emerald-100 transition-all active:scale-95"
            >
              Secure Checkout
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">
              Standard delivery fees applied at checkout
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
