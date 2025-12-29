
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface AuthPortalProps {
  onLogin: (user: User) => void;
}

const AuthPortal: React.FC<AuthPortalProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    company: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;

    // Simulate API delay
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: formData.email,
      name: formData.name || (role === 'OWNER' ? 'Executive Admin' : `User_${role}`),
      role: role,
      company: formData.company
    };
    onLogin(mockUser);
  };

  const renderRoleSelector = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
      {[
        { id: 'CLIENT', label: 'Client', icon: '🏢', desc: 'Manage Facilities' },
        { id: 'TECHNICIAN', label: 'Technician', icon: '🛠️', desc: 'Perform Services' },
        { id: 'ADMIN', label: 'Admin', icon: '⚡', desc: 'Manage Operations' },
        { id: 'OWNER', label: 'Owner', icon: '📈', desc: 'Business Strategy' },
      ].map((r) => (
        <button
          key={r.id}
          onClick={() => {
            setRole(r.id as UserRole);
            setIsRegistering(false); // Default to login
          }}
          className="bg-white p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-500 hover:shadow-2xl transition-all text-left group flex flex-col"
        >
          <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{r.icon}</span>
          <h3 className="font-black text-slate-900 uppercase text-xs tracking-tighter mb-1">{r.label}</h3>
          <p className="text-xs text-slate-500 font-medium">{r.desc}</p>
        </button>
      ))}
    </div>
  );

  const renderForm = () => (
    <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in">
      <button 
        type="button"
        onClick={() => setRole(null)}
        className="text-slate-400 hover:text-slate-900 flex items-center gap-1 font-bold text-[10px] uppercase tracking-widest mb-4"
      >
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"></path></svg>
        Change Role
      </button>

      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter leading-none mb-2">
          {isRegistering ? `Register as ${role}` : `${role} Login`}
        </h2>
        <p className="text-slate-500 text-sm font-medium">
          {role === 'OWNER' 
            ? 'Restricted to authorized executive accounts only.' 
            : `Access your ${role?.toLowerCase()} management dashboard.`}
        </p>
      </div>

      <div className="space-y-4">
        {isRegistering && (
          <>
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 ml-1">Full Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-3.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all"
                placeholder="Full Name"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 ml-1">Company / Branch</label>
              <input 
                required
                type="text" 
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-3.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all"
                placeholder="Organization Name"
              />
            </div>
          </>
        )}
        <div>
          <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 ml-1">Email Address</label>
          <input 
            required
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-3.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all"
            placeholder="email@example.com"
          />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5 ml-1">Secure Password</label>
          <input 
            required
            type="password" 
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-3.5 font-bold text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all"
            placeholder="••••••••"
          />
        </div>
      </div>

      <button 
        type="submit"
        className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg shadow-xl hover:bg-slate-800 active:scale-95 transition-all"
      >
        {isRegistering ? 'Create Account' : 'Secure Login'}
      </button>

      {role !== 'OWNER' && (
        <div className="text-center">
          <button 
            type="button"
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-blue-600 font-bold text-sm hover:underline"
          >
            {isRegistering ? 'Already have an account? Login' : "Don't have an account? Register"}
          </button>
        </div>
      )}
    </form>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0f172a] relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-600 rounded-full blur-[140px] animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-2xl shadow-blue-500/20 rotate-12">
            <span className="text-white text-3xl font-black -rotate-12">T</span>
          </div>
          <h1 className="text-white text-5xl font-black tracking-tighter leading-none mb-1">TemboCare</h1>
          <p className="text-blue-400 font-bold uppercase tracking-[0.3em] text-[10px]">Facility Operating System</p>
        </div>

        <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-10">
          {!role ? renderRoleSelector() : renderForm()}
        </div>

        <div className="flex justify-center gap-6 mt-10">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">© 2025 Enterprise Edition</p>
          <span className="text-slate-700 font-black text-[10px] uppercase">v4.0.1</span>
        </div>
      </div>
    </div>
  );
};

export default AuthPortal;
