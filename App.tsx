
import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import AuthPortal from './views/AuthPortal';
import ClientPortal from './views/ClientPortal';
import TechnicianPortal from './views/TechnicianPortal';
import AdminPortal from './views/AdminPortal';
import OwnerDashboard from './views/OwnerDashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Persistence check
  useEffect(() => {
    const savedUser = localStorage.getItem('tembocare_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('tembocare_user');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('tembocare_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tembocare_user');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <AuthPortal onLogin={handleLogin} />;
  }

  // Next.js style layout wrapping based on role
  const renderDashboard = () => {
    switch (user.role) {
      case 'CLIENT':
        return <ClientPortal user={user} onLogout={handleLogout} />;
      case 'TECHNICIAN':
        return <TechnicianPortal user={user} onLogout={handleLogout} />;
      case 'ADMIN':
        return <AdminPortal user={user} onLogout={handleLogout} />;
      case 'OWNER':
        return <OwnerDashboard user={user} onLogout={handleLogout} />;
      default:
        return <AuthPortal onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 transition-colors duration-500">
      {renderDashboard()}
    </div>
  );
};

export default App;
