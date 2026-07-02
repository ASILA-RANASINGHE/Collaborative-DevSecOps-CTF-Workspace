import React, { useState, useEffect } from 'react';
import { Terminal, Layers, Bot, Settings, User, Activity, Network } from 'lucide-react';
import { TerminalView } from './components/TerminalView';
import { EnvironmentsView } from './components/EnvironmentsView';
import { RAGAssistantView } from './components/RAGAssistantView';
import { OverwatchDashboard } from './components/OverwatchDashboard';
import { NetworkTopographyView } from './components/NetworkTopographyView';
import { CommandPalette } from './components/CommandPalette';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Terminal');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isDefcon, setIsDefcon] = useState(false);

  // Command Palette listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Theme constants
  const bgMain = isDefcon ? "bg-[#0a0000]" : "bg-[#050505]";
  const bgSidebar = isDefcon ? "bg-[#0a0000]" : "bg-[#050505]";
  const borderCol = isDefcon ? "border-rose-950" : "border-neutral-900";
  const textAccent = isDefcon ? "text-rose-500" : "text-emerald-500";
  const bgAccent = isDefcon ? "bg-rose-500/80" : "bg-emerald-500/80";

  return (
    <div className={`flex h-screen w-full ${bgMain} text-neutral-300 font-sans transition-colors duration-500`}>
      <CommandPalette 
        isOpen={isCommandPaletteOpen} 
        onClose={() => setIsCommandPaletteOpen(false)} 
        onNavigate={setActiveTab}
        onToggleDefcon={() => setIsDefcon(!isDefcon)}
        isDefcon={isDefcon}
      />

      {/* Sidebar - Ultra slim */}
      <aside className={`w-14 flex-shrink-0 flex flex-col items-center py-6 border-r ${borderCol} ${bgSidebar} z-10 transition-colors duration-500`}>
        <div className="flex flex-col gap-6 w-full items-center">
          <NavItem icon={<Terminal size={18} strokeWidth={1.5} />} label="Terminal" active={activeTab === 'Terminal'} onClick={() => setActiveTab('Terminal')} isDefcon={isDefcon} />
          <NavItem icon={<Layers size={18} strokeWidth={1.5} />} label="Environments" active={activeTab === 'Environments'} onClick={() => setActiveTab('Environments')} isDefcon={isDefcon} />
          <NavItem icon={<Activity size={18} strokeWidth={1.5} />} label="Overwatch" active={activeTab === 'Overwatch'} onClick={() => setActiveTab('Overwatch')} isDefcon={isDefcon} />
          <NavItem icon={<Network size={18} strokeWidth={1.5} />} label="Topography" active={activeTab === 'Topography'} onClick={() => setActiveTab('Topography')} isDefcon={isDefcon} />
          <NavItem icon={<Bot size={18} strokeWidth={1.5} />} label="RAG Assistant" active={activeTab === 'RAG Assistant'} onClick={() => setActiveTab('RAG Assistant')} isDefcon={isDefcon} />
        </div>
        <div className="mt-auto flex flex-col gap-6 w-full items-center">
          <NavItem icon={<Settings size={18} strokeWidth={1.5} />} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} isDefcon={isDefcon} />
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header - Almost invisible */}
        <header className={`h-14 flex-shrink-0 flex items-center justify-between px-8 border-b ${borderCol} ${bgMain} z-10 transition-colors duration-500`}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest font-medium">Workspace</span>
            <div className={`h-4 w-px ${isDefcon ? 'bg-rose-900/50' : 'bg-neutral-800'}`}></div>
            <h1 className="text-sm font-medium text-neutral-200">System Core</h1>
            <div className={`flex items-center gap-2 ml-4 px-2 py-1 rounded-sm ${isDefcon ? 'bg-rose-950/40' : 'bg-neutral-900/50'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${bgAccent} animate-pulse`}></span>
              <span className={`text-[10px] font-mono tracking-wider uppercase ${isDefcon ? 'text-rose-400' : 'text-neutral-500'}`}>
                {isDefcon ? 'DEFCON 1' : 'Connected'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 font-mono text-[10px] text-neutral-600 tracking-widest mr-4 border border-neutral-800 px-2 py-1 rounded-sm opacity-50">
              <span>Cmd+K</span>
            </div>
            <button className={`w-7 h-7 flex items-center justify-center rounded-sm transition-colors border ${isDefcon ? 'bg-rose-950/20 text-rose-500 hover:text-rose-300 border-rose-900/50' : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 border-neutral-800'}`}>
              <User size={14} strokeWidth={1.5} />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <div className={`flex-1 flex flex-col overflow-hidden p-6 relative transition-colors duration-500 ${isDefcon ? 'shadow-[inset_0_0_100px_rgba(225,29,72,0.03)]' : ''}`}>
          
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
          
        </div>
      </main>
    </div>
  );
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void; isDefcon?: boolean }> = ({ icon, label, active, onClick, isDefcon }) => {
  const activeClass = isDefcon 
    ? 'bg-rose-950/40 text-rose-500 shadow-[inset_2px_0_0_rgba(225,29,72,0.8)]' 
    : 'bg-neutral-800 text-neutral-100';
    
  const hoverClass = isDefcon
    ? 'text-neutral-500 hover:text-rose-400 hover:bg-rose-950/20'
    : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/50';

  return (
    <button 
      onClick={onClick}
      className={`group relative flex items-center justify-center w-8 h-8 rounded-sm transition-all duration-300 ${
        active ? activeClass : hoverClass
      }`}
      title={label}
    >
      {icon}
      {/* Tooltip for slim sidebar */}
      <span className={`absolute left-10 py-1 px-2 text-xs rounded-sm opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 border font-medium transition-colors ${isDefcon ? 'bg-[#0a0000] text-rose-500 border-rose-900' : 'bg-neutral-800 text-neutral-200 border-neutral-700'}`}>
        {label}
      </span>
    </button>
  );
};

export default App;

