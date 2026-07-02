import React, { useEffect, useState, useRef } from 'react';
import { Terminal, ArrowRight, LayoutDashboard, Network, ShieldAlert, Cpu } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
  onToggleDefcon: () => void;
  isDefcon: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onNavigate, onToggleDefcon, isDefcon }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      setQuery('');
    }
  }, [isOpen]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] p-4 bg-black/70 backdrop-blur-[2px]">
      {/* Click outside to close */}
      <div className="absolute inset-0 z-0" onClick={onClose} />
      
      <div className={`relative z-10 w-full max-w-2xl rounded-sm shadow-2xl flex flex-col overflow-hidden transition-colors border ${isDefcon ? 'bg-[#080000] border-rose-900' : 'bg-[#050505] border-neutral-800'}`}>
        
        {/* Search Input Area */}
        <div className={`flex items-center px-4 py-4 border-b ${isDefcon ? 'border-rose-900/50' : 'border-neutral-900'}`}>
          <Terminal size={18} className={`${isDefcon ? 'text-rose-500' : 'text-neutral-500'} mr-4`} />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent text-neutral-200 font-mono text-sm focus:outline-none placeholder-neutral-600"
            placeholder="Type a command or jump to module..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className={`text-[9px] font-mono uppercase tracking-widest px-2 py-1 rounded-sm ${isDefcon ? 'text-rose-500 bg-rose-950/50' : 'text-neutral-500 bg-neutral-900'}`}>
            ESC to abort
          </div>
        </div>
        
        {/* Command List Area */}
        <div className="p-2 flex flex-col gap-1 max-h-[60vh] overflow-auto">
          
          <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-neutral-600">Navigation</div>
          
          <CommandItem 
            icon={<Terminal size={14} />} 
            label="/jump terminal" 
            desc="Open local and remote live shells"
            onClick={() => { onNavigate('Terminal'); onClose(); }} 
            isDefcon={isDefcon}
          />
          <CommandItem 
            icon={<LayoutDashboard size={14} />} 
            label="/jump environments" 
            desc="Manage isolated sandboxes"
            onClick={() => { onNavigate('Environments'); onClose(); }} 
            isDefcon={isDefcon}
          />
          <CommandItem 
            icon={<Network size={14} />} 
            label="/jump topography" 
            desc="View architectural blueprint"
            onClick={() => { onNavigate('Topography'); onClose(); }} 
            isDefcon={isDefcon}
          />

          <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-neutral-600 mt-2">System Controls</div>
          
          <button 
            onClick={() => { onToggleDefcon(); onClose(); }} 
            className="flex items-center justify-between px-4 py-3 hover:bg-rose-950/30 text-left rounded-sm transition-colors group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <ShieldAlert size={14} className="text-rose-500 group-hover:text-rose-400 transition-colors" />
              <span className="font-mono text-sm text-rose-500 group-hover:text-rose-400 transition-colors">
                {isDefcon ? 'sudo restore_normal_state' : 'sudo init_defcon_1 --force'}
              </span>
            </div>
            <ArrowRight size={14} className="text-rose-900 group-hover:text-rose-500 transition-colors" />
          </button>
          
          <button 
            onClick={() => onClose()} 
            className={`flex items-center justify-between px-4 py-3 text-left rounded-sm transition-colors group cursor-pointer ${isDefcon ? 'hover:bg-rose-950/20' : 'hover:bg-neutral-900/50'}`}
          >
            <div className="flex items-center gap-3">
              <Cpu size={14} className="text-neutral-500 group-hover:text-neutral-300 transition-colors" />
              <span className="font-mono text-sm text-neutral-400 group-hover:text-neutral-300 transition-colors">
                docker-compose restart all
              </span>
            </div>
            <ArrowRight size={14} className="text-neutral-700 group-hover:text-neutral-500 transition-colors" />
          </button>
        </div>
      </div>
    </div>
  );
};

const CommandItem: React.FC<{ icon: React.ReactNode; label: string; desc: string; onClick: () => void; isDefcon: boolean }> = ({ icon, label, desc, onClick, isDefcon }) => {
  return (
    <button 
      onClick={onClick} 
      className={`flex items-center justify-between px-4 py-3 text-left rounded-sm transition-colors group cursor-pointer ${isDefcon ? 'hover:bg-rose-950/20' : 'hover:bg-neutral-900/50'}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-neutral-500 group-hover:text-neutral-300 transition-colors">{icon}</span>
        <div className="flex flex-col">
          <span className="font-mono text-sm text-neutral-300 group-hover:text-neutral-100 transition-colors">{label}</span>
          <span className="font-mono text-[10px] text-neutral-600 uppercase tracking-widest mt-0.5">{desc}</span>
        </div>
      </div>
      <ArrowRight size={14} className="text-neutral-800 group-hover:text-neutral-500 transition-colors" />
    </button>
  );
};
