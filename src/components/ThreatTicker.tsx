import React, { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';

const MOCK_EVENTS = [
  "[SYS] Connection established from 10.0.1.4",
  "[CTF] Flag captured by operator: zero_day",
  "[ALERT] Failed SSH login attempt on Target-Alpha",
  "[NET] Anomalous traffic spike detected on port 443",
  "[SYS] Sandbox 'sql-inject-lab' state saved and stopped",
  "[CTF] New objective unlocked: 'Operation Midnight'",
  "[ALERT] Unauthorized reverse shell payload detected",
  "[SYS] Node 'TELEMETRY-NODE' reporting high CPU load",
  "[NET] BGP routing table update successful",
];

export const ThreatTicker: React.FC = () => {
  const [tickerText, setTickerText] = useState("");

  useEffect(() => {
    // Generate a long repeating string for the marquee
    const text = MOCK_EVENTS.join("  |  ") + "  |  " + MOCK_EVENTS.join("  |  ");
    setTickerText(text);
  }, []);

  return (
    <div className="h-6 w-full bg-[#001100] border-t border-green-900/50 flex items-center overflow-hidden shrink-0 z-50 absolute bottom-0 left-0">
      <div className="px-3 py-1 bg-green-900/80 border-r border-green-900 flex items-center gap-2 shrink-0 h-full z-10 shadow-[2px_0_10px_rgba(0,0,0,0.5)]">
        <Activity size={12} className="text-green-400 animate-pulse" />
        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-green-400">Live Feed</span>
      </div>
      
      {/* Marquee Container */}
      <div className="flex-1 overflow-hidden relative h-full">
        <div className="absolute whitespace-nowrap animate-marquee h-full flex items-center">
          <span className="font-mono text-[10px] text-green-600 tracking-wider">
            {tickerText}
          </span>
        </div>
      </div>
    </div>
  );
};
