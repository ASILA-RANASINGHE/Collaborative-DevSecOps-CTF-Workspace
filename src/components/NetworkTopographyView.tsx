import React, { useState, useRef, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';

const INITIAL_NODES = [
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

const EDGES = [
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
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [draggingNode, setDraggingNode] = useState<string | null>(null);
  
  const svgRef = useRef<SVGSVGElement>(null);

  const handlePointerDown = (e: React.PointerEvent, id: string) => {
    e.stopPropagation();
    (e.target as Element).setPointerCapture(e.pointerId);
    setDraggingNode(id);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingNode || !svgRef.current) return;
    
    const svgRect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - svgRect.left;
    const y = e.clientY - svgRect.top;

    setNodes(prev => prev.map(node => 
      node.id === draggingNode ? { ...node, x, y } : node
    ));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (draggingNode) {
      (e.target as Element).releasePointerCapture(e.pointerId);
      setDraggingNode(null);
    }
  };

  return (
    <div className="flex flex-col h-full w-full pt-4 font-mono">
      {/* Header */}
      <div className="flex items-end justify-between mb-4 pb-4 border-b border-green-900/50 shrink-0 mx-6">
        <div>
          <h2 className="text-xl font-bold text-green-500 tracking-widest drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">Network Topography</h2>
          <p className="text-[10px] text-green-700 mt-1 uppercase tracking-widest font-bold">Architectural Blueprint Mapping (Interactive)</p>
        </div>
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-green-700 hover:text-green-400 transition-colors group">
            <Search size={14} className="group-hover:stroke-green-400" />
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Query</span>
          </button>
          <button className="flex items-center gap-2 text-green-700 hover:text-green-400 transition-colors group">
            <Filter size={14} className="group-hover:stroke-green-400" />
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Filter</span>
          </button>
        </div>
      </div>

      {/* Blueprint Canvas */}
      <div className="flex-1 relative overflow-hidden bg-[#000500] border border-green-900/50 mx-6 mb-6 rounded-sm group selection:bg-transparent shadow-[inset_0_0_50px_rgba(0,255,65,0.02)]">
        
        {/* Grid Background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50">
          <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#003300" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        </svg>

        {/* Nodes and Edges */}
        <svg 
          ref={svgRef}
          className="absolute inset-0 w-full h-full touch-none"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* Edges */}
          {EDGES.map((edge, i) => {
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
                stroke="#004400" 
                strokeWidth="1" 
                vectorEffect="non-scaling-stroke"
                className="transition-colors duration-75"
              />
            );
          })}
          
          {/* Nodes */}
          {nodes.map(node => {
            const isCompromised = node.status === 'compromised';
            const isHighTraffic = node.status === 'high-traffic';
            const isDragging = draggingNode === node.id;
            
            // Cyber-Noir hacking styling
            let strokeColor = '#00ff41'; // Standard hacker green
            let animationClass = '';
            
            if (isCompromised) {
              strokeColor = '#e11d48'; // stark crimson
              animationClass = isDragging ? '' : 'animate-[pulse_3s_cubic-bezier(0.4,0,0.6,1)_infinite]';
            } else if (isHighTraffic) {
              strokeColor = '#f59e0b'; // amber
              animationClass = isDragging ? '' : 'animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]';
            }

            return (
              <g 
                key={node.id} 
                className={`cursor-move ${isDragging ? 'opacity-80 drop-shadow-[0_0_10px_rgba(0,255,65,0.8)]' : 'transition-all duration-75'}`}
                onPointerDown={(e) => handlePointerDown(e, node.id)}
              >
                {/* Interaction hit area */}
                <circle cx={node.x} cy={node.y} r="24" fill="transparent" />
                
                {/* Node Box */}
                <rect 
                  x={node.x - 4} 
                  y={node.y - 4} 
                  width="8" 
                  height="8" 
                  fill="#000" 
                  stroke={strokeColor} 
                  strokeWidth={isDragging ? "2" : "1"} 
                  className={animationClass}
                />
                
                {/* Label */}
                <text 
                  x={node.x + 12} 
                  y={node.y + 3} 
                  className={`font-mono text-[10px] uppercase tracking-widest transition-colors duration-300 font-bold pointer-events-none ${isDragging ? 'fill-green-400' : 'fill-green-700'}`}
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
        <div className="absolute bottom-6 left-6 flex flex-col gap-2.5 font-mono text-[9px] uppercase tracking-widest text-green-700 font-bold bg-[#001100]/80 p-3 border border-green-900/50 backdrop-blur-sm pointer-events-none">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 border border-[#00ff41] bg-black"></div>
            <span>Standard Node</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 border border-[#f59e0b] bg-black animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
            <span className="text-amber-600">High Traffic / Load</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 border border-[#e11d48] bg-black animate-[pulse_3s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
            <span className="text-rose-700">Compromised / Alert</span>
          </div>
        </div>
      </div>
    </div>
  );
};
