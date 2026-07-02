import React from 'react';
import { UploadCloud, Bot, User, CheckCircle2, Send, Terminal } from 'lucide-react';

export const RAGAssistantView: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto pt-4 font-mono">
      {/* Top Header & Context Badge */}
      <div className="flex items-end justify-between mb-6 pb-4 border-b border-green-900/50 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-green-500 tracking-widest drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]">RAG Assistant</h2>
          <p className="text-[10px] text-green-700 mt-1 font-mono uppercase tracking-widest">Context-Aware Advisory Node</p>
        </div>
        <div className="flex items-center gap-2 bg-green-900/20 border border-green-900/50 px-3 py-1.5 rounded-sm shadow-[inset_0_0_10px_rgba(0,255,65,0.1)]">
          <CheckCircle2 size={12} className="text-green-500 shadow-[0_0_5px_rgba(0,255,65,0.8)]" />
          <span className="text-[10px] text-green-400 font-mono uppercase tracking-widest font-bold">Context Active</span>
        </div>
      </div>

      {/* Drag & Drop Zone */}
      <div className="shrink-0 mb-8 flex flex-col items-center justify-center p-6 border border-dashed border-green-900/50 rounded-sm bg-[#020502] hover:bg-green-900/20 hover:border-green-500/50 transition-all cursor-pointer group shadow-[inset_0_0_20px_rgba(0,255,65,0.02)]">
        <UploadCloud size={20} className="text-green-700 group-hover:text-green-500 mb-3 transition-colors drop-shadow-[0_0_2px_rgba(0,255,65,0)] group-hover:drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]" />
        <span className="text-xs text-green-600 group-hover:text-green-400 font-bold tracking-widest uppercase">Sync Framework Docs / Codebase Specs</span>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-auto pr-4 flex flex-col gap-8 mb-6 pb-4 custom-scroll">
        
        {/* User Message */}
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-2 text-green-600 mb-1 px-1">
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold">User</span>
            <User size={12} />
          </div>
          <div className="bg-[#020502] border border-green-900/50 text-green-400 text-sm py-3 px-4 rounded-sm rounded-tr-none max-w-[85%] leading-relaxed shadow-[0_0_10px_rgba(0,255,65,0.05)]">
            &gt; How do I securely configure the Nginx reverse proxy to prevent basic slowloris attacks in this environment?
          </div>
        </div>

        {/* Assistant Message */}
        <div className="flex flex-col items-start gap-1.5">
          <div className="flex items-center gap-2 text-green-500 mb-1 px-1 drop-shadow-[0_0_2px_rgba(0,255,65,0.8)]">
            <Bot size={12} />
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Assistant</span>
          </div>
          <div className="bg-transparent border border-green-900/40 text-green-500 text-sm py-4 px-5 rounded-sm rounded-tl-none max-w-[95%] leading-relaxed shadow-[inset_0_0_20px_rgba(0,255,65,0.02)]">
            <p className="mb-4 text-green-400">
              To mitigate Slowloris attacks, you need to restrict how long Nginx will wait for headers and body data, and limit the number of connections per IP. Based on your uploaded architecture specs, here is the recommended configuration snippet for <code className="text-[11px] text-green-300 bg-[#001100] px-1.5 py-0.5 rounded-sm border border-green-900/50">nginx.conf</code>:
            </p>
            
            <div className="bg-black border border-green-900/50 rounded-sm overflow-hidden my-5 shadow-[0_0_10px_rgba(0,255,65,0.05)]">
              <div className="bg-[#001100] px-4 py-2 border-b border-green-900/50 flex items-center gap-2">
                <Terminal size={12} className="text-green-500" />
                <span className="text-[10px] font-mono text-green-500 uppercase tracking-wider font-bold">nginx.conf</span>
              </div>
              <pre className="p-4 overflow-x-auto">
                <code className="text-xs font-mono text-green-400 leading-relaxed block">
                  <span className="text-green-700">http {'{'}</span><br/>
                  {'  '}<span className="text-green-300 font-bold">limit_req_zone</span> $binary_remote_addr zone=one:10m rate=1r/s;<br/>
                  {'  '}<span className="text-green-300 font-bold">limit_conn_zone</span> $binary_remote_addr zone=addr:10m;<br/>
                  <br/>
                  {'  '}<span className="text-green-700">server {'{'}</span><br/>
                  {'    '}<span className="text-green-300 font-bold">client_body_timeout</span> 5s;<br/>
                  {'    '}<span className="text-green-300 font-bold">client_header_timeout</span> 5s;<br/>
                  {'    '}<span className="text-green-300 font-bold">keepalive_timeout</span> 5s;<br/>
                  {'    '}<span className="text-green-300 font-bold">send_timeout</span> 10s;<br/>
                  {'  '}<span className="text-green-700">{'}'}</span><br/>
                  <span className="text-green-700">{'}'}</span>
                </code>
              </pre>
            </div>
            
            <p className="text-green-600 font-mono text-xs">
              &gt; This sets aggressive timeouts which force slow connections to drop, freeing up worker connections. 
            </p>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="shrink-0 relative mt-auto border-t border-green-900/50 pt-4">
        <textarea 
          placeholder="> AWAITING INPUT..." 
          className="w-full bg-black border border-green-900/50 rounded-sm py-3.5 pl-4 pr-12 text-sm text-green-400 placeholder-green-900 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 resize-none overflow-hidden block transition-colors font-mono uppercase tracking-widest shadow-[inset_0_0_10px_rgba(0,255,65,0.05)]"
          rows={1}
          style={{ minHeight: '48px' }}
        ></textarea>
        <button className="absolute right-3 top-1/2 -translate-y-1/2 translate-y-1 text-green-700 hover:text-green-400 transition-colors p-1.5 bg-[#001100] border border-green-900/50 rounded-sm hover:border-green-500 hover:shadow-[0_0_10px_rgba(0,255,65,0.3)]">
          <Send size={14} />
        </button>
      </div>
    </div>
  );
};
