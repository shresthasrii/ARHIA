import React from 'react';
import { Eye, Type, Volume2, Sparkles, Sliders, Contrast } from 'lucide-react';

interface AccessibilityBarProps {
  highContrast: boolean;
  largeFont: boolean;
  dyslexicFont: boolean;
  voiceFirst: boolean;
  simplifiedMode: boolean;
  onToggleHighContrast: () => void;
  onToggleLargeFont: () => void;
  onToggleDyslexicFont: () => void;
  onToggleVoiceFirst: () => void;
  onToggleSimplifiedMode: () => void;
}

export const AccessibilityBar: React.FC<AccessibilityBarProps> = ({
  highContrast,
  largeFont,
  dyslexicFont,
  voiceFirst,
  simplifiedMode,
  onToggleHighContrast,
  onToggleLargeFont,
  onToggleDyslexicFont,
  onToggleVoiceFirst,
  onToggleSimplifiedMode
}) => {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-neutral-950/90 border-b border-neutral-800 text-xs text-neutral-300">
      <div className="flex items-center gap-2 font-semibold text-red-400">
        <Sliders className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Inclusive Accessibility Suite:</span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button
          onClick={onToggleHighContrast}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border transition ${
            highContrast ? 'bg-red-600 text-white border-red-500 font-bold' : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500'
          }`}
          title="High contrast for visual clarity"
        >
          <Contrast className="w-3 h-3" />
          <span>High Contrast</span>
        </button>

        <button
          onClick={onToggleLargeFont}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border transition ${
            largeFont ? 'bg-red-600 text-white border-red-500 font-bold' : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500'
          }`}
          title="Enlarge text"
        >
          <Type className="w-3 h-3" />
          <span>Large Text</span>
        </button>

        <button
          onClick={onToggleDyslexicFont}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border transition ${
            dyslexicFont ? 'bg-red-600 text-white border-red-500 font-bold' : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500'
          }`}
          title="Dyslexia friendly font"
        >
          <span>OpenDyslexic</span>
        </button>

        <button
          onClick={onToggleVoiceFirst}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border transition ${
            voiceFirst ? 'bg-red-600 text-white border-red-500 font-bold' : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500'
          }`}
          title="Voice-first automatic speech readout"
        >
          <Volume2 className="w-3 h-3" />
          <span>Voice-First</span>
        </button>

        <button
          onClick={onToggleSimplifiedMode}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border transition ${
            simplifiedMode ? 'bg-neutral-700 text-white border-neutral-400 font-bold' : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500'
          }`}
          title="Simplified cognitive mode with low clutter"
        >
          <Sparkles className="w-3 h-3" />
          <span>Simplified UI</span>
        </button>
      </div>
    </div>
  );
};
