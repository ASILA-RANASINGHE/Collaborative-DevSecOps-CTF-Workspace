import React, { useState, useEffect } from 'react';

const BOOT_LOGS = [
  "[OK] Initializing hardware abstraction layer...",
  "[OK] Mounting encrypted filesystems...",
  "[OK] Loading kernel modules...",
  "[OK] Establishing secure uplink...",
  "[OK] Verifying cryptographic signatures...",
  "[OK] Starting subsystem: TELEMETRY",
  "[OK] Starting subsystem: SANDBOX_MGR",
  "[!] WARNING: Unauthorized access attempt detected on port 22.",
  "[OK] Isolating threat... Threat neutralized.",
  "[OK] System ready."
];

export const BootSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      if (currentIndex < BOOT_LOGS.length) {
        setLogs(prev => [...prev, BOOT_LOGS[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => setIsReady(true), 500);
      }
    }, 150); // fast cinematic scroll

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isReady) {
      const timer = setTimeout(() => {
        onComplete();
      }, 800); // Hold on the final screen briefly
      return () => clearTimeout(timer);
    }
  }, [isReady, onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col justify-end p-8 font-mono text-sm shadow-[inset_0_0_100px_rgba(0,255,65,0.05)]">
      <div className="max-w-3xl w-full mx-auto flex flex-col gap-1 overflow-hidden">
        {logs.map((log, index) => (
          <div 
            key={index} 
            className={`${log.includes('[!]') ? 'text-amber-500 font-bold' : 'text-green-500'} animate-fade-in`}
          >
            <span className="opacity-50 mr-2">{new Date().toISOString().split('T')[1].slice(0, 8)}</span>
            {log}
          </div>
        ))}
        {!isReady && (
          <div className="flex items-center text-green-500 mt-2">
            <span className="opacity-50 mr-2">{new Date().toISOString().split('T')[1].slice(0, 8)}</span>
            <span>Awaiting system lock...</span>
            <span className="w-2 h-4 bg-green-500 ml-2 animate-[pulse_1s_cubic-bezier(0.4,0,0.6,1)_infinite]"></span>
          </div>
        )}
        {isReady && (
          <div className="mt-8 mb-4 border border-green-500/50 bg-green-900/20 p-4 text-center">
            <h1 className="text-2xl font-bold text-green-500 tracking-widest uppercase drop-shadow-[0_0_8px_rgba(0,255,65,0.8)]">
              UPLINK ESTABLISHED
            </h1>
            <p className="text-green-600 mt-2 text-[10px] tracking-widest uppercase">Welcome to the grid, Operator.</p>
          </div>
        )}
      </div>
    </div>
  );
};
