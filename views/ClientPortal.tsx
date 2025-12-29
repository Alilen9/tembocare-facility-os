import React, { useState } from 'react';
import { User, Urgency } from '../types';
import { Star, FileText, X, CheckCircle2, MapPin, Clock, User as UserIcon } from 'lucide-react';

interface ClientPortalProps {
  user: User;
  onLogout: () => void;
}

type RequestStep = 'category' | 'details' | 'success';

interface PastJob {
  id: string;
  date: string;
  service: string;
  status: 'Completed' | 'Canceled' | 'In Progress';
  tech: string;
  location: string;
  rating?: number;
  feedback?: string;
  summary: string;
}

const ClientPortal: React.FC<ClientPortalProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'requests' | 'history'>('dashboard');
  const [requestStep, setRequestStep] = useState<RequestStep>('category');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [formData, setFormData] = useState({
    urgency: Urgency.NORMAL,
    description: '',
    location: 'Main Office - Floor 4'
  });

  const [selectedReport, setSelectedReport] = useState<PastJob | null>(null);
  const [ratingHover, setRatingHover] = useState(0);
  const [tempRating, setTempRating] = useState(0);

  const [history, setHistory] = useState<PastJob[]>([
    { 
      id: 'TC-8812', 
      date: 'Oct 12, 2024', 
      service: 'HVAC', 
      status: 'Completed', 
      tech: 'John Doe', 
      location: 'Server Room B',
      rating: 5,
      summary: 'Replaced air filters and recharged coolant levels. System now running at optimal 68°F.'
    },
    { 
      id: 'TC-8755', 
      date: 'Oct 09, 2024', 
      service: 'Cleaning', 
      status: 'Completed', 
      tech: 'Sarah Smith', 
      location: 'Lobby & Reception',
      summary: 'Deep clean of all high-touch surfaces and floor buffing. Completed after hours.'
    },
    { 
      id: 'TC-8610', 
      date: 'Sep 28, 2024', 
      service: 'Plumbing', 
      status: 'Canceled', 
      tech: 'N/A', 
      location: 'Restroom 2F',
      summary: 'Request canceled by user - issue resolved internally.'
    }
  ]);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setRequestStep('details');
  };

  const handleBackToCategories = () => {
    setRequestStep('category');
    setSelectedCategory('');
  };

  const handleSubmitRequest = () => {
    setRequestStep('success');
  };

  const handleReturnToDashboard = () => {
    setActiveTab('dashboard');
    setRequestStep('category');
    setSelectedCategory('');
    setFormData({
      urgency: Urgency.NORMAL,
      description: '',
      location: 'Main Office - Floor 4'
    });
  };

  const openReport = (job: PastJob) => {
    setSelectedReport(job);
    setTempRating(job.rating || 0);
  };

  const submitRating = () => {
    if (!selectedReport) return;
    setHistory(prev => prev.map(job => 
      job.id === selectedReport.id ? { ...job, rating: tempRating } : job
    ));
    setSelectedReport(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 flex-col md:flex-row relative">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex flex-col p-6 z-20">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-white text-xl">T</div>
          <div>
            <h2 className="text-sm font-black text-slate-900 leading-none">TemboCare</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Client Console</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
            { id: 'requests', label: 'New Request', icon: '➕' },
            { id: 'history', label: 'Service History', icon: '📜' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as any);
                if (item.id === 'requests') setRequestStep('category');
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-600">
              {user.name[0]}
            </div>
            <div className="flex-1 truncate">
              <p className="text-xs font-black text-slate-900 truncate">{user.name}</p>
              <p className="text-[10px] text-slate-400 font-bold truncate">{user.company || 'Standard Tier'}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full py-2.5 rounded-xl border border-slate-200 text-[10px] font-black uppercase text-slate-400 hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all"
          >
            Logout Securely
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 lg:p-14 animate-fade-in custom-scrollbar overflow-y-auto">
        {/* All your dashboard / requests / history JSX goes here... */}
      </main>
    </div>
  );
};

export default ClientPortal;
