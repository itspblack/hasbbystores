
import React from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const orders = [
    { id: '#8892', date: 'Oct 12, 2023', total: 125000, status: 'Delivered', items: 'Mama Gold Rice, Frozen Chicken' },
    { id: '#9012', date: 'Today', total: 45000, status: 'On the way', items: 'Ijebu Garri, Palm Oil, Yam' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Profile Sidebar */}
        <aside className="w-full md:w-80 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 p-8 text-center shadow-sm">
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={48} />
            </div>
            <h2 className="text-xl font-black text-emerald-950">{user?.name || 'Customer'}</h2>
            <p className="text-gray-400 text-sm mb-6">{user?.email}</p>
            <button className="w-full border-2 border-emerald-600 text-emerald-600 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors">Edit Profile</button>
          </div>

          <div className="bg-emerald-900 rounded-3xl p-8 text-white">
            <h3 className="font-bold mb-4">Saved Address</h3>
            <div className="flex gap-3 text-sm text-emerald-100">
              <MapPin className="text-amber-400 shrink-0" size={18} />
              <span>Plot 22, Olusegun Obasanjo Way, Abuja, Nigeria.</span>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 space-y-8">
          <div>
            <h2 className="text-3xl font-black text-emerald-950">Track Recent Orders</h2>
            <p className="text-gray-500">Live updates on your grocery deliveries.</p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                  <div>
                    <span className="text-xs font-black text-amber-500 uppercase tracking-widest">{order.date}</span>
                    <h3 className="text-xl font-black text-emerald-950 mt-1">Order {order.id}</h3>
                    <p className="text-gray-400 text-sm mt-1">{order.items}</p>
                  </div>
                  <div className="flex items-center gap-3 bg-emerald-50 px-4 py-2 rounded-full">
                    {order.status === 'Delivered' ? <CheckCircle className="text-emerald-600" size={18} /> : <Truck className="text-amber-500 animate-pulse" size={18} />}
                    <span className={`font-bold text-sm ${order.status === 'Delivered' ? 'text-emerald-700' : 'text-amber-600'}`}>{order.status}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                   <div className="flex gap-4">
                      {[
                        { label: 'Placed', active: true, icon: <Clock /> },
                        { label: 'Packing', active: true, icon: <Package /> },
                        { label: 'Transit', active: order.status !== 'Pending', icon: <Truck /> },
                        { label: 'Arrived', active: order.status === 'Delivered', icon: <CheckCircle /> }
                      ].map((step, i) => (
                        <div key={i} className={`flex flex-col items-center gap-2 ${step.active ? 'text-emerald-600' : 'text-gray-200'}`}>
                           <div className={`p-2 rounded-lg ${step.active ? 'bg-emerald-50' : 'bg-gray-50'}`}>{step.icon}</div>
                           <span className="text-[10px] font-bold uppercase">{step.label}</span>
                        </div>
                      ))}
                   </div>
                   <div className="text-right">
                      <span className="text-xs text-gray-400 font-bold uppercase tracking-tight">Total Paid</span>
                      <p className="text-2xl font-black text-emerald-900">₦{order.total.toLocaleString()}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
