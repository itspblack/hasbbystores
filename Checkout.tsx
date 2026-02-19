
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShieldCheck, Truck, CreditCard, Landmark, Phone } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Lagos'
  });

  const subtotal = getCartTotal();
  const deliveryFee = 2500;
  const total = subtotal + deliveryFee;

  if (cartItems.length === 0 && step !== 'success') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty!</h2>
        <a href="#/shop" className="text-emerald-600 font-bold mt-4 inline-block">Go to Shop</a>
      </div>
    );
  }

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePayment = () => {
    // Simulate Paystack processing
    setStep('success');
    clearCart();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -z-10 -translate-y-1/2"></div>
        {[
          { id: 'details', label: 'Details', icon: <Truck size={20} /> },
          { id: 'payment', label: 'Payment', icon: <CreditCard size={20} /> },
          { id: 'success', label: 'Success', icon: <ShieldCheck size={20} /> }
        ].map((s, i) => (
          <div key={s.id} className="flex flex-col items-center gap-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              step === s.id ? 'bg-emerald-600 text-white scale-110 shadow-lg shadow-emerald-200' : 
              i < (['details', 'payment', 'success'].indexOf(step)) ? 'bg-amber-400 text-white' : 'bg-white border-2 border-gray-100 text-gray-300'
            }`}>
              {s.icon}
            </div>
            <span className={`text-xs font-bold uppercase tracking-wider ${step === s.id ? 'text-emerald-900' : 'text-gray-400'}`}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {step === 'details' && (
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <h2 className="text-2xl font-black text-emerald-950 mb-6">Delivery Details</h2>
              <form onSubmit={handleDetailsSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-tight">Full Name</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-tight">Phone Number</label>
                  <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} type="tel" className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="08123456789" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-tight">Email Address</label>
                  <input required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} type="email" className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="john@example.com" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-tight">Shipping Address</label>
                  <textarea required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500 h-24" placeholder="Enter house number, street name and landmarks..."></textarea>
                </div>
                <button className="md:col-span-2 bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-50">Continue to Payment</button>
              </form>
            </div>
          )}

          {step === 'payment' && (
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <h2 className="text-2xl font-black text-emerald-950 mb-2">Secure Payment</h2>
              <p className="text-gray-500 mb-8">Select your preferred payment method via Paystack.</p>
              
              <div className="space-y-4">
                {[
                  { id: 'card', name: 'Credit / Debit Card', icon: <CreditCard className="text-emerald-600" /> },
                  { id: 'bank', name: 'Bank Transfer', icon: <Landmark className="text-amber-500" /> },
                  { id: 'ussd', name: 'USSD Code', icon: <Phone className="text-blue-500" /> }
                ].map((p) => (
                  <button key={p.id} onClick={handlePayment} className="w-full flex items-center justify-between p-6 rounded-2xl border-2 border-gray-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm">{p.icon}</div>
                      <span className="font-bold text-gray-700">{p.name}</span>
                    </div>
                    <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-emerald-500 group-hover:bg-emerald-500"></div>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-gray-400 text-sm">
                <ShieldCheck size={16} />
                Payments secured by Paystack
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="bg-white rounded-3xl border border-gray-100 p-12 shadow-sm text-center space-y-6">
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <ShieldCheck size={48} />
              </div>
              <h2 className="text-4xl font-black text-emerald-950">Order Placed!</h2>
              <p className="text-gray-500 max-w-sm mx-auto">
                Thank you, {formData.name}. We've received your order and we're currently processing it for delivery.
              </p>
              <div className="bg-gray-50 rounded-2xl p-6 text-sm">
                <p className="text-gray-400 uppercase font-bold text-xs mb-2">Delivery To:</p>
                <p className="font-bold text-gray-800">{formData.address}</p>
                <p className="text-gray-600 mt-1">{formData.phone}</p>
              </div>
              <div className="flex gap-4">
                 <button onClick={() => window.location.hash = '#/'} className="flex-1 bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700">Go Home</button>
                 <button onClick={() => window.location.hash = '#/dashboard'} className="flex-1 border-2 border-gray-100 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-50">Track Order</button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        {step !== 'success' && (
          <div className="space-y-6">
            <div className="bg-emerald-900 rounded-3xl p-6 text-white">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              <div className="space-y-4 mb-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-emerald-200">{item.quantity}x {item.name}</span>
                    <span className="font-bold">₦{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-emerald-800 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-200">Subtotal</span>
                  <span className="font-bold">₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-200">Delivery Fee</span>
                  <span className="font-bold">₦{deliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xl font-black pt-2 border-t border-emerald-800">
                  <span className="text-amber-400">Total</span>
                  <span className="text-amber-400">₦{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
              <h4 className="font-bold text-emerald-950 mb-2">Need Help?</h4>
              <p className="text-sm text-gray-500">Contact our support line for any assistance with your checkout.</p>
              <a href="https://wa.me/2348123456789" className="block text-center bg-emerald-50 text-emerald-700 font-bold py-3 rounded-xl mt-4 hover:bg-emerald-100 transition-colors">WhatsApp Support</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
