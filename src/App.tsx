/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { auth } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export default function App() {
  const [user, setUser] = useState(auth.currentUser);

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  return (
    <div className="flex h-screen w-full bg-zinc-950 text-zinc-100 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-black border-r border-zinc-800 flex flex-col">
        <div className="p-8">
          <h1 className="text-2xl font-serif tracking-widest text-amber-500 uppercase">The Heritage</h1>
          <p className="text-xs text-zinc-500 tracking-tighter uppercase">Elite Grooming Studio</p>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <a href="#" className="flex items-center space-x-3 bg-zinc-900 text-amber-500 p-3 rounded-lg">
            <span className="font-medium">Painel de Controle</span>
          </a>
          <a href="#" className="flex items-center space-x-3 text-zinc-400 hover:text-zinc-100 p-3 rounded-lg">
            <span>Agendamentos</span>
          </a>
          <a href="#" className="flex items-center space-x-3 text-zinc-400 hover:text-zinc-100 p-3 rounded-lg">
            <span>Clientes e Equipe</span>
          </a>
          <a href="#" className="flex items-center space-x-3 text-zinc-400 hover:text-zinc-100 p-3 rounded-lg">
            <span>Serviços & Valores</span>
          </a>
        </nav>
        <div className="p-6 border-t border-zinc-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-500 font-bold">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <p className="text-sm font-semibold">{user?.email || 'Convidado'}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-20 border-b border-zinc-800 flex items-center justify-between px-10 bg-zinc-950/50">
          <div>
            <h2 className="text-xl font-light">Bem-vindo, {user?.email || 'Visitante'}</h2>
          </div>
        </header>
        
        <div className="flex-1 p-8 grid grid-cols-12 gap-8 overflow-y-auto">
          <div className="col-span-12">
            <p className="text-xl text-zinc-400 font-light">
              Sistema de agendamento em construção.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
