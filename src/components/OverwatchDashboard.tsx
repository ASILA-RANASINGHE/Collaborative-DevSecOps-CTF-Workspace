import React from 'react';
import { Activity, TerminalSquare, Send, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

const mockUsers = [
  { id: 'usr-01', handle: 'zero_day', status: 'active', ip: '10.0.1.4', cpu: [20, 30, 45, 25, 60, 40, 20], net: [5, 10, 8, 15, 20, 10, 5], flags: 2 },
  { id: 'usr-02', handle: 'ghost_shell', status: 'warning', ip: '10.0.1.5', cpu: [80, 85, 90, 88, 92, 95, 98], net: [40, 50, 45, 60, 70, 85, 90], flags: 4 },
  { id: 'usr-03', handle: 'cipher_punk', status: 'idle', ip: '10.0.1.8', cpu: [5, 4, 6, 5, 4, 5, 5], net: [1, 2, 1, 1, 2, 1, 0], flags: 0 },
  { id: 'usr-04', handle: 'neo_matrix', status: 'active', ip: '10.0.1.12', cpu: [30, 35, 30, 40, 35, 30, 35], net: [10, 15, 10, 12, 15, 10, 12], flags: 1 },
  { id: 'usr-05', handle: 'sudo_root', status: 'offline', ip: '10.0.1.15', cpu: [0, 0, 0, 0, 0, 0, 0], net: [0, 0, 0, 0, 0, 0, 0], flags: 0 },
  { id: 'usr-06', handle: 'byte_me', status: 'active', ip: '10.0.1.18', cpu: [15, 20, 18, 15, 22, 25, 20], net: [30, 25, 20, 35, 40, 35, 30], flags: 3 },
];

const Sparkline = ({ data, color }: { data: number[], color: string }) => {
  const max = Math.max(...data, 100);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const points = data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - ((d - min) / range) * 100}`).join(' ');
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-14 h-4 opacity-80">
      <polyline points={points} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const OverwatchDashboard: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full max-w-6xl mx-auto pt-4 font-mono">
      {/* Header */}
      <div className="flex items-end justify-between mb-8 pb-4 border-b border-green-900/50 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-green-500 tracking-widest drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">Overwatch Dashboard</h2>
          <p className="text-[10px] text-green-700 mt-1 uppercase tracking-widest font-bold">Global Telemetry & Event Command</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-2xl font-bold text-green-500 leading-none drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">04</span>
            <span className="text-[9px] text-green-700 font-mono uppercase tracking-widest mt-1 font-bold">Active Nodes</span>
          </div>
          <div className="h-8 w-px bg-green-900/50"></div>
          <div className="flex flex-col items-end">
            <span className="text-2xl font-bold text-green-500 leading-none drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">10</span>
            <span className="text-[9px] text-green-700 font-mono uppercase tracking-widest mt-1 font-bold">Total Flags</span>
          </div>
        </div>
      </div>

      {/* Grid View */}
      <div className="flex-1 overflow-auto pr-2 custom-scroll">
        <div className="grid grid-cols-12 gap-4 pb-3 mb-2 text-[10px] font-mono uppercase tracking-widest text-green-700 font-bold pl-2 pr-4 border-b border-green-900/50">
          <div className="col-span-3">Operator</div>
          <div className="col-span-2">Node IP</div>
          <div className="col-span-2">CPU Load</div>
          <div className="col-span-2">Net Traffic</div>
          <div className="col-span-1 text-center">Flags</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        <div className="flex flex-col">
          {mockUsers.map(user => (
            <div key={user.id} className="grid grid-cols-12 gap-4 py-3 px-2 hover:bg-green-900/20 rounded-sm transition-colors items-center text-sm border-b border-green-900/20 last:border-0 group">
              <div className="col-span-3 font-mono text-green-500 font-bold group-hover:text-green-400 transition-colors">
                {user.handle}
              </div>
              <div className="col-span-2 font-mono text-xs text-green-600">
                {user.ip}
              </div>
              <div className="col-span-2 flex items-center">
                <Sparkline data={user.cpu} color={user.status === 'offline' ? '#003300' : '#00ff41'} />
                <span className="font-mono text-[10px] text-green-600 ml-3 w-8">{user.cpu[user.cpu.length-1]}%</span>
              </div>
              <div className="col-span-2 flex items-center">
                <Sparkline data={user.net} color={user.status === 'offline' ? '#003300' : '#00ff41'} />
                <span className="font-mono text-[10px] text-green-600 ml-3 w-8">{user.net[user.net.length-1]}%</span>
              </div>
              <div className="col-span-1 text-center font-mono text-xs text-green-500 font-bold">
                {user.flags}
              </div>
              <div className="col-span-2 flex items-center justify-end gap-2">
                {user.status === 'active' && <CheckCircle2 size={12} className="text-green-500 drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]" />}
                {user.status === 'warning' && <AlertTriangle size={12} className="text-amber-500 drop-shadow-[0_0_5px_rgba(245,158,11,0.8)]" />}
                {user.status === 'idle' && <Activity size={12} className="text-blue-500 drop-shadow-[0_0_5px_rgba(59,130,246,0.8)]" />}
                {user.status === 'offline' && <XCircle size={12} className="text-green-900" />}
                <span className="font-mono text-[10px] text-green-700 uppercase tracking-widest font-bold">{user.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global Broadcast Terminal */}
      <div className="shrink-0 mt-6 pt-6 border-t border-green-900/50">
        <div className="flex items-center gap-2 mb-3 text-green-700">
          <TerminalSquare size={14} />
          <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Global Broadcast & Inject</span>
        </div>
        <div className="flex bg-[#020502] border border-green-900/50 rounded-sm focus-within:border-green-500 transition-colors shadow-[0_0_10px_rgba(0,255,65,0.05)]">
          <div className="px-4 py-3 bg-[#001100] border-r border-green-900/50 flex items-center justify-center text-green-500 font-mono text-xs shrink-0 font-bold">
            root@overwatch:~#
          </div>
          <input 
            type="text" 
            className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none px-4 py-3 text-sm text-green-400 font-mono placeholder-green-900 uppercase tracking-wider" 
            placeholder="MSG: 'System reboot in 5m' or INJECT_FLAG: CTF{...}" 
          />
          <button className="px-6 py-3 bg-[#001100] text-green-500 font-mono text-[10px] uppercase tracking-widest hover:bg-green-900/30 hover:text-green-400 transition-colors border-l border-green-900/50 flex items-center gap-2 shrink-0 font-bold">
            <span>Transmit</span>
            <Send size={12} />
          </button>
        </div>
      </div>
    </div>
  );
};
