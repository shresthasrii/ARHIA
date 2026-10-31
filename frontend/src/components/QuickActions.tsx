import React from 'react';
import { Clock, Palette, Music, Navigation, FileCode, MapPin, Mic, LogOut, Eye, Search, Plane, Sparkles } from 'lucide-react';

interface QuickActionsProps {
  onSelectAction: (prompt: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onSelectAction }) => {
  const actions = [
    { label: 'Play Music', prompt: 'Play Believer by Imagine Dragons', icon: Music, color: 'text-red-400 border-red-800/50 bg-red-950/40 hover:border-red-500' },
    { label: 'Book Flight', prompt: 'Book a flight ticket from my given location', icon: Plane, color: 'text-neutral-200 border-neutral-700/60 bg-neutral-900/60 hover:border-neutral-500' },
    { label: 'Explain Quantum Computing', prompt: 'Explain quantum computing in detail', icon: Sparkles, color: 'text-neutral-300 border-neutral-700/60 bg-neutral-900/60 hover:border-red-500/50' },
    { label: 'Time & Date', prompt: 'What time is it?', icon: Clock, color: 'text-neutral-300 border-neutral-700/60 bg-neutral-900/60 hover:border-neutral-500' },
    { label: 'Scan Surroundings', prompt: 'Describe what you see in front of the camera', icon: Eye, color: 'text-red-300 border-red-800/50 bg-red-950/30 hover:border-red-500' },
    { label: 'Where is my phone?', prompt: 'Where is my phone?', icon: Search, color: 'text-neutral-300 border-neutral-700/60 bg-neutral-900/60 hover:border-neutral-500' },
    { label: 'Directions to Airport', prompt: 'Show directions from my current location to Bangalore Airport', icon: Navigation, color: 'text-neutral-300 border-neutral-700/60 bg-neutral-900/60 hover:border-neutral-500' },
    { label: 'Python Calculator', prompt: 'Create a Python calculator on my Desktop', icon: FileCode, color: 'text-neutral-400 border-neutral-700/60 bg-neutral-900/60 hover:border-neutral-500' },
    { label: 'Goodbye', prompt: 'Goodbye', icon: LogOut, color: 'text-red-500 border-red-800/50 bg-red-950/40 hover:border-red-500' },
  ];

  return (
    <div className="relative w-full overflow-hidden px-4 py-1.5 shrink-0">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
        <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest shrink-0 mr-1">
          SUGGESTIONS:
        </span>
        {actions.map((act, i) => {
          const Icon = act.icon;
          return (
            <button
              key={i}
              onClick={() => onSelectAction(act.prompt)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium whitespace-nowrap transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm backdrop-blur-md hover:brightness-125 ${act.color}`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{act.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
