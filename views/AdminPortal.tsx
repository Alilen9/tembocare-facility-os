
import React from 'react';
import { User } from '../types';

interface AdminPortalProps {
  user: User;
  onLogout: () => void;
}

const AdminPortal: React.FC<AdminPortalProps> = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="bg-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center text-white font-black">T</div>
          <div>
            <h1 className="text-lg font-black tracking-tight leading-none text-slate-900">Ops Command</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admin Control Panel</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right mr-2">
            <p className="text-xs font-black text-slate-900">{user.name}</p>
            <p className="text-[10px] font-bold text-indigo-500 uppercase">Super Admin</p>
          </div>
          <button onClick={onLogout} className="text-slate-400 hover:text-slate-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
        </div>
      </header>

      <div className="p-8 flex-1 flex flex-col gap-8 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Live Tickets', value: '42', trend: '+12%', color: 'text-indigo-600' },
            { label: 'Active Fleet', value: '18', trend: 'Optimal', color: 'text-blue-600' },
            { label: 'SLA At Risk', value: '02', trend: '-10%', color: 'text-orange-500' },
            { label: 'Completion %', value: '98.4', trend: 'High', color: 'text-emerald-500' },
          ].map(kpi => (
            <div key={kpi.label} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">{kpi.label}</p>
              <p className={`text-4xl font-black ${kpi.color}`}>{kpi.value}</p>
              <span className="absolute top-4 right-4 text-[10px] font-black text-slate-300 group-hover:text-slate-400 transition-colors">{kpi.trend}</span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl overflow-hidden flex-1 flex flex-col">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
             <h3 className="text-xl font-black tracking-tighter">Live Dispatch Queue</h3>
             <div className="flex gap-2">
                <button className="bg-white border-2 border-slate-100 px-4 py-2 rounded-xl text-xs font-black uppercase text-slate-500">Filter</button>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-black uppercase">Export Queue</button>
             </div>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b">
                <tr>
                  <th className="px-8 py-5">Ticket ID</th>
                  <th className="px-8 py-5">Location</th>
                  <th className="px-8 py-5">Service Type</th>
                  <th className="px-8 py-5">SLA Time</th>
                  <th className="px-8 py-5">Assigned Tech</th>
                  <th className="px-8 py-5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { id: 'TC-9921', loc: 'Starbucks HQ', type: 'HVAC', sla: '14m rem', tech: 'John D.' },
                  { id: 'TC-9922', loc: 'Global Bank', type: 'Elec', sla: '42m rem', tech: 'Unassigned' },
                  { id: 'TC-9923', loc: 'Main St Mall', type: 'Pest', sla: 'Expired', tech: 'Sam W.' },
                ].map(row => (
                  <tr key={row.id} className="hover:bg-slate-50 transition-colors cursor-pointer group">
                    <td className="px-8 py-6 font-black text-slate-400">{row.id}</td>
                    <td className="px-8 py-6 font-black text-slate-900">{row.loc}</td>
                    <td className="px-8 py-6 font-bold text-indigo-600 text-xs uppercase">{row.type}</td>
                    <td className={`px-8 py-6 font-mono font-bold ${row.sla === 'Expired' ? 'text-red-500' : 'text-slate-400'}`}>{row.sla}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="font-bold text-slate-700 text-sm">{row.tech}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                       <button className="text-slate-300 group-hover:text-indigo-600 transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPortal;
