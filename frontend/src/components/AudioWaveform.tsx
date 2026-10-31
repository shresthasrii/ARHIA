import React from 'react';
import { AssistantState } from '../types';

interface AudioWaveformProps {
  state: AssistantState;
  isPushToTalkActive: boolean;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({ state, isPushToTalkActive }) => {
  const isActive = state === 'SPEAKING' || state === 'LISTENING' || isPushToTalkActive;
  if (!isActive) return null;

  const isSpeaking = state === 'SPEAKING';
  const barColor = isSpeaking ? 'bg-red-500' : 'bg-red-400';
  const barColorAlt = isSpeaking ? 'bg-neutral-400' : 'bg-neutral-300';

  const bars = [
    { delay: '0ms', h: 'h-2' },
    { delay: '80ms', h: 'h-4' },
    { delay: '160ms', h: 'h-6' },
    { delay: '240ms', h: 'h-4' },
    { delay: '320ms', h: 'h-3' },
    { delay: '80ms', h: 'h-5' },
    { delay: '160ms', h: 'h-7' },
    { delay: '240ms', h: 'h-5' },
    { delay: '320ms', h: 'h-3' },
    { delay: '400ms', h: 'h-6' },
    { delay: '0ms', h: 'h-4' },
    { delay: '120ms', h: 'h-5' },
    { delay: '240ms', h: 'h-3' },
    { delay: '360ms', h: 'h-6' },
    { delay: '480ms', h: 'h-2' },
  ];

  return (
    <div className="flex items-center justify-center gap-0.5 px-4 py-1.5 shrink-0">
      {bars.map((bar, i) => (
        <span
          key={i}
          className={`w-1 rounded-full animate-bounce transition-all duration-300 ${i % 2 === 0 ? barColor : barColorAlt} ${bar.h}`}
          style={{ animationDelay: bar.delay }}
        />
      ))}
    </div>
  );
};
