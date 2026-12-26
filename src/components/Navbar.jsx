import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import { ROLE_DEFINITIONS } from '../data/initialData';
import { Shield, LogOut, Home, Layers, UserCheck } from 'lucide-react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { activeModule, viewMode, navigateToHub } = useTickets();

  if (!currentUser) return null;

  const roleDef = ROLE_DEFINITIONS[currentUser.role] || {
    name: currentUser.role || 'User',
    icon: '👤',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30'
  };

  return (
    <header className="bg-slate-900 text-white shadow-md border-b border-slate-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Portal Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={navigateToHub}>
            <div className="bg-blue-600 p-2 rounded-lg text-white font-bold shadow-sm">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">Enterprise ServiceDesk</span>
              <span className="text-xs text-blue-400 font-semibold block uppercase tracking-wider">
                ITSM Management Portal
              </span>
            </div>
          </div>

          {/* Navigation Hub */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={navigateToHub}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition ${
                viewMode === 'hub'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Service Hub</span>
            </button>

            {activeModule && (
              <div className="flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded-md border border-slate-700">
                <span className="text-xs text-slate-400">Module:</span>
                <span className="text-xs font-bold uppercase text-blue-400 tracking-wider">
                  {activeModule} Management
                </span>
              </div>
            )}
          </div>

          {/* User Profile & Role Info */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
              <span className="text-base">{roleDef.icon}</span>
              <div className="text-left">
                <p className="text-xs font-semibold text-white leading-none">{currentUser.name}</p>
                <div className="flex items-center space-x-1 mt-0.5">
                  <span className="text-[10px] font-mono text-slate-400">{currentUser.employeeId || 'EMP001'}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${roleDef.badgeColor}`}>
                    {roleDef.name}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={logout}
              className="flex items-center space-x-1 text-slate-400 hover:text-red-400 hover:bg-slate-800 p-2 rounded-md transition"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
