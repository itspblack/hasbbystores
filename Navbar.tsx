
import React from 'react';
import { ShoppingCart, User, Search, Menu, X, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onCartToggle: () => void;
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onCartToggle, onMenuToggle, isMenuOpen }) => {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.hash = '#'}>
            <div className="bg-emerald-600 p-2 rounded-lg text-white">
              <Store size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-emerald-800">
              HASBY<span className="text-amber-500 font-extrabold">STORES</span>
            </span>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for Jollof rice, yam, proteins..."
                className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#/shop" className="text-gray-600 hover:text-emerald-700 font-medium">Shop</a>
            {user?.isAdmin && (
              <a href="#/admin" className="text-amber-600 hover:text-amber-700 font-bold">Admin</a>
            )}
            
            <div className="flex items-center gap-4">
              <button 
                onClick={onCartToggle}
                className="relative p-2 text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-full transition-colors"
              >
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              {user ? (
                <div className="flex items-center gap-2">
                   <button 
                    onClick={() => window.location.hash = '#/dashboard'}
                    className="p-2 text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-full transition-colors"
                  >
                    <User size={24} />
                  </button>
                  <button 
                    onClick={logout}
                    className="text-sm font-medium text-red-600 hover:text-red-700"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <a 
                  href="#/login" 
                  className="bg-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                >
                  Login
                </a>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button onClick={onCartToggle} className="relative p-2 text-gray-600">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={onMenuToggle} className="p-2 text-gray-600">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search groceries..."
              className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <a href="#/shop" className="flex items-center justify-center p-4 bg-emerald-50 text-emerald-700 rounded-xl font-bold">Shop Now</a>
            <a href="#/dashboard" className="flex items-center justify-center p-4 bg-amber-50 text-amber-700 rounded-xl font-bold">Account</a>
          </div>
          {!user && (
            <a href="#/login" className="block text-center py-3 bg-emerald-600 text-white rounded-lg font-bold">Sign In</a>
          )}
          {user && (
             <button onClick={logout} className="w-full py-3 border border-red-200 text-red-600 rounded-lg font-bold">Logout</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
