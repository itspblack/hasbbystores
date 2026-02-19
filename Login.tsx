
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Mail, Lock, Chrome } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    window.location.hash = '#/';
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
      <div className="bg-white rounded-[3rem] p-10 md:p-16 border border-gray-100 shadow-2xl shadow-emerald-100 max-w-xl w-full text-center space-y-8">
        <div className="w-20 h-20 bg-emerald-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-xl rotate-3">
          <ShieldCheck size={40} />
        </div>
        
        <div>
          <h1 className="text-4xl font-black text-emerald-950 mb-2">Welcome Back</h1>
          <p className="text-gray-500 font-medium">Log in to HASBYSTORES to manage orders.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-gray-400 px-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600" size={18} />
              <input 
                required
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-gray-400 px-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600" size={18} />
              <input 
                required
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
              />
            </div>
          </div>
          <div className="flex justify-end text-sm font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer pt-1">
            Forgot Password?
          </div>
          <button className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all active:scale-95">
            Log In
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
          <div className="relative flex justify-center text-xs uppercase font-black text-gray-300">
            <span className="bg-white px-4 tracking-widest">Or continue with</span>
          </div>
        </div>

        <button onClick={handleSubmit} className="w-full border-2 border-gray-100 flex items-center justify-center gap-3 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all">
          <Chrome size={20} className="text-amber-500" />
          Google Account
        </button>

        <p className="text-gray-400 font-medium text-sm">
          New here? <a href="#" className="text-amber-600 font-black hover:underline">Create Account</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
