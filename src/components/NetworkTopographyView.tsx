import React from 'react';
import { Search, Filter } from 'lucide-react';

const nodes = [
  { id: 'gw-1', x: 150, y: 150, label: 'ENTRY-GATEWAY', status: 'normal' },
  { id: 'auth-1', x: 350, y: 150, label: 'AUTH-SERVICE', status: 'normal' },
  { id: 'api-1', x: 250, y: 300, label: 'API-CORE', status: 'high-traffic' },
  { id: 'db-1', x: 450, y: 300, label: 'SECURE-DB', status: 'normal' },
  { id: 'vuln-1', x: 150, y: 450, label: 'SANDBOX-ALPHA', status: 'compromised' },
  { id: 'vuln-2', x: 350, y: 450, label: 'SANDBOX-BETA', status: 'normal' },
  { id: 'ext-1', x: 600, y: 200, label: 'EXTERNAL-RELAY', status: 'normal' },
  { id: 'log-1', x: 600, y: 400, label: 'AUDIT-LOG', status: 'normal' },
  { id: 'mon-1', x: 750, y: 300, label: 'TELEMETRY-NODE', status: 'normal' },
];

const edges = [
  { source: 'gw-1', target: 'auth-1' },
  { source: 'gw-1', target: 'api-1' },
  { source: 'auth-1', target: 'api-1' },
  { source: 'api-1', target: 'db-1' },
  { source: 'api-1', target: 'vuln-1' },
  { source: 'api-1', target: 'vuln-2' },
  { source: 'api-1', target: 'ext-1' },
  { source: 'db-1', target: 'log-1' },
  { source: 'ext-1', target: 'log-1' },
  { source: 'ext-1', target: 'mon-1' },
  { source: 'log-1', target: 'mon-1' },
];

export const NetworkTopographyView: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full pt-4">
      {/* Header */}
      <div className="flex items-end justify-between mb-4 pb-4 border-b border-neutral-900 shrink-0 mx-6">
        <div>
          <h2 className="text-xl font-light text-neutral-200 tracking-tight">Network Topography</h2>
          <p className="text-[10px] text-neutral-500 mt-1 font-mono uppercase tracking-widest">Architectural Blueprint Mapping</p>
        </div>
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-neutral-500 hover:text-neutral-300 transition-colors group">
            <Search size={14} className="group-hover:stroke-neutral-300" />
            <span className="font-mono text-[9px] uppercase tracking-widest">Query</span>
          </button>
          <button className="flex items-center gap-2 text-neutral-500 hover:text-neutral-300 transition-colors group">
            <Filter size={14} className="group-hover:stroke-neutral-300" />
            <span className="font-mono text-[9px] uppercase tracking-widest">Filter</span>
          </button>
        </div>
      </div>

      {/* Blueprint Canvas */}
      <div className="flex-1 relative overflow-hidden bg-black border border-neutral-900 mx-6 mb-6 rounded-sm group selection:bg-transparent">
        
        {/* Grid Background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#111" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        </svg>

        {/* Nodes and Edges */}
        <svg className="absolute inset-0 w-full h-full">
          {/* Edges */}
          {edges.map((edge, i) => {
            const source = nodes.find(n => n.id === edge.source);
            const target = nodes.find(n => n.id === edge.target);
            if (!source || !target) return null;
            return (
              <line 
                key={i}
                x1={source.x} 
                y1={source.y} 
                x2={target.x} 
                y2={target.y} 
                stroke="#222" 
                strokeWidth="1" 
                vectorEffect="non-scaling-stroke"
                className="transition-colors duration-1000"
              />
            );
          })}
          
          {/* Nodes */}
          {nodes.map(node => {
            const isCompromised = node.status === 'compromised';
            const isHighTraffic = node.status === 'high-traffic';
            
            // Cyber-Noir styling: stark, minimal color, breathing animation.
            let strokeColor = '#555';
            let animationClass = '';
            
            if (isCompromised) {
              strokeColor = '#e11d48'; // stark crimson
              animationClass = 'animate-[pulse_3s_cubic-bezier(0.4,0,0.6,1)_infinite]';
            } else if (isHighTraffic) {
              strokeColor = '#f59e0b'; // amber
              animationClass = 'animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]';
            }

            return (
              <g key={node.id} className="cursor-crosshair">
                {/* Interaction hit area */}
                <circle cx={node.x} cy={node.y} r="20" fill="transparent" />
                
                {/* Node Box */}
                <rect 
                  x={node.x - 3.5} 
                  y={node.y - 3.5} 
                  width="7" 
                  height="7" 
                  fill="#000" 
                  stroke={strokeColor} 
                  strokeWidth="1" 
                  className={animationClass}
                />
                
                {/* Label */}
                <text 
                  x={node.x + 10} 
                  y={node.y + 3} 
                  className="font-mono text-[9px] uppercase tracking-widest fill-neutral-600 transition-colors duration-300"
                >
                  {node.label}
                </text>
                
                {/* Inner detail single pixel */}
                <rect 
                  x={node.x - 0.5} 
                  y={node.y - 0.5} 
                  width="1" 
                  height="1" 
                  fill={strokeColor} 
                  className={animationClass}
                />
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-2.5 font-mono text-[9px] uppercase tracking-widest text-neutral-600">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 border border-[#555] bg-black"></div>
            <span>Standard Node</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 border border-[#f59e0b] bg-black animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
            <span>High Traffic / Load</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 border border-[#e11d48] bg-black animate-[pulse_3s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
            <span>Compromised / Alert</span>
          </div>
        </div>
      </div>
    </div>
  );
};
