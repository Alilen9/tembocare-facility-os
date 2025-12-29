
import React, { useState } from 'react';
import { User } from '../types';

interface TechnicianPortalProps {
  user: User;
  onLogout: () => void;
}

const TechnicianPortal: React.FC<TechnicianPortalProps> = ({ user, onLogout }) => {
  const [view, setView] = useState<'list' | 'job'>('list');

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col p-6 animate-fade-in">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-2xl font-black tracking-tighter">Field Service</h1>
          <p className="text-orange-500 font-black uppercase text-[10px] tracking-widest">{user.name} • Active Shift</p>
        </div>
        <button onClick={onLogout} className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
        </button>
      </header>

      {view === 'list' ? (
        <div className="space-y-6">
          <div className="bg-orange-600 p-6 rounded-[32px] shadow-2xl shadow-orange-900/20">
            <h3 className="text-xs font-black uppercase tracking-widest opacity-80 mb-2">Up Next</h3>
            <h4 className="text-2xl font-black mb-1">Starbucks HQ • Lobby AC</h4>
            <p className="text-sm font-bold opacity-70 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              Emergency Repair Required
            </p>
            <button onClick={() => setView('job')} className="w-full bg-white text-orange-600 py-4 rounded-2xl font-black text-lg shadow-lg">Start Dispatch</button>
          </div>

          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] ml-2">Job Queue (04)</h3>
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold">Retail Store #{i + 120}</h4>
                  <span className="text-[10px] font-black uppercase text-slate-400">14:00 Window</span>
                </div>
                <p className="text-xs text-slate-400 mb-4">Pest Control Routine Maintenance</p>
                <div className="flex gap-2">
                  <span className="bg-slate-700 px-2 py-1 rounded text-[10px] font-black uppercase text-slate-400">ZONE 4</span>
                  <span className="bg-slate-700 px-2 py-1 rounded text-[10px] font-black uppercase text-slate-400">LOW PRIORITY</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
          <button onClick={() => setView('list')} className="text-orange-500 font-black uppercase text-xs flex items-center gap-1 mb-4">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"></path></svg>
             Back to Queue
          </button>
          <div className="bg-white text-slate-900 rounded-[40px] p-8 space-y-8">
            <header>
              <h2 className="text-3xl font-black tracking-tighter mb-1">Starbucks HQ</h2>
              <p className="text-slate-500 font-bold uppercase text-xs">Floor 2 • Lobby AC Unit</p>
            </header>
            
            <section className="space-y-4">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Job Tasks</h4>
              {[
                'Verify GPS Location Check-in',
                'Diagnose compressor pressure',
                'Clean external filtration mesh',
                'Photo proof of resolution'
              ].map((task, i) => (
                <label key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                   <input type="checkbox" className="w-5 h-5 rounded-lg border-2 border-slate-200" />
                   <span className="text-sm font-bold text-slate-700">{task}</span>
                </label>
              ))}
            </section>

            <button className="w-full bg-orange-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl active:scale-95 transition-all">Submit Completion Report</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TechnicianPortal;
