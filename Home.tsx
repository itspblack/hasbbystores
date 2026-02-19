
import React, { useState, useEffect } from 'react';
import { ShoppingBasket, Truck, ShieldCheck, ChevronRight, Zap } from 'lucide-react';
import { INITIAL_PRODUCTS, CATEGORIES } from '../constants';
import { useCart } from '../context/CartContext';
import { getSmartShoppingAssistant } from '../geminiService';

const Home: React.FC = () => {
  const { addToCart } = useCart();
  const [assistantMsg, setAssistantMsg] = useState<string | null>(null);

  useEffect(() => {
    const fetchGreeting = async () => {
      const msg = await getSmartShoppingAssistant("Say hello to a customer and tell them we have fresh yams and rice today.");
      setAssistantMsg(msg);
    };
    fetchGreeting();
  }, []);

  const featured = INITIAL_PRODUCTS.filter(p => p.isFeatured);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden bg-emerald-900">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/nigerianfood/1200/800" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl space-y-6 text-white">
            <div className="inline-flex items-center gap-2 bg-amber-500/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-white animate-bounce">
              <Zap size={14} /> Fresh Arrival Today
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Fresh Nigerian <span className="text-amber-400">Market</span> to Your Doorstep.
            </h1>
            <p className="text-xl text-emerald-50 leading-relaxed font-light">
              Quality garri, stone-free rice, fresh proteins, and your favorite snacks. Authentically Nigerian, delivered fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#/shop" className="bg-white text-emerald-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-amber-400 hover:text-white transition-all text-center shadow-xl shadow-black/20">
                Shop Everything
              </a>
              <a href="#/shop?category=Proteins" className="bg-emerald-700/50 backdrop-blur-md border border-emerald-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-600 transition-all text-center">
                Fresh Proteins
              </a>
            </div>
            
            {assistantMsg && (
              <div className="mt-8 p-4 bg-white/10 backdrop-blur-md border-l-4 border-amber-400 rounded-r-lg max-w-lg italic text-sm md:text-base">
                " {assistantMsg} "
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <ShoppingBasket className="text-emerald-600" />, title: 'Fresh Always', desc: 'Sourced daily from the best local farms.' },
            { icon: <Truck className="text-amber-500" />, title: 'Fast Delivery', desc: 'Same day delivery within Lagos & Abuja.' },
            { icon: <ShieldCheck className="text-emerald-600" />, title: 'Secure Pay', desc: 'Integrated with Paystack for safe transactions.' },
          ].map((feature, i) => (
            <div key={i} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-gray-50 p-4 rounded-xl shrink-0">{feature.icon}</div>
              <div>
                <h3 className="font-bold text-lg text-emerald-900">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black text-emerald-900">Popular Categories</h2>
            <p className="text-gray-500 mt-2">Everything you need in your kitchen.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <a 
              key={cat}
              href={`#/shop?category=${cat}`}
              className="group flex flex-col items-center p-6 bg-white border border-gray-100 rounded-3xl hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-50 transition-all text-center"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors mb-4">
                <ShoppingBasket size={32} />
              </div>
              <span className="font-bold text-sm text-gray-700 group-hover:text-emerald-800">{cat}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black text-emerald-900">Featured Today</h2>
            <p className="text-gray-500 mt-2">Hand-picked fresh arrivals.</p>
          </div>
          <a href="#/shop" className="text-emerald-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            See All <ChevronRight size={20} />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product) => (
            <div key={product.id} className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-emerald-100 transition-all flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-emerald-950 mb-1">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="mt-auto flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 uppercase font-bold">{product.unit}</span>
                    <span className="text-2xl font-black text-emerald-800">₦{product.price.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-emerald-600 text-white p-3 rounded-2xl hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all active:scale-90"
                  >
                    <ShoppingBasket size={24} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-amber-400 rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-300 rounded-full blur-3xl opacity-50"></div>
          <div className="relative z-10 space-y-6 text-emerald-950">
            <h2 className="text-4xl md:text-5xl font-black">Get 10% Off Your First Order!</h2>
            <p className="text-lg font-medium text-emerald-900/80 max-w-md">
              Use code <span className="bg-emerald-900 text-amber-400 px-3 py-1 rounded-lg font-mono">HASBYNEW</span> at checkout.
            </p>
            <button className="bg-emerald-900 text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl">
              Claim Now
            </button>
          </div>
          <div className="relative z-10 hidden md:block w-1/2">
             <img 
              src="https://picsum.photos/seed/promo/600/400" 
              alt="Grocery promo" 
              className="rounded-3xl shadow-2xl rotate-3"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
