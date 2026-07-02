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
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto pt-4">
      {/* Header & Actions */}
      <div className="flex items-end justify-between mb-10 pb-4 border-b border-neutral-900 shrink-0">
        <div>
          <h2 className="text-xl font-light text-neutral-200 tracking-tight">Environments</h2>
          <p className="text-[10px] text-neutral-500 mt-1 font-mono uppercase tracking-widest">Isolated Sandbox Manager</p>
        </div>
        <button className="bg-neutral-200 text-black px-4 py-2 rounded-sm hover:bg-white transition-colors font-medium text-xs tracking-wide uppercase">
          [ + ] Deploy Sandbox
        </button>
      </div>

      {/* List View */}
      <div className="flex-1 overflow-auto pr-2">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 pb-3 mb-2 text-[10px] font-mono uppercase tracking-widest text-neutral-600 pl-2 pr-4">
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
                className="grid grid-cols-12 gap-4 py-3 px-2 hover:bg-neutral-900/40 rounded-sm transition-colors text-left text-sm cursor-pointer group items-center"
              >
                <div className="col-span-4 font-mono text-neutral-300 group-hover:text-neutral-100 transition-colors">
                  {sandbox.name}
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${sandbox.status === 'running' ? 'bg-emerald-500' : 'bg-neutral-700'}`}></span>
                  <span className="font-mono text-xs text-neutral-400 capitalize">{sandbox.status}</span>
                </div>
                <div className="col-span-3 font-mono text-xs text-neutral-400">
                  {sandbox.cpu} <span className="text-neutral-700 mx-1">/</span> {sandbox.ram}
                </div>
                <div className="col-span-3 font-mono text-xs text-neutral-400 text-right">
                  {sandbox.uptime}
                </div>
              </button>
              
              {/* Expandable Logs View */}
              {expandedRow === sandbox.id && (
                <div className="col-span-12 my-2 ml-4 pl-4 border-l border-neutral-800 py-3 bg-[#080808] rounded-sm mr-2">
                  <div className="font-mono text-[11px] text-neutral-500 flex flex-col gap-1.5 leading-relaxed">
                    {sandbox.logs.map((log, i) => (
                      <div key={i} className={log.includes('[!]') ? 'text-amber-500/80' : 'text-neutral-500'}>{log}</div>
                    ))}
                    {sandbox.status === 'running' && (
                      <div className="flex items-center gap-2 mt-2">
                        <span className="w-1.5 h-3 bg-neutral-500 animate-[pulse_1s_cubic-bezier(0.4,0,0.6,1)_infinite]"></span>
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
