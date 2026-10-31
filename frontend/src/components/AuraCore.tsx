import React from 'react';
import { Sparkles, Mic, Volume2, Cpu, Eye } from 'lucide-react';
import { AssistantState } from '../types';

interface AuraCoreProps {
  state: AssistantState;
  isPushToTalkActive: boolean;
  onCoreClick: () => void;
  latestAssistantUtterance?: string;
  isCompact?: boolean;
}

export const AuraCore: React.FC<AuraCoreProps> = ({
  state,
  isPushToTalkActive,
  onCoreClick,
  latestAssistantUtterance,
  isCompact = false
}) => {
  // Determine color and glow styles based on organic assistant state
  const getStateMeta = () => {
    if (isPushToTalkActive || state === 'LISTENING') {
      return {
        label: 'Listening...',
        glow: 'shadow-[0_0_90px_rgba(220,38,38,0.65)]',
        border: 'border-red-500',
        ringGradient: 'from-red-600 via-red-500 to-neutral-400',
        badgeBg: 'bg-red-950/80 border-red-500/60 text-red-300',
        icon: Mic,
        iconColor: 'text-red-400',
        pulseClass: 'animate-pulse'
      };
    }

    if (state === 'THINKING' || state === 'EXECUTING') {
      return {
        label: 'Synthesizing...',
        glow: 'shadow-[0_0_80px_rgba(212,212,212,0.35)]',
        border: 'border-neutral-400',
        ringGradient: 'from-neutral-400 via-red-700 to-neutral-200',
        badgeBg: 'bg-neutral-900/80 border-neutral-600/60 text-neutral-200',
        icon: Cpu,
        iconColor: 'text-neutral-300',
        pulseClass: 'animate-spin'
      };
    }

    if (state === 'SPEAKING') {
      return {
        label: 'Transmitting...',
        glow: 'shadow-[0_0_110px_rgba(220,38,38,0.75)]',
        border: 'border-red-400',
        ringGradient: 'from-red-600 via-neutral-300 to-red-500',
        badgeBg: 'bg-red-950/80 border-red-500/60 text-red-300',
        icon: Volume2,
        iconColor: 'text-red-300',
        pulseClass: 'animate-pulse'
      };
    }

    return {
      label: 'ARHIA Core Active',
      glow: 'shadow-[0_0_70px_rgba(220,38,38,0.25)]',
      border: 'border-neutral-700',
      ringGradient: 'from-red-800 via-neutral-600 to-neutral-800',
      badgeBg: 'bg-neutral-900/80 border-neutral-700/70 text-neutral-400',
      icon: Sparkles,
      iconColor: 'text-red-400',
      pulseClass: ''
    };
  };

  const meta = getStateMeta();
  const Icon = meta.icon;

  const orbSizeClass = isCompact 
    ? 'w-24 h-24 sm:w-28 sm:h-28' 
    : 'w-36 h-36 sm:w-44 sm:h-44';

  const containerPadding = isCompact ? 'py-2' : 'py-5';

  return (
    <div className={`relative flex flex-col items-center justify-center ${containerPadding} px-4 select-none overflow-hidden transition-all duration-500`}>
      {/* Background celestial radial ambient nebula */}
      <div
        className={`absolute rounded-full blur-[110px] transition-all duration-700 pointer-events-none opacity-40 ${
          isCompact ? 'w-48 h-48' : 'w-80 h-80'
        } ${
          state === 'SPEAKING'
            ? 'bg-red-600/50 scale-125'
            : state === 'LISTENING'
            ? 'bg-red-600/40 scale-125'
            : state === 'THINKING'
            ? 'bg-neutral-400/30 scale-110'
            : 'bg-red-900/25 scale-100'
        }`}
      />

      {/* Interactive Core Hologram Orb */}
      <button
        onClick={onCoreClick}
        title={state === 'SPEAKING' ? 'Tap to interrupt speech' : 'Tap to speak'}
        className="group relative cursor-pointer focus:outline-none transition-transform duration-300 active:scale-95 hover:scale-105"
      >
        {/* Expanding organic ripples when active */}
        {(state === 'SPEAKING' || state === 'LISTENING' || isPushToTalkActive) && (
          <>
            <span
              className="absolute -inset-4 rounded-full border border-red-500/40 animate-ping opacity-60 pointer-events-none"
            />
            <span
              className="absolute -inset-8 rounded-full border border-neutral-400/25 animate-pulse opacity-40 pointer-events-none"
            />
          </>
        )}

        {/* Outer Rotating Gradient Ring */}
        <div
          className={`${orbSizeClass} rounded-full p-1 bg-gradient-to-tr ${meta.ringGradient} ${meta.glow} transition-all duration-500 flex items-center justify-center animate-spin-slow`}
        >
          {/* Middle Translucent Layer with Counter Rotation */}
          <div className="w-full h-full rounded-full bg-black/85 backdrop-blur-md p-2 flex items-center justify-center border border-white/10">
            {/* Innermost Radiant Core */}
            <div
              className={`w-full h-full rounded-full bg-gradient-to-br from-neutral-900 via-black to-neutral-950 flex flex-col items-center justify-center border ${meta.border} transition-all duration-500 shadow-inner`}
            >
              <Icon className={`${isCompact ? 'w-6 h-6' : 'w-9 h-9'} ${meta.iconColor} ${meta.pulseClass} transition-transform duration-300 drop-shadow-[0_0_10px_rgba(220,38,38,0.7)]`} />

              {/* Dynamic Sound Wave frequency bars inside core when speaking */}
              {state === 'SPEAKING' && (
                <div className="flex items-center gap-1 mt-1.5 h-3">
                  <span className="w-1 bg-red-500 rounded-full animate-bounce [animation-delay:0ms] h-2.5" />
                  <span className="w-1 bg-neutral-300 rounded-full animate-bounce [animation-delay:120ms] h-4" />
                  <span className="w-1 bg-red-400 rounded-full animate-bounce [animation-delay:240ms] h-3" />
                  <span className="w-1 bg-neutral-400 rounded-full animate-bounce [animation-delay:360ms] h-4.5" />
                  <span className="w-1 bg-red-500 rounded-full animate-bounce [animation-delay:480ms] h-2" />
                </div>
              )}
            </div>
          </div>
        </div>
      </button>

      {/* State Badge */}
      <div className="mt-3 flex items-center gap-2">
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-mono font-medium backdrop-blur-md transition-all duration-300 shadow-sm ${meta.badgeBg}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          <span>{meta.label}</span>
        </div>
      </div>

      {/* Floating Spoken Subtitle Transmission */}
      {latestAssistantUtterance && !isCompact && (
        <div className="mt-3 max-w-xl text-center px-4 animate-fade-in">
          <p className="text-xs sm:text-sm text-neutral-200 font-medium italic leading-relaxed bg-neutral-950/80 border border-neutral-700/60 backdrop-blur-xl px-4 py-2.5 rounded-2xl shadow-lg shadow-black/60">
            "{latestAssistantUtterance}"
          </p>
        </div>
      )}
    </div>
  );
};
