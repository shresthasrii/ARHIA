import React, { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, CheckCircle, Clock, X, AlertCircle } from 'lucide-react';
import { ReminderItem } from '../types';

interface RemindersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshTrigger?: number;
}

export const RemindersDrawer: React.FC<RemindersDrawerProps> = ({ isOpen, onClose, onRefreshTrigger }) => {
  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [newText, setNewText] = useState<string>('');
  const [newTime, setNewTime] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchReminders = async () => {
    try {
      const res = await fetch('/api/reminders');
      if (res.ok) {
        const data = await res.json();
        setReminders(data.reminders || []);
      }
    } catch (e) {
      console.error('Failed to fetch reminders:', e);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchReminders();
    }
  }, [isOpen, onRefreshTrigger]);

  const handleAddReminder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) {
      setErrorMsg('Please specify what to remind you about.');
      return;
    }
    if (!newTime.trim()) {
      setErrorMsg('When should I remind you? (Time is required).');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/reminders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newText, time_str: newTime })
      });
      if (res.ok) {
        setNewText('');
        setNewTime('');
        fetchReminders();
      }
    } catch (e) {
      setErrorMsg('Failed to add reminder.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await fetch(`/api/reminders/${id}`, { method: 'DELETE' });
      fetchReminders();
    } catch (e) {
      console.error('Failed to delete reminder:', e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full sm:w-96 glass-panel border-l border-red-500/30 shadow-2xl p-5 flex flex-col justify-between animate-slide-left">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-4">
          <div className="flex items-center gap-2 text-red-400">
            <Bell className="w-5 h-5" />
            <h2 className="text-base font-bold text-neutral-100">User Reminders</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Add Reminder Form */}
        <form onSubmit={handleAddReminder} className="space-y-3 mb-6 p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800">
          <h3 className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">Set New Reminder</h3>
          <input
            type="text"
            placeholder="Reminder task (e.g. Check tyre pressure)"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg bg-neutral-950 border border-neutral-700 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-red-500"
          />
          <input
            type="text"
            placeholder="When? (e.g. tomorrow at 5 PM, in 10 mins)"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg bg-neutral-950 border border-neutral-700 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-red-500"
          />
          {errorMsg && (
            <div className="flex items-center gap-1.5 text-xs text-red-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errorMsg}</span>
            </div>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-medium text-xs shadow-md transition active:scale-95 disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>Create Reminder</span>
          </button>
        </form>

        {/* Reminders List */}
        <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
          {reminders.length === 0 ? (
            <div className="text-center py-8 text-neutral-500 text-xs">
              No active reminders. Speak naturally: "Remind me tomorrow at 5 PM to check tyre pressure"
            </div>
          ) : (
            reminders.map((r) => (
              <div
                key={r.id}
                className="flex items-start justify-between p-3 rounded-xl glass-card hover:border-red-500/40 transition group"
              >
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-lg bg-red-950/80 text-red-400 shrink-0 mt-0.5">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-neutral-200">{r.text}</p>
                    <p className="text-[11px] text-red-400 font-mono mt-0.5">{r.time}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(r.id)}
                  className="p-1 text-neutral-500 hover:text-red-400 rounded transition opacity-80 group-hover:opacity-100"
                  title="Cancel Reminder"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-neutral-800 text-[11px] text-neutral-500 text-center">
        Reminders are strictly user-defined & synced to real system clock.
      </div>
    </div>
  );
};
