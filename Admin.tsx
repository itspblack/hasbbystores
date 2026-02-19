
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Plus, Edit2, Trash2, Package, TrendingUp, Users, DollarSign, Search } from 'lucide-react';
import { INITIAL_PRODUCTS, CATEGORIES } from '../constants';

const data = [
  { name: 'Mon', sales: 450000 },
  { name: 'Tue', sales: 320000 },
  { name: 'Wed', sales: 600000 },
  { name: 'Thu', sales: 480000 },
  { name: 'Fri', sales: 950000 },
  { name: 'Sat', sales: 1200000 },
  { name: 'Sun', sales: 750000 },
];

const Admin: React.FC = () => {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview');

  const handleDelete = (id: string) => {
    if (confirm('Delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
      {/* Admin Nav */}
      <aside className="w-full md:w-64 space-y-4">
        <h2 className="text-2xl font-black text-emerald-950 mb-8 px-4">Admin Hub</h2>
        <nav className="space-y-1">
          {[
            { id: 'overview', label: 'Overview', icon: <TrendingUp size={20} /> },
            { id: 'products', label: 'Inventory', icon: <Package size={20} /> },
            { id: 'orders', label: 'Orders', icon: <DollarSign size={20} /> },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${
                activeTab === tab.id ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-100' : 'text-gray-500 hover:bg-emerald-50'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </nav>

        <div className="mt-12 p-6 bg-amber-50 rounded-3xl border border-amber-100">
          <p className="text-sm font-bold text-amber-800">Pro Tip</p>
          <p className="text-xs text-amber-700 mt-2">Check inventory levels weekly to ensure no out-of-stock items on peak weekends.</p>
        </div>
      </aside>

      {/* Admin Content */}
      <main className="flex-1 space-y-8">
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Revenue', value: '₦4,850,000', icon: <DollarSign />, color: 'emerald' },
                { label: 'Total Orders', value: '1,245', icon: <Package />, color: 'amber' },
                { label: 'Active Customers', value: '890', icon: <Users />, color: 'blue' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                   <div className={`p-3 w-fit rounded-2xl mb-4 bg-${stat.color}-50 text-${stat.color}-600`}>
                      {stat.icon}
                   </div>
                   <h4 className="text-gray-400 font-bold text-sm uppercase tracking-wider">{stat.label}</h4>
                   <p className="text-3xl font-black text-emerald-950 mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-emerald-950 mb-8">Weekly Sales Analytics</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                    <Tooltip cursor={{fill: '#F9FAFB'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                    <Bar dataKey="sales" radius={[8, 8, 0, 0]}>
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 5 ? '#059669' : '#F59E0B'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-black text-emerald-950">Manage Products</h3>
              <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-700">
                <Plus size={20} /> Add Product
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="p-4 border-b border-gray-100 flex items-center gap-4">
                 <Search size={20} className="text-gray-400" />
                 <input type="text" placeholder="Filter inventory..." className="bg-transparent border-none outline-none text-sm w-full" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-400 text-xs font-black uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Product</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Stock</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50/50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                            <span className="font-bold text-gray-800">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 font-medium">{p.category}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            p.stock > 20 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {p.stock} units
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-emerald-800">₦{p.price.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="p-2 text-gray-400 hover:text-emerald-600 transition-colors"><Edit2 size={18} /></button>
                            <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
