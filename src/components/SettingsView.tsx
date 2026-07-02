import React, { useState, useEffect } from 'react';
import { Key, Shield, Network, Monitor, AlertOctagon, Fingerprint, RefreshCcw } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [role, setRole] = useState<'RED' | 'BLUE'>('RED');
  const [scanlines, setScanlines] = useState(true);
  const [mac, setMac] = useState('00:1A:2B:3C:4D:5E');

  useEffect(() => {
    if (scanlines) {
      document.body.classList.remove('disable-scanlines');
    } else {
      document.body.classList.add('disable-scanlines');
    }
  }, [scanlines]);

  const randomizeMac = () => {
    const hex = () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase();
    setMac(`${hex()}:${hex()}:${hex()}:${hex()}:${hex()}:${hex()}`);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto pt-4 font-mono overflow-y-auto custom-scroll pr-4">
      <div className="flex items-end justify-between mb-8 pb-4 border-b border-green-900/50 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-green-500 tracking-widest drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">System Configuration</h2>
          <p className="text-[10px] text-green-700 mt-1 uppercase tracking-widest">Global Matrix Overrides</p>
        </div>
        <div className="flex items-center gap-2 bg-green-900/20 border border-green-900/50 px-3 py-1.5 rounded-sm">
          <Fingerprint size={14} className="text-green-500" />
          <span className="text-[10px] text-green-400 uppercase tracking-widest font-bold">Root Access</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10">
        
        {/* Cryptographic Identity */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-green-700 mb-2 border-b border-green-900/30 pb-2">
            <Key size={14} />
            <span className="text-xs uppercase tracking-widest font-bold">Cryptographic Identity</span>
          </div>
          
          <div className="bg-[#020502] border border-green-900/40 p-4 rounded-sm flex flex-col gap-4 shadow-[0_0_20px_rgba(0,255,65,0.02)]">
            <div>
              <label className="text-[10px] text-green-700 uppercase tracking-widest block mb-2 font-bold">Operational Role</label>
              <div className="flex gap-2">
                <button 
                  onClick={() => setRole('RED')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest transition-colors border ${role === 'RED' ? 'bg-rose-950/40 text-rose-500 border-rose-900 shadow-[0_0_10px_rgba(225,29,72,0.2)]' : 'bg-transparent text-green-800 border-green-900/40 hover:border-green-900/80 hover:text-green-600'}`}
                >
                  Red Team
                </button>
                <button 
                  onClick={() => setRole('BLUE')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest transition-colors border ${role === 'BLUE' ? 'bg-blue-950/40 text-blue-400 border-blue-900 shadow-[0_0_10px_rgba(96,165,250,0.2)]' : 'bg-transparent text-green-800 border-green-900/40 hover:border-green-900/80 hover:text-green-600'}`}
                >
                  Blue Team
                </button>
              </div>
            </div>
            <div>
              <label className="text-[10px] text-green-700 uppercase tracking-widest block mb-2 font-bold">Active SSH Fingerprint</label>
              <div className="bg-black border border-green-900/50 px-3 py-2 text-[10px] text-green-600 break-all leading-relaxed shadow-[inset_0_0_10px_rgba(0,255,65,0.05)]">
                SHA256: 7b3a99c8f123d4e5a6789b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0 (Ed25519) <br/>
                Signed by: Root CA
              </div>
            </div>
          </div>
        </div>

        {/* Network & Proxy Routing */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-green-700 mb-2 border-b border-green-900/30 pb-2">
            <Network size={14} />
            <span className="text-xs uppercase tracking-widest font-bold">Network Routing</span>
          </div>
          
          <div className="bg-[#020502] border border-green-900/40 p-4 rounded-sm flex flex-col gap-4 shadow-[0_0_20px_rgba(0,255,65,0.02)]">
            <div>
              <label className="text-[10px] text-green-700 uppercase tracking-widest block mb-2 font-bold">VPN Tunnel Override</label>
              <select className="w-full bg-black border border-green-900/50 text-green-500 text-xs px-3 py-2.5 outline-none focus:border-green-500 transition-colors shadow-[inset_0_0_10px_rgba(0,255,65,0.05)]">
                <option>HTB_Gateway_01</option>
                <option>Internal_Lab_VPN</option>
                <option>Onion_Routing_Mesh</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] text-green-700 uppercase tracking-widest block mb-2 font-bold">Spoofed MAC Address</label>
              <div className="flex items-center bg-black border border-green-900/50 px-3 py-2 shadow-[inset_0_0_10px_rgba(0,255,65,0.05)]">
                <span className="text-xs text-green-500 flex-1">{mac}</span>
                <button onClick={randomizeMac} className="text-green-700 hover:text-green-400 transition-colors bg-[#020502] p-1 border border-green-900/50 rounded-sm">
                  <RefreshCcw size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Overrides */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-green-700 mb-2 border-b border-green-900/30 pb-2">
            <Monitor size={14} />
            <span className="text-xs uppercase tracking-widest font-bold">Visual Overrides</span>
          </div>
          
          <div className="bg-[#020502] border border-green-900/40 p-4 rounded-sm flex flex-col gap-4 shadow-[0_0_20px_rgba(0,255,65,0.02)]">
            <div className="flex items-center justify-between p-2 border border-green-900/30 bg-black">
              <div>
                <span className="text-xs text-green-500 block font-bold tracking-widest">CRT Scanlines</span>
                <span className="text-[9px] text-green-800 uppercase tracking-widest">Hardware emulation FX</span>
              </div>
              <button 
                onClick={() => setScanlines(!scanlines)}
                className={`w-10 h-5 border rounded-full flex items-center px-0.5 transition-colors ${scanlines ? 'border-green-500 bg-green-900/30 justify-end' : 'border-green-900 bg-black justify-start'}`}
              >
                <div className={`w-3 h-3 rounded-full ${scanlines ? 'bg-green-500 drop-shadow-[0_0_5px_rgba(0,255,65,1)]' : 'bg-green-900'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Kill Switch */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-rose-900 mb-2 border-b border-rose-950 pb-2">
            <AlertOctagon size={14} />
            <span className="text-xs uppercase tracking-widest font-bold text-rose-800">Emergency Wipe</span>
          </div>
          
          <div className="bg-[#0a0000] border border-rose-950 p-4 rounded-sm flex flex-col gap-4 shadow-[inset_0_0_20px_rgba(225,29,72,0.05)]">
            <p className="text-[10px] text-rose-800 leading-relaxed uppercase tracking-widest font-bold">
              WARNING: Executing order 66 will dump all active sandbox states and flush local bash history. This action cannot be reversed.
            </p>
            <button className="bg-black border border-rose-900 text-rose-500 hover:bg-rose-950 hover:text-rose-400 py-3 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 group shadow-[0_0_10px_rgba(225,29,72,0.1)]">
              <Shield size={14} className="group-hover:animate-pulse" />
              Flush System State
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
