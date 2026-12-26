import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TicketProvider, useTickets } from './context/TicketContext';
import Navbar from './components/Navbar';
import AuthPage from './components/AuthPage';
import ModuleHub from './components/ModuleHub';
import TicketList from './components/TicketList';
import TicketForm from './components/TicketForm';
import Toast from './components/Toast';

function MainContent() {
  const { isAuthenticated } = useAuth();
  const { viewMode } = useTickets();
  const [toast, setToast] = useState(null);

  const triggerToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  if (!isAuthenticated) {
    return (
      <>
        <AuthPage onToast={triggerToast} />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        {viewMode === 'hub' && <ModuleHub onToast={triggerToast} />}
        {viewMode === 'list' && <TicketList onToast={triggerToast} />}
        {viewMode === 'form' && <TicketForm onToast={triggerToast} />}
      </main>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TicketProvider>
        <MainContent />
      </TicketProvider>
    </AuthProvider>
  );
}
