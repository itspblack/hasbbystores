
import React, { useState, useMemo } from 'react';
import { Filter, Search, ChevronDown, SlidersHorizontal, ShoppingBasket } from 'lucide-react';
import { INITIAL_PRODUCTS, CATEGORIES } from '../constants';
import { Category } from '../types';
import { useCart } from '../context/CartContext';

const Shop: React.FC = () => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'low' | 'high' | 'newest'>('newest');

  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter(p => {
      const matchesCategory = activeCategory ? p.category === activeCategory : true;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortOrder === 'low') return a.price - b.price;
      if (sortOrder === 'high') return b.price - a.price;
      return 0;
    });
  }, [activeCategory, searchQuery, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black text-emerald-900">Grocery Store</h1>
          <p className="text-gray-500 mt-1">Showing {filteredProducts.length} results</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-600 font-medium hover:bg-gray-50">
              <SlidersHorizontal size={18} />
              Sort
              <ChevronDown size={16} />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl p-2 hidden group-hover:block z-10">
               <button onClick={() => setSortOrder('newest')} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${sortOrder === 'newest' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'hover:bg-gray-50'}`}>Newest</button>
               <button onClick={() => setSortOrder('low')} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${sortOrder === 'low' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'hover:bg-gray-50'}`}>Price: Low to High</button>
               <button onClick={() => setSortOrder('high')} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${sortOrder === 'high' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'hover:bg-gray-50'}`}>Price: High to Low</button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 space-y-8 sticky top-28 h-fit">
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-emerald-950 mb-6 flex items-center gap-2">
              <Filter size={18} /> Categories
            </h3>
            <div className="space-y-2">
              <button 
                onClick={() => setActiveCategory(null)}
                className={`w-full text-left px-4 py-2.5 rounded-xl transition-all font-medium text-sm ${!activeCategory ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'text-gray-600 hover:bg-emerald-50'}`}
              >
                All Products
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl transition-all font-medium text-sm ${activeCategory === cat ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'text-gray-600 hover:bg-emerald-50'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-emerald-900 rounded-3xl p-6 text-white overflow-hidden relative">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-800 rounded-full opacity-50"></div>
            <h4 className="text-xl font-bold mb-2">Bulk Orders</h4>
            <p className="text-sm text-emerald-200 mb-6">Need foodstuffs for an event? We offer wholesale prices for bulk buyers.</p>
            <button className="w-full bg-amber-500 hover:bg-amber-400 py-3 rounded-xl font-bold text-emerald-950 shadow-lg transition-transform active:scale-95">Contact Sales</button>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
              <div className="bg-emerald-50 p-10 rounded-full">
                <Search size={64} className="text-emerald-200" />
              </div>
              <p className="text-gray-500 font-medium">No products found matching your search.</p>
              <button onClick={() => {setActiveCategory(null); setSearchQuery('');}} className="text-emerald-600 font-bold underline">Clear All Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="group bg-white rounded-3xl border border-gray-100 p-4 hover:shadow-2xl transition-all flex flex-col h-full">
                  <div className="relative h-48 overflow-hidden rounded-2xl mb-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.stock < 10 && (
                      <span className="absolute bottom-2 left-2 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-md">
                        LOW STOCK
                      </span>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col px-1">
                    <span className="text-emerald-600 text-[10px] font-black uppercase tracking-widest">{product.category}</span>
                    <h3 className="text-lg font-bold text-emerald-950 mb-1 line-clamp-1">{product.name}</h3>
                    <p className="text-gray-400 text-xs mb-4 line-clamp-2">{product.description}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 uppercase font-bold">{product.unit}</span>
                        <span className="text-xl font-black text-emerald-800">₦{product.price.toLocaleString()}</span>
                      </div>
                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 font-bold text-sm shadow-md transition-all active:scale-90"
                      >
                        <ShoppingBasket size={18} /> Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
