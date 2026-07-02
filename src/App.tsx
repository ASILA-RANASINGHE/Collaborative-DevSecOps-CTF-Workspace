import React, { useState } from 'react';
import { Terminal, Layers, Bot, Settings, User, Activity, Network } from 'lucide-react';
import { TerminalView } from './components/TerminalView';
import { EnvironmentsView } from './components/EnvironmentsView';
import { RAGAssistantView } from './components/RAGAssistantView';
import { OverwatchDashboard } from './components/OverwatchDashboard';
import { NetworkTopographyView } from './components/NetworkTopographyView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Terminal');

  return (
    <div className="flex h-screen w-full bg-[#050505] text-neutral-300 font-sans">
      {/* Sidebar - Ultra slim */}
      <aside className="w-14 flex-shrink-0 flex flex-col items-center py-6 border-r border-neutral-900 bg-[#050505] z-10">
        <div className="flex flex-col gap-6 w-full items-center">
          <NavItem icon={<Terminal size={18} strokeWidth={1.5} />} label="Terminal" active={activeTab === 'Terminal'} onClick={() => setActiveTab('Terminal')} />
          <NavItem icon={<Layers size={18} strokeWidth={1.5} />} label="Environments" active={activeTab === 'Environments'} onClick={() => setActiveTab('Environments')} />
          <NavItem icon={<Activity size={18} strokeWidth={1.5} />} label="Overwatch" active={activeTab === 'Overwatch'} onClick={() => setActiveTab('Overwatch')} />
          <NavItem icon={<Network size={18} strokeWidth={1.5} />} label="Topography" active={activeTab === 'Topography'} onClick={() => setActiveTab('Topography')} />
          <NavItem icon={<Bot size={18} strokeWidth={1.5} />} label="RAG Assistant" active={activeTab === 'RAG Assistant'} onClick={() => setActiveTab('RAG Assistant')} />
        </div>
        <div className="mt-auto flex flex-col gap-6 w-full items-center">
          <NavItem icon={<Settings size={18} strokeWidth={1.5} />} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header - Almost invisible */}
        <header className="h-14 flex-shrink-0 flex items-center justify-between px-8 border-b border-neutral-900 bg-[#050505] z-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest font-medium">Workspace</span>
            <div className="h-4 w-px bg-neutral-800"></div>
            <h1 className="text-sm font-medium text-neutral-200">System Core</h1>
            <div className="flex items-center gap-2 ml-4 px-2 py-1 bg-neutral-900/50 rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse"></span>
              <span className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase">Connected</span>
            </div>
          </div>
          
          <div className="flex items-center">
            <button className="w-7 h-7 flex items-center justify-center rounded-sm bg-neutral-900 text-neutral-400 hover:text-neutral-200 transition-colors border border-neutral-800">
              <User size={14} strokeWidth={1.5} />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden p-6 relative">
          
          {activeTab === 'Terminal' ? (
            <TerminalView />
          ) : activeTab === 'Environments' ? (
            <EnvironmentsView />
          ) : activeTab === 'RAG Assistant' ? (
            <RAGAssistantView />
          ) : activeTab === 'Overwatch' ? (
            <OverwatchDashboard />
          ) : activeTab === 'Topography' ? (
            <NetworkTopographyView />
          ) : (
            <div className="m-auto w-full max-w-2xl flex flex-col justify-center">
              <div className="mb-12">
                <div className="inline-flex mb-6 text-neutral-600">
                  {activeTab === 'Settings' && <Settings size={32} strokeWidth={1} />}
                </div>
                <h2 className="text-3xl font-light text-neutral-100 tracking-tight mb-4">
                  {activeTab} module
                </h2>
                <p className="text-neutral-500 text-sm max-w-lg leading-relaxed mb-10">
                  This module is currently offline or uninitialized.
                </p>
              </div>
            </div>
          )}
          
          {/* Subtle bottom info */}
          <div className="absolute bottom-6 left-6 font-mono text-[10px] text-neutral-600 tracking-widest uppercase pointer-events-none">
            Build v1.0.0 — System Ready
          </div>
        </div>
      </main>
    </div>
  );
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className={`group relative flex items-center justify-center w-8 h-8 rounded-sm transition-all duration-200 ${
        active ? 'bg-neutral-800 text-neutral-100' : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/50'
      }`}
      title={label}
    >
      {icon}
      {/* Tooltip for slim sidebar */}
      <span className="absolute left-10 py-1 px-2 bg-neutral-800 text-neutral-200 text-xs rounded-sm opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 border border-neutral-700 font-medium">
        {label}
      </span>
    </button>
  );
};

export default App;

