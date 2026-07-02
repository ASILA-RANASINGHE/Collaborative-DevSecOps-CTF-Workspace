import React, { useState } from 'react';
import { Flag, Trophy, Target, Send, ChevronRight, Activity } from 'lucide-react';

const TEAM_SCORES = [
  { name: 'Red Team (Attackers)', score: 1450, color: 'text-rose-500', barColor: 'bg-rose-500', captures: 14 },
  { name: 'Blue Team (Defenders)', score: 980, color: 'text-blue-500', barColor: 'bg-blue-500', captures: 8 },
];

const RECENT_ACTIVITY = [
  { time: '14:22:05', team: 'RED', action: 'Captured Flag: SQLi_Auth_Bypass', points: '+100' },
  { time: '14:15:30', team: 'BLUE', action: 'Patched Vulnerability: Nginx_Slowloris', points: '+50' },
  { time: '13:58:12', team: 'RED', action: 'Root Compromise: Sandbox-Alpha', points: '+300' },
  { time: '13:45:00', team: 'BLUE', action: 'Detected Anomaly: Port Scan', points: '+20' },
  { time: '13:10:44', team: 'RED', action: 'Captured Flag: Exposed_Git_Config', points: '+50' },
];

export const ScoreboardView: React.FC = () => {
  const [flagInput, setFlagInput] = useState('');
  const [submissionState, setSubmissionState] = useState<'idle' | 'validating' | 'success' | 'failed'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!flagInput.trim()) return;
    
    setSubmissionState('validating');
    
    // Simulate validation
    setTimeout(() => {
      if (flagInput.startsWith('CTF{') && flagInput.endsWith('}')) {
        setSubmissionState('success');
      } else {
        setSubmissionState('failed');
      }
      
      setTimeout(() => {
        setSubmissionState('idle');
        if (flagInput.startsWith('CTF{') && flagInput.endsWith('}')) {
          setFlagInput('');
        }
      }, 3000);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto pt-4 font-mono overflow-y-auto custom-scroll pr-4 pb-12">
      {/* Header */}
      <div className="flex items-end justify-between mb-8 pb-4 border-b border-green-900/50 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-green-500 tracking-widest drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">Live Scoreboard</h2>
          <p className="text-[10px] text-green-700 mt-1 uppercase tracking-widest font-bold">Wargames Telemetry & Flag Submission</p>
        </div>
        <div className="flex items-center gap-2 bg-[#001100] border border-green-900/50 px-3 py-1.5 rounded-sm shadow-[0_0_10px_rgba(0,255,65,0.05)]">
          <Trophy size={14} className="text-amber-500 drop-shadow-[0_0_5px_rgba(245,158,11,0.8)]" />
          <span className="text-[10px] text-amber-500 uppercase tracking-widest font-bold">Operation Midnight Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Submission & Activity */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Flag Submission Terminal */}
          <div className="bg-[#020502] border border-green-900/50 rounded-sm overflow-hidden shadow-[0_0_20px_rgba(0,255,65,0.02)]">
            <div className="bg-[#001100] px-4 py-3 border-b border-green-900/50 flex items-center gap-2">
              <Flag size={14} className="text-green-500" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-green-500">Flag Submission Engine</h3>
            </div>
            
            <div className="p-6 bg-black flex flex-col gap-4">
              <p className="text-[10px] text-green-700 uppercase tracking-widest leading-relaxed">
                Enter captured flags to claim objective points for your team. Valid format: CTF{'{'}...{'}'}
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-2 relative">
                <div className={`flex border rounded-sm transition-colors ${
                  submissionState === 'success' ? 'border-green-500 bg-green-900/20 shadow-[0_0_15px_rgba(0,255,65,0.3)]' :
                  submissionState === 'failed' ? 'border-rose-600 bg-rose-950/20 shadow-[0_0_15px_rgba(225,29,72,0.3)]' :
                  'border-green-900/50 bg-[#020502] focus-within:border-green-500'
                }`}>
                  <div className="px-4 py-4 flex items-center justify-center text-green-700 shrink-0">
                    <ChevronRight size={16} />
                  </div>
                  <input 
                    type="text" 
                    value={flagInput}
                    onChange={(e) => setFlagInput(e.target.value)}
                    disabled={submissionState !== 'idle'}
                    placeholder="> AWAITING FLAG INPUT..."
                    className={`flex-1 bg-transparent border-none focus:ring-0 focus:outline-none py-4 text-sm font-bold tracking-widest uppercase disabled:opacity-50 ${
                      submissionState === 'failed' ? 'text-rose-500' : 'text-green-400 placeholder-green-900'
                    }`}
                  />
                  <button 
                    type="submit"
                    disabled={submissionState !== 'idle' || !flagInput}
                    className="px-6 py-4 bg-[#001100] border-l border-green-900/50 text-green-600 hover:text-green-400 hover:bg-green-900/30 transition-colors disabled:opacity-50 disabled:hover:bg-[#001100]"
                  >
                    {submissionState === 'validating' ? (
                      <Activity size={16} className="animate-pulse" />
                    ) : (
                      <Send size={16} />
                    )}
                  </button>
                </div>
                
                {/* Feedback Message */}
                <div className="h-6">
                  {submissionState === 'validating' && <span className="text-[10px] text-amber-500 uppercase tracking-widest font-bold animate-pulse">Validating cryptographic signature...</span>}
                  {submissionState === 'success' && <span className="text-[10px] text-green-500 uppercase tracking-widest font-bold">Flag Accepted. +100 Points Awarded.</span>}
                  {submissionState === 'failed' && <span className="text-[10px] text-rose-500 uppercase tracking-widest font-bold">Invalid Flag Format or Hash Mismatch.</span>}
                </div>
              </form>
            </div>
          </div>

          {/* Recent Activity Log */}
          <div className="bg-[#020502] border border-green-900/40 rounded-sm flex flex-col shadow-[0_0_20px_rgba(0,255,65,0.02)]">
            <div className="bg-[#001100] px-4 py-3 border-b border-green-900/30 flex items-center gap-2">
              <Activity size={14} className="text-green-600" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-green-600">Activity Log</h3>
            </div>
            <div className="p-2 flex flex-col">
              {RECENT_ACTIVITY.map((log, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-green-900/20 last:border-0 hover:bg-green-900/10 transition-colors">
                  <span className="text-[10px] text-green-800 shrink-0">{log.time}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-widest shrink-0 w-12 ${log.team === 'RED' ? 'text-rose-600' : 'text-blue-600'}`}>[{log.team}]</span>
                  <span className="text-xs text-green-500 flex-1 truncate">{log.action}</span>
                  <span className="text-[10px] font-bold text-amber-500 shrink-0">{log.points}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Leaderboard */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-green-700 mb-2 border-b border-green-900/30 pb-2">
            <Target size={14} />
            <span className="text-xs uppercase tracking-widest font-bold">Global Standings</span>
          </div>
          
          <div className="flex flex-col gap-6 bg-[#020502] border border-green-900/40 p-6 rounded-sm shadow-[0_0_20px_rgba(0,255,65,0.02)]">
            {TEAM_SCORES.map((team, idx) => (
              <div key={idx} className="flex flex-col gap-3">
                <div className="flex items-end justify-between">
                  <div>
                    <h4 className={`text-sm font-bold uppercase tracking-widest ${team.color} drop-shadow-[0_0_5px_currentcolor]`}>{team.name}</h4>
                    <span className="text-[9px] text-green-700 uppercase tracking-widest">{team.captures} Captures</span>
                  </div>
                  <span className="text-2xl font-bold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{team.score}</span>
                </div>
                
                {/* Progress Bar */}
                <div className="h-2 w-full bg-black border border-green-900/50 rounded-full overflow-hidden relative">
                  <div 
                    className={`absolute top-0 left-0 h-full ${team.barColor} transition-all duration-1000`}
                    style={{ width: `${(team.score / 2000) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
