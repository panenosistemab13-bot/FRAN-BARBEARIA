/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { auth } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import AppointmentsPage from './components/AppointmentsPage';
import ServicesPage from './components/ServicesPage';

type View = 'dashboard' | 'appointments' | 'services' | 'clients';

export default function App() {
  const [user, setUser] = useState(auth.currentUser);
  const [currentView, setCurrentView] = useState<View>('dashboard');

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <div id="dashboard-content" className="text-slate-700">Painel Geral (Em breve)</div>;
      case 'appointments':
        return <AppointmentsPage />;
      case 'services':
        return <ServicesPage />;
      case 'clients':
        return <div id="clients-content" className="text-slate-700">Clientes e Equipe (Em breve)</div>;
      default:
        return <div id="default-content" className="text-slate-700">Painel Geral</div>;
    }
  };

  const NavItem = ({ view, label }: { view: View; label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 ${
        currentView === view 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
          : 'text-slate-600 hover:bg-slate-100 hover:text-blue-700'
      }`}
    >
      <span className="font-semibold">{label}</span>
    </button>
  );

  return (
    <div id="app-container" className="flex h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside id="nav-sidebar" className="w-72 bg-white border-r border-slate-200 flex flex-col shadow-xl">
        <div className="p-8 border-b border-slate-100">
          <h1 className="text-2xl font-bold tracking-tighter text-blue-900 uppercase">Barber<span className="text-red-500">Tech</span></h1>
        </div>
        <nav id="nav-menu" className="flex-1 px-4 py-6 space-y-3">
          <NavItem view="dashboard" label="Dashboard" />
          <NavItem view="appointments" label="Agendamentos" />
          <NavItem view="services" label="Serviços" />
          <NavItem view="clients" label="Clientes" />
        </nav>
        <div id="user-profile" className="p-6 border-t border-slate-100 bg-slate-50">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border-2 border-white shadow-inner">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{user?.email || 'Convidado'}</p>
              <p className="text-xs text-slate-500">Administrador</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main id="main-content" className="flex-1 flex flex-col bg-slate-50">
        <header id="main-header" className="h-20 border-b border-slate-200 flex items-center justify-between px-10 bg-white">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 capitalize tracking-tight">{currentView}</h2>
          </div>
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-md shadow-red-500/20">
            Novo Agendamento
          </button>
        </header>
        
        <div id="content-area" className="flex-1 p-10 overflow-y-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
