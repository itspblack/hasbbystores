
import React from 'react';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-emerald-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight">
                HASBY<span className="text-amber-400">STORES</span>
              </span>
            </div>
            <p className="text-emerald-100 text-sm leading-relaxed">
              Your trusted partner for fresh Nigerian groceries and quality foodstuffs delivered right to your doorstep. We pride ourselves on freshness and speed.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-emerald-800 rounded-lg hover:bg-emerald-700 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-emerald-800 rounded-lg hover:bg-emerald-700 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-emerald-800 rounded-lg hover:bg-emerald-700 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-amber-400">Quick Links</h3>
            <ul className="space-y-3 text-emerald-100">
              <li><a href="#/shop" className="hover:text-amber-400 transition-colors">Our Products</a></li>
              <li><a href="#/categories" className="hover:text-amber-400 transition-colors">Categories</a></li>
              <li><a href="#/dashboard" className="hover:text-amber-400 transition-colors">Track Order</a></li>
              <li><a href="#/contact" className="hover:text-amber-400 transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-amber-400">Contact Us</h3>
            <ul className="space-y-4 text-emerald-100">
              <li className="flex gap-3">
                <MapPin className="text-amber-400 shrink-0" size={20} />
                <span className="text-sm">123 Market Road, Lekki Phase 1, Lagos, Nigeria.</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-amber-400 shrink-0" size={20} />
                <span className="text-sm">+234 812 345 6789</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-amber-400 shrink-0" size={20} />
                <span className="text-sm">support@hasbystores.ng</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-amber-400">Newsletter</h3>
            <p className="text-emerald-100 text-sm">Get updates on new stock and weekly promos.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-emerald-800 border-none rounded-l-lg py-2.5 px-4 w-full focus:ring-1 focus:ring-amber-400 outline-none text-white placeholder:text-emerald-300"
              />
              <button className="bg-amber-500 hover:bg-amber-400 transition-colors px-4 rounded-r-lg">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-emerald-800 text-center">
          <p className="text-emerald-400 text-xs">
            © {new Date().getFullYear()} HASBYSTORES. All rights reserved. Designed for Nigeria with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
