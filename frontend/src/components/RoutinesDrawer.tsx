import React, { useState, useEffect } from 'react';
import { Workflow, Sparkles, Trash2, X, Check, ArrowRight } from 'lucide-react';
import { RoutineItem, RoutineSuggestion } from '../types';
import { wsService } from '../services/websocket';

interface RoutinesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoutinesDrawer: React.FC<RoutinesDrawerProps> = ({ isOpen, onClose }) => {
  const [routines, setRoutines] = useState<RoutineItem[]>([]);
  const [suggestions, setSuggestions] = useState<RoutineSuggestion[]>([]);

  const fetchRoutines = async () => {
    try {
      const res = await fetch('/api/routines');
      if (res.ok) {
        const data = await res.json();
        setRoutines(data.routines || []);
        setSuggestions(data.suggestions || []);
      }
    } catch (e) {
      console.error('Failed to fetch routines:', e);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchRoutines();
    }
  }, [isOpen]);

  const handleExecuteSuggestion = (target: string) => {
    wsService.sendMessage(`Open ${target}`);
  };

  const handleClearAll = async () => {
    await fetch('/api/routines', { method: 'DELETE' });
    fetchRoutines();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full sm:w-96 glass-panel border-l border-neutral-800 shadow-2xl p-5 flex flex-col justify-between animate-slide-left">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-4">
          <div className="flex items-center gap-2 text-neutral-300">
            <Workflow className="w-5 h-5 text-red-500" />
            <h2 className="text-base font-bold text-neutral-100">Learned Routines</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Proactive Suggestions */}
        {suggestions.length > 0 && (
          <div className="mb-6 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>Proactive Habit Suggestions</span>
            </div>
            {suggestions.map((s) => (
              <div key={s.id} className="p-3 rounded-xl bg-neutral-900 border border-neutral-700 space-y-2">
                <p className="text-xs text-neutral-200">{s.message}</p>
                <button
                  onClick={() => handleExecuteSuggestion(s.target)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-950/80 hover:bg-red-900/90 border border-red-500/50 text-red-300 text-xs font-medium transition active:scale-95"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Yes, open {s.target}</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Routines Table */}
        <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
          <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Tracked Frequency</h3>
          {routines.length === 0 ? (
            <div className="text-center py-8 text-neutral-500 text-xs">
              No routines learned yet. As you interact with applications, ARHIA learns usage patterns safely.
            </div>
          ) : (
            routines.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-2.5 rounded-xl glass-card text-xs border border-neutral-800">
                <div>
                  <span className="font-semibold text-neutral-200">{r.target}</span>
                  <span className="text-neutral-400 text-[11px] ml-2">({r.time_of_day})</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-[10px] font-mono font-bold">
                  {r.frequency}x
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
        <button
          onClick={handleClearAll}
          className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Learned Routines</span>
        </button>
      </div>
    </div>
  );
};
