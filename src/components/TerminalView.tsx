import React from 'react';
import { Users, RefreshCw, X, Terminal } from 'lucide-react';

export const TerminalView: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full max-w-6xl mx-auto pt-4 font-mono">
      {/* Top Control Bar */}
      <div className="flex items-end justify-between mb-4 pb-4 border-b border-green-900/50 shrink-0">
        <div className="flex items-center gap-6">
          <div>
            <h2 className="text-xl font-bold text-green-500 tracking-widest drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">Terminal Core</h2>
            <p className="text-[10px] text-green-700 mt-1 uppercase tracking-widest">Collaborative Interface</p>
          </div>
          <div className="h-8 w-px bg-green-900/50"></div>
          <div className="flex items-center gap-2 bg-green-900/20 border border-green-900/50 px-3 py-1.5 rounded-sm shadow-[inset_0_0_10px_rgba(0,255,65,0.1)]">
            <Users size={14} className="text-green-500" />
            <span className="text-[10px] text-green-400 uppercase tracking-widest font-bold">2 Active</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-green-600 hover:text-green-400 transition-colors px-3 py-1.5 border border-transparent hover:border-green-900/50 hover:bg-green-900/20 rounded-sm">
            <RefreshCw size={12} />
            <span className="text-[10px] uppercase tracking-widest font-bold">Sync Panes</span>
          </button>
          <button className="flex items-center gap-2 text-green-700 hover:text-red-500 transition-colors px-3 py-1.5 border border-transparent hover:border-red-900/50 hover:bg-red-900/20 rounded-sm">
            <X size={12} />
            <span className="text-[10px] uppercase tracking-widest font-bold">Clear</span>
          </button>
        </div>
      </div>

      {/* Split View */}
      <div className="flex-1 flex gap-4 overflow-hidden mb-4">
        
        {/* Left Pane: Local Env */}
        <div className="flex-1 bg-[#020502] border border-green-900/40 rounded-sm flex flex-col overflow-hidden shadow-[inset_0_0_20px_rgba(0,255,65,0.02)]">
          <div className="h-10 bg-[#001100] border-b border-green-900/50 flex items-center justify-between px-4 shrink-0">
            <div className="flex items-center gap-3">
              <Terminal size={14} className="text-green-600" />
              <span className="text-[10px] uppercase tracking-widest text-green-500 font-bold drop-shadow-[0_0_2px_rgba(0,255,65,0.8)]">Local Env [Asila]</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-900"></div>
              <div className="w-2 h-2 rounded-full bg-green-900"></div>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_rgba(0,255,65,0.8)]"></div>
            </div>
          </div>
          <div className="flex-1 p-4 overflow-auto text-sm text-green-400 leading-relaxed font-mono">
            <div className="text-green-700 mb-4">
              # Connecting to local sandbox environment...<br/>
              # Session established at 10.0.1.4<br/>
            </div>
            <div>
              <span className="text-green-500 font-bold">asila@zen</span><span className="text-green-700">:</span><span className="text-blue-400">~</span>$ docker ps -a<br/>
              <span className="text-green-600">CONTAINER ID   IMAGE          COMMAND       CREATED          STATUS          PORTS     NAMES</span><br/>
              <span className="text-green-600">9b2f8c8a1b2c   nginx:latest   "nginx -g…"   12 minutes ago   Up 12 minutes   80/tcp    proxy-01</span><br/>
              <span className="text-green-500 font-bold">asila@zen</span><span className="text-green-700">:</span><span className="text-blue-400">~</span>$ <span className="animate-pulse bg-green-500 text-black w-2 h-4 inline-block align-middle ml-1 shadow-[0_0_5px_rgba(0,255,65,0.8)]"></span>
            </div>
          </div>
        </div>

        {/* Right Pane: Remote Host */}
        <div className="flex-1 bg-[#020502] border border-green-900/40 rounded-sm flex flex-col overflow-hidden shadow-[inset_0_0_20px_rgba(0,255,65,0.02)]">
          <div className="h-10 bg-[#001100] border-b border-green-900/50 flex items-center justify-between px-4 shrink-0">
            <div className="flex items-center gap-3">
              <Terminal size={14} className="text-rose-600" />
              <span className="text-[10px] uppercase tracking-widest text-rose-500 font-bold drop-shadow-[0_0_2px_rgba(225,29,72,0.8)]">Remote Host [Target]</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-rose-900"></div>
              <div className="w-2 h-2 rounded-full bg-rose-900"></div>
              <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_5px_rgba(225,29,72,0.8)]"></div>
            </div>
          </div>
          <div className="flex-1 p-4 overflow-auto text-sm text-green-400 leading-relaxed font-mono">
            <div className="text-rose-900 mb-4">
              # Establishing secure SSH tunnel...<br/>
              # Handshake complete.<br/>
            </div>
            <div>
              <span className="text-rose-500 font-bold">root@target</span><span className="text-rose-900">:</span><span className="text-blue-400">/var/log</span># cat auth.log | grep Failed<br/>
              <span className="text-green-600">Failed password for invalid user admin from 10.0.1.4 port 39482 ssh2</span><br/>
              <span className="text-green-600">Failed password for invalid user root from 10.0.1.4 port 39486 ssh2</span><br/>
              <span className="text-rose-500 font-bold">root@target</span><span className="text-rose-900">:</span><span className="text-blue-400">/var/log</span># <span className="animate-pulse bg-rose-500 text-black w-2 h-4 inline-block align-middle ml-1 shadow-[0_0_5px_rgba(225,29,72,0.8)]"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
