import React, { useState, useEffect } from 'react';
import { Terminal, Layers, Bot, Settings, User, Activity, Network } from 'lucide-react';
import { TerminalView } from './components/TerminalView';
import { EnvironmentsView } from './components/EnvironmentsView';
import { RAGAssistantView } from './components/RAGAssistantView';
import { OverwatchDashboard } from './components/OverwatchDashboard';
import { NetworkTopographyView } from './components/NetworkTopographyView';
import { CommandPalette } from './components/CommandPalette';
import { SettingsView } from './components/SettingsView';
import { BootSequence } from './components/BootSequence';
import { ThreatTicker } from './components/ThreatTicker';
import { ArsenalView } from './components/ArsenalView';
import { ScoreboardView } from './components/ScoreboardView';
import { Crosshair, Trophy } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Terminal');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isDefcon, setIsDefcon] = useState(false);
  const [isBooting, setIsBooting] = useState(true);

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
  const bgMain = isDefcon ? "bg-[#0a0000]" : "bg-black";
  const bgSidebar = isDefcon ? "bg-[#0a0000]" : "bg-[#020502]";
  const borderCol = isDefcon ? "border-rose-950" : "border-green-900/40";
  const textAccent = isDefcon ? "text-rose-500" : "text-green-500";
  const bgAccent = isDefcon ? "bg-rose-500/80" : "bg-green-500/80";

  return (
    <div className={`flex h-screen w-full ${bgMain} text-green-500 font-mono transition-colors duration-500 relative overflow-hidden`}>
      {isBooting && <BootSequence onComplete={() => setIsBooting(false)} />}
      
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
          <NavItem icon={<Crosshair size={18} strokeWidth={1.5} />} label="Arsenal" active={activeTab === 'Arsenal'} onClick={() => setActiveTab('Arsenal')} isDefcon={isDefcon} />
          <NavItem icon={<Trophy size={18} strokeWidth={1.5} />} label="Scoreboard" active={activeTab === 'Scoreboard'} onClick={() => setActiveTab('Scoreboard')} isDefcon={isDefcon} />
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
        <header className={`h-14 flex-shrink-0 flex items-center justify-between px-8 border-b ${borderCol} ${bgMain} z-10 transition-colors duration-500 relative`}>
          <div className="absolute inset-x-0 bottom-0 h-px bg-green-500/20 shadow-[0_0_10px_rgba(0,255,65,0.5)]"></div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-green-700 uppercase tracking-widest font-bold">Workspace</span>
            <div className={`h-4 w-px ${isDefcon ? 'bg-rose-900/50' : 'bg-green-900/50'}`}></div>
            <h1 className="text-sm font-bold text-green-500 drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">SYSTEM CORE</h1>
            <div className={`flex items-center gap-2 ml-4 px-2 py-1 rounded-sm ${isDefcon ? 'bg-rose-950/40' : 'bg-green-900/20 border border-green-900/50'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${bgAccent} animate-pulse shadow-[0_0_8px_rgba(0,255,65,1)]`}></span>
              <span className={`text-[10px] font-mono tracking-wider uppercase font-bold ${isDefcon ? 'text-rose-400' : 'text-green-500 drop-shadow-[0_0_2px_rgba(0,255,65,0.8)]'}`}>
                {isDefcon ? 'DEFCON 1' : 'UPLINK ESTABLISHED'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 font-mono text-[10px] text-green-700 tracking-widest mr-4 border border-green-900/50 px-2 py-1 rounded-sm opacity-80">
              <span>Cmd+K</span>
            </div>
            <button className={`w-7 h-7 flex items-center justify-center rounded-sm transition-colors border ${isDefcon ? 'bg-rose-950/20 text-rose-500 hover:text-rose-300 border-rose-900/50' : 'bg-[#020502] text-green-600 hover:text-green-400 border-green-900/50 hover:bg-green-900/30 hover:shadow-[0_0_10px_rgba(0,255,65,0.2)]'}`}>
              <User size={14} strokeWidth={1.5} />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <div className={`flex-1 flex flex-col overflow-hidden p-6 relative transition-colors duration-500 pb-10 ${isDefcon ? 'shadow-[inset_0_0_100px_rgba(225,29,72,0.03)]' : ''}`}>
          
          {activeTab === 'Terminal' ? (
            <TerminalView />
          ) : activeTab === 'Environments' ? (
            <EnvironmentsView />
          ) : activeTab === 'Arsenal' ? (
            <ArsenalView />
          ) : activeTab === 'Scoreboard' ? (
            <ScoreboardView />
          ) : activeTab === 'RAG Assistant' ? (
            <RAGAssistantView />
          ) : activeTab === 'Overwatch' ? (
            <OverwatchDashboard />
          ) : activeTab === 'Topography' ? (
            <NetworkTopographyView />
          ) : activeTab === 'Settings' ? (
            <SettingsView />
          ) : (
            <div className="m-auto w-full max-w-2xl flex flex-col justify-center text-center">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-green-500 tracking-widest mb-4 drop-shadow-[0_0_8px_rgba(0,255,65,0.5)]">
                  [{activeTab.toUpperCase()}_MODULE_OFFLINE]
                </h2>
                <p className="text-green-700 font-mono text-sm max-w-lg mx-auto leading-relaxed mb-10">
                  &gt; Module initialization failed or access restricted. Awaiting elevated privileges.
                </p>
              </div>
            </div>
          )}
          
        </div>
        
        <ThreatTicker />
      </main>
    </div>
  );
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void; isDefcon?: boolean }> = ({ icon, label, active, onClick, isDefcon }) => {
  const activeClass = isDefcon 
    ? 'bg-rose-950/40 text-rose-500 shadow-[inset_2px_0_0_rgba(225,29,72,0.8)]' 
    : 'bg-green-900/30 text-green-400 shadow-[inset_2px_0_0_rgba(0,255,65,0.8),0_0_10px_rgba(0,255,65,0.1)] border border-green-500/20';
    
  const hoverClass = isDefcon
    ? 'text-rose-700 hover:text-rose-400 hover:bg-rose-950/20'
    : 'text-green-800 hover:text-green-500 hover:bg-green-900/20';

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
      <span className={`absolute left-10 py-1 px-2 text-xs rounded-sm opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 border font-mono tracking-widest uppercase font-bold transition-colors ${isDefcon ? 'bg-[#0a0000] text-rose-500 border-rose-900 shadow-[0_0_10px_rgba(225,29,72,0.5)]' : 'bg-[#020502] text-green-500 border-green-900/80 shadow-[0_0_10px_rgba(0,255,65,0.3)]'}`}>
        {label}
      </span>
    </button>
  );
};

export default App;

