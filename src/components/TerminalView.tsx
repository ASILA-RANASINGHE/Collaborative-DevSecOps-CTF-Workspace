import React from 'react';
import { Users, Link, Trash2 } from 'lucide-react';

export const TerminalView: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full">
      {/* Control Bar */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-900 shrink-0">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-[10px] text-neutral-500 hover:text-neutral-300 transition-colors uppercase tracking-widest font-mono">
            <Link size={12} strokeWidth={2} />
            <span>Sync Panes</span>
          </button>
          <button className="flex items-center gap-2 text-[10px] text-neutral-500 hover:text-neutral-300 transition-colors uppercase tracking-widest font-mono">
            <Trash2 size={12} strokeWidth={2} />
            <span>Clear</span>
          </button>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
          <Users size={12} strokeWidth={2} className="text-emerald-500/80" />
          <span>2 Users Active</span>
        </div>
      </div>

      {/* Split View */}
      <div className="flex-1 grid grid-cols-2 gap-px bg-neutral-900 overflow-hidden rounded-sm border border-neutral-900">
        <TerminalPane title="Local Env [Asila]" prompt="workspace@zen:~$" />
        <TerminalPane title="Remote Host [Target]" prompt="root@target:~#" isRemote />
      </div>
    </div>
  );
};

const TerminalPane: React.FC<{ title: string; prompt: string; isRemote?: boolean }> = ({ title, prompt, isRemote }) => {
  return (
    <div className="flex flex-col bg-black h-full overflow-hidden relative group">
      <div className="px-4 py-2 border-b border-neutral-900 bg-[#080808]">
        <span className="font-mono text-[10px] text-neutral-600 tracking-widest uppercase">{title}</span>
      </div>
      <div className="flex-1 p-4 font-mono text-sm text-neutral-300 overflow-y-auto">
        <div className="flex flex-col gap-1">
          {/* Mock previous command outputs for aesthetic */}
          {!isRemote ? (
            <div className="text-neutral-500 mb-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-emerald-500/60">workspace@zen:~$</span>
                <span className="text-neutral-400">./deploy.sh --dry-run</span>
              </div>
              <div className="text-neutral-600">
                [+] Validating configuration... OK<br/>
                [+] Building containers... OK<br/>
                [+] Dry run completed successfully.
              </div>
            </div>
          ) : (
            <div className="text-neutral-500 mb-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-rose-500/60">root@target:~#</span>
                <span className="text-neutral-400">nmap -sV -p- 10.0.0.5</span>
              </div>
              <div className="text-neutral-600">
                Starting Nmap 7.93 ( https://nmap.org )<br/>
                Nmap scan report for 10.0.0.5<br/>
                Host is up (0.015s latency).<br/>
                Not shown: 65533 closed tcp ports<br/>
                PORT   STATE SERVICE VERSION<br/>
                22/tcp open  ssh     OpenSSH 8.4p1<br/>
                80/tcp open  http    nginx 1.18.0
              </div>
            </div>
          )}
          
          <div className="flex items-center">
            <span className={isRemote ? "text-rose-500/80 mr-2" : "text-emerald-500/80 mr-2"}>{prompt}</span>
            <span className="w-2 h-4 bg-neutral-400 animate-[pulse_1s_cubic-bezier(0.4,0,0.6,1)_infinite]"></span>
          </div>
        </div>
      </div>
    </div>
  );
};
