import React, { useState } from 'react';

type Sandbox = {
  id: string;
  name: string;
  status: 'running' | 'stopped';
  cpu: string;
  ram: string;
  uptime: string;
  logs: string[];
}

const mockSandboxes: Sandbox[] = [
  {
    id: 'sbx-1',
    name: 'vuln-web-target',
    status: 'running',
    cpu: '1.2%',
    ram: '142MB',
    uptime: '14h 22m',
    logs: [
      '[+] Initializing container environment...',
      '[+] Pulling latest vulnerability patches... skipped',
      '[+] Starting Nginx service... OK',
      '[+] Exposing port 80 to isolated network... OK',
      '[!] Warning: Unauthenticated access enabled on port 80',
      '[+] Sandbox ready.'
    ]
  },
  {
    id: 'sbx-2',
    name: 'sql-inject-lab',
    status: 'stopped',
    cpu: '0.0%',
    ram: '0MB',
    uptime: '-',
    logs: [
      '[+] Received stop signal (SIGTERM)',
      '[+] Saving state snapshot...',
      '[+] Stopping MySQL service... OK',
      '[+] Container halted.'
    ]
  },
  {
    id: 'sbx-3',
    name: 'kali-attacker-node',
    status: 'running',
    cpu: '4.5%',
    ram: '1.2GB',
    uptime: '2d 4h',
    logs: [
      '[+] Booting Kali Linux subsystem...',
      '[+] Metasploit RPC server starting...',
      '[+] Network interfaces attached to target-net',
      '[+] System ready.'
    ]
  }
];

export const EnvironmentsView: React.FC = () => {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setExpandedRow(prev => prev === id ? null : id);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto pt-4 font-mono">
      {/* Header & Actions */}
      <div className="flex items-end justify-between mb-10 pb-4 border-b border-green-900/50 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-green-500 tracking-widest drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">Environments</h2>
          <p className="text-[10px] text-green-700 mt-1 font-mono uppercase tracking-widest">Isolated Sandbox Manager</p>
        </div>
        <button className="bg-[#001100] border border-green-900/50 text-green-500 px-4 py-2 rounded-sm hover:bg-green-900/30 hover:border-green-500 transition-colors font-bold text-xs tracking-wide uppercase shadow-[0_0_10px_rgba(0,255,65,0.1)]">
          [ + ] Deploy Sandbox
        </button>
      </div>

      {/* List View */}
      <div className="flex-1 overflow-auto pr-2 custom-scroll">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 pb-3 mb-2 text-[10px] font-mono uppercase tracking-widest text-green-700 font-bold pl-2 pr-4">
          <div className="col-span-4">Container Name</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3">CPU / RAM</div>
          <div className="col-span-3 text-right">Uptime</div>
        </div>

        {/* Table Body */}
        <div className="flex flex-col gap-1">
          {mockSandboxes.map(sandbox => (
            <div key={sandbox.id} className="flex flex-col">
              <button 
                onClick={() => toggleRow(sandbox.id)}
                className="grid grid-cols-12 gap-4 py-3 px-2 hover:bg-green-900/20 hover:border-green-900/50 border border-transparent rounded-sm transition-colors text-left text-sm cursor-pointer group items-center"
              >
                <div className="col-span-4 font-mono text-green-500 font-bold group-hover:text-green-400 transition-colors">
                  {sandbox.name}
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${sandbox.status === 'running' ? 'bg-green-500 shadow-[0_0_5px_rgba(0,255,65,0.8)]' : 'bg-red-700'}`}></span>
                  <span className={`font-mono text-xs uppercase tracking-widest font-bold ${sandbox.status === 'running' ? 'text-green-500' : 'text-red-700'}`}>{sandbox.status}</span>
                </div>
                <div className="col-span-3 font-mono text-xs text-green-600">
                  {sandbox.cpu} <span className="text-green-900 mx-1">/</span> {sandbox.ram}
                </div>
                <div className="col-span-3 font-mono text-xs text-green-700 text-right">
                  {sandbox.uptime}
                </div>
              </button>
              
              {/* Expandable Logs View */}
              {expandedRow === sandbox.id && (
                <div className="col-span-12 my-2 ml-4 pl-4 border-l border-green-900/50 py-3 bg-[#020502] rounded-sm mr-2 shadow-[inset_0_0_10px_rgba(0,255,65,0.02)]">
                  <div className="font-mono text-[11px] text-green-600 flex flex-col gap-1.5 leading-relaxed">
                    {sandbox.logs.map((log, i) => (
                      <div key={i} className={log.includes('[!]') ? 'text-amber-500 font-bold' : 'text-green-600'}>{log}</div>
                    ))}
                    {sandbox.status === 'running' && (
                      <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-3 bg-green-500 animate-[pulse_1s_cubic-bezier(0.4,0,0.6,1)_infinite] shadow-[0_0_5px_rgba(0,255,65,0.8)]"></span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
