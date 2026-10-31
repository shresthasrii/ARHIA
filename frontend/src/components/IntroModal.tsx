import React, { useState } from 'react';
import { Sparkles, Eye, Mic, Brain, ArrowRight, ShieldCheck } from 'lucide-react';

interface IntroModalProps {
  isOpen: boolean;
  onEnter: () => void;
  onOpenAuth: () => void;
  userName?: string;
}

export const IntroModal: React.FC<IntroModalProps> = ({
  isOpen,
  onEnter,
  onOpenAuth,
  userName
}) => {
  const [dontShowAgain, setDontShowAgain] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleEnterWorkspace = () => {
    if (dontShowAgain) {
      localStorage.setItem('arhiea_intro_dismissed', 'true');
    }
    onEnter();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fade-in">
      {/* Ambient background soft glow orbs */}
      <div className="absolute w-96 h-96 rounded-full bg-red-600/15 blur-[130px] pointer-events-none -top-10 -left-10 animate-pulse" />
      <div className="absolute w-96 h-96 rounded-full bg-neutral-600/10 blur-[130px] pointer-events-none -bottom-10 -right-10 animate-pulse" />

      <div className="relative w-full max-w-2xl bg-neutral-950 border border-neutral-800 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black text-neutral-100 overflow-hidden backdrop-blur-2xl">
        {/* Top luminous ring badge */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-red-700 via-neutral-500 to-red-600 p-0.5 shadow-xl shadow-red-950/60">
              <div className="w-full h-full bg-black rounded-[22px] flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-red-500 animate-pulse" />
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 border-2 border-black" />
            </span>
          </div>
        </div>

        {/* Title & Philosophy */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-xs font-mono text-red-400 tracking-wider uppercase font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Autonomous Intelligence & Emergency Safety</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome to{' '}
            <span 
              className="uppercase"
              style={{
                background: 'linear-gradient(135deg, #c0c0c0 0%, #ffffff 35%, #a8a8a8 70%, #ef4444 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              ARHIA
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-lg mx-auto font-medium leading-relaxed">
            Adaptive Road & Human Intelligence Emergency Assistant — an organic, voice-first companion with continuous spatial perception and personal memory.
          </p>

          {userName && userName !== 'Guest Explorer' && (
            <p className="text-xs font-semibold text-red-400 pt-1">
              Welcome back, {userName}! Your profile and environmental memories are loaded.
            </p>
          )}
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-red-500/40 transition shadow-sm space-y-2">
            <div className="w-8 h-8 rounded-xl bg-red-950/80 border border-red-500/40 flex items-center justify-center text-red-400">
              <Eye className="w-4 h-4" />
            </div>
            <h2 className="text-xs font-bold text-neutral-200">Spatial Vision</h2>
            <p className="text-[11px] text-neutral-400 leading-normal">
              Real-time YOLOv5m object detection & NVIDIA LocateAnything-3B grounding.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-red-500/40 transition shadow-sm space-y-2">
            <div className="w-8 h-8 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-neutral-300">
              <Mic className="w-4 h-4" />
            </div>
            <h2 className="text-xs font-bold text-neutral-200">Conversational Voice</h2>
            <p className="text-[11px] text-neutral-400 leading-normal">
              Fluid speaking presence, instant voice barge-in, and natural auditory pacing.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-red-500/40 transition shadow-sm space-y-2">
            <div className="w-8 h-8 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-neutral-300">
              <Brain className="w-4 h-4" />
            </div>
            <h2 className="text-xs font-bold text-neutral-200">Personal Memory</h2>
            <p className="text-[11px] text-neutral-400 leading-normal">
              Persistent memory of who you are, daily routines, habits, and lost items.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* 1-Click Google Sign In */}
            <button
              onClick={() => {
                onOpenAuth();
              }}
              className="w-full sm:w-1/2 flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-neutral-100 hover:bg-white text-black font-semibold text-xs tracking-wide transition shadow-lg active:scale-95"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>Sign In with Google</span>
            </button>

            {/* Enter Workspace Direct */}
            <button
              onClick={handleEnterWorkspace}
              className="w-full sm:w-1/2 flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 text-white font-bold text-xs tracking-wide uppercase transition shadow-lg shadow-red-950/70 active:scale-95 border border-red-500/40 glow-red"
            >
              <span>Enter Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dismiss preference */}
          <div className="flex items-center justify-center pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-[11px] text-neutral-400 hover:text-neutral-300 select-none">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
                className="w-3.5 h-3.5 rounded bg-neutral-900 border-neutral-700 text-red-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
              />
              <span>Don't show this intro on next startup</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
