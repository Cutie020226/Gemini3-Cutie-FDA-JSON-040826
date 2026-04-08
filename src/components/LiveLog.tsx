import React, { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';

interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

interface LiveLogProps {
  logs: LogEntry[];
}

export const LiveLog: React.FC<LiveLogProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col h-full bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10">
        <Terminal className="w-4 h-4 opacity-50" />
        <span className="text-xs font-mono uppercase tracking-tighter opacity-50">Live System Log</span>
      </div>
      <div 
        ref={scrollRef}
        className="flex-1 p-4 font-mono text-[10px] overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-white/10"
      >
        {logs.map((log, i) => (
          <div key={i} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
            <span className="opacity-30 whitespace-nowrap">[{log.timestamp}]</span>
            <span className={
              log.type === 'success' ? 'text-green-400' :
              log.type === 'error' ? 'text-red-400' :
              log.type === 'warning' ? 'text-yellow-400' :
              'text-blue-300'
            }>
              {log.message}
            </span>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-center opacity-20 py-10 italic">Waiting for system activity...</div>
        )}
      </div>
    </div>
  );
};
