import React from 'react';
import { UploadCloud, Bot, User, CheckCircle2, Send, Terminal } from 'lucide-react';

export const RAGAssistantView: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto pt-4">
      {/* Top Header & Context Badge */}
      <div className="flex items-end justify-between mb-6 pb-4 border-b border-neutral-900 shrink-0">
        <div>
          <h2 className="text-xl font-light text-neutral-200 tracking-tight">RAG Assistant</h2>
          <p className="text-[10px] text-neutral-500 mt-1 font-mono uppercase tracking-widest">Context-Aware Advisory Node</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-950/10 border border-emerald-900/30 px-3 py-1.5 rounded-sm">
          <CheckCircle2 size={12} className="text-emerald-500" />
          <span className="text-[10px] text-emerald-500/80 font-mono uppercase tracking-widest">Context Active</span>
        </div>
      </div>

      {/* Drag & Drop Zone */}
      <div className="shrink-0 mb-8 flex flex-col items-center justify-center p-6 border border-dashed border-neutral-800 rounded-sm bg-neutral-950/30 hover:bg-neutral-900/40 hover:border-neutral-700 transition-all cursor-pointer group">
        <UploadCloud size={20} className="text-neutral-600 group-hover:text-neutral-400 mb-3 transition-colors" />
        <span className="text-xs text-neutral-500 group-hover:text-neutral-300 font-medium tracking-wide">Sync Framework Docs / Codebase Specs</span>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-auto pr-4 flex flex-col gap-8 mb-6 pb-4">
        
        {/* User Message */}
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-2 text-neutral-500 mb-1 px-1">
            <span className="text-[10px] font-mono uppercase tracking-widest">User</span>
            <User size={12} />
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800/50 text-neutral-200 text-sm py-3 px-4 rounded-sm rounded-tr-none max-w-[85%] leading-relaxed">
            How do I securely configure the Nginx reverse proxy to prevent basic slowloris attacks in this environment?
          </div>
        </div>

        {/* Assistant Message */}
        <div className="flex flex-col items-start gap-1.5">
          <div className="flex items-center gap-2 text-emerald-500/80 mb-1 px-1">
            <Bot size={12} />
            <span className="text-[10px] font-mono uppercase tracking-widest">Assistant</span>
          </div>
          <div className="bg-transparent border border-neutral-900 text-neutral-300 text-sm py-4 px-5 rounded-sm rounded-tl-none max-w-[95%] leading-relaxed font-sans shadow-sm">
            <p className="mb-4">
              To mitigate Slowloris attacks, you need to restrict how long Nginx will wait for headers and body data, and limit the number of connections per IP. Based on your uploaded architecture specs, here is the recommended configuration snippet for <code className="text-[11px] text-neutral-300 bg-neutral-900 px-1.5 py-0.5 rounded-sm font-mono border border-neutral-800">nginx.conf</code>:
            </p>
            
            <div className="bg-[#030303] border border-neutral-800 rounded-sm overflow-hidden my-5">
              <div className="bg-[#080808] px-4 py-2 border-b border-neutral-800 flex items-center gap-2">
                <Terminal size={12} className="text-neutral-500" />
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">nginx.conf</span>
              </div>
              <pre className="p-4 overflow-x-auto">
                <code className="text-xs font-mono text-neutral-300 leading-relaxed block">
                  <span className="text-neutral-500">http {'{'}</span><br/>
                  {'  '}<span className="text-indigo-300">limit_req_zone</span> $binary_remote_addr zone=one:10m rate=1r/s;<br/>
                  {'  '}<span className="text-indigo-300">limit_conn_zone</span> $binary_remote_addr zone=addr:10m;<br/>
                  <br/>
                  {'  '}<span className="text-neutral-500">server {'{'}</span><br/>
                  {'    '}<span className="text-indigo-300">client_body_timeout</span> 5s;<br/>
                  {'    '}<span className="text-indigo-300">client_header_timeout</span> 5s;<br/>
                  {'    '}<span className="text-indigo-300">keepalive_timeout</span> 5s;<br/>
                  {'    '}<span className="text-indigo-300">send_timeout</span> 10s;<br/>
                  {'  '}<span className="text-neutral-500">{'}'}</span><br/>
                  <span className="text-neutral-500">{'}'}</span>
                </code>
              </pre>
            </div>
            
            <p className="text-neutral-400">
              This sets aggressive timeouts which force slow connections to drop, freeing up worker connections. 
            </p>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="shrink-0 relative mt-auto border-t border-neutral-900 pt-4">
        <textarea 
          placeholder="Ask the advisor..." 
          className="w-full bg-[#080808] border border-neutral-800 rounded-sm py-3.5 pl-4 pr-12 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-neutral-600 focus:ring-1 focus:ring-neutral-700 resize-none overflow-hidden block transition-colors"
          rows={1}
          style={{ minHeight: '48px' }}
        ></textarea>
        <button className="absolute right-3 top-1/2 -translate-y-1/2 translate-y-1 text-neutral-500 hover:text-neutral-200 transition-colors p-1.5 bg-neutral-900 rounded-sm">
          <Send size={14} />
        </button>
      </div>
    </div>
  );
};
