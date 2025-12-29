
import React from 'react';
import { User } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', revenue: 4200, jobs: 18 },
  { name: 'Tue', revenue: 3800, jobs: 14 },
  { name: 'Wed', revenue: 5100, jobs: 22 },
  { name: 'Thu', revenue: 4700, jobs: 20 },
  { name: 'Fri', revenue: 6200, jobs: 25 },
  { name: 'Sat', revenue: 2100, jobs: 8 },
  { name: 'Sun', revenue: 1800, jobs: 6 },
];

interface OwnerDashboardProps {
  user: User;
  onLogout: () => void;
}

const OwnerDashboard: React.FC<OwnerDashboardProps> = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col p-8 md:p-14 lg:p-20 animate-fade-in max-w-[1800px] mx-auto w-full">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
             <div className="h-[2px] w-12 bg-emerald-500 rounded-full"></div>
             <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.5em]">Global Portfolio Oversight</p>
          </div>
          <h1 className="text-6xl font-black text-slate-900 tracking-tighter leading-none">Intelligence.</h1>
          <p className="text-xl font-bold text-slate-500">Executive Account: <span className="text-slate-900 underline decoration-emerald-400 decoration-4">{user.name}</span></p>
        </div>
        <button onClick={onLogout} className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-black shadow-xl shadow-slate-200 active:scale-95 transition-all text-xs uppercase tracking-widest">End Session</button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
        <div className="lg:col-span-2 bg-slate-50 p-12 rounded-[60px] relative overflow-hidden group">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-10">Net Service Revenue (Weekly)</h3>
          <div className="h-80 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute top-10 right-10 flex gap-4">
             <div className="text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase">Weekly Delta</p>
                <p className="text-xl font-black text-emerald-600">+12.4%</p>
             </div>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="bg-slate-900 p-12 rounded-[60px] text-white flex-1 relative overflow-hidden">
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 mb-4">Total Contract Value</p>
             <p className="text-6xl font-black tracking-tighter mb-2">$4.2<span className="text-emerald-500">M</span></p>
             <p className="text-sm font-bold text-slate-400 uppercase">94% Retention Rate</p>
             <div className="absolute bottom-[-20px] right-[-20px] w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
          </div>
          <div className="bg-white border-2 border-slate-100 p-12 rounded-[60px] flex-1">
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-4">Op-Ex Efficiency</p>
             <p className="text-6xl font-black tracking-tighter mb-2 text-slate-900">0.82</p>
             <p className="text-sm font-bold text-emerald-500 uppercase">Target: 0.85</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: 'Active Sites', val: '124', icon: '📍' },
          { label: 'Market Share', val: '14%', icon: '📊' },
          { label: 'Tech Utilization', val: '88%', icon: '⚡' },
          { label: 'Brand Health', val: '9.2', icon: '💎' },
        ].map(card => (
          <div key={card.label} className="p-8 rounded-[40px] border border-slate-100 bg-white hover:shadow-2xl hover:border-slate-200 transition-all text-center">
            <span className="text-3xl mb-4 block">{card.icon}</span>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{card.label}</p>
            <p className="text-4xl font-black text-slate-900">{card.val}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OwnerDashboard;
