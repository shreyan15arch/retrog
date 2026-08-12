import React, { useEffect, useState } from 'react';
import { playRetroClickSound } from '../utils/audioSynth';
import { BookOpen, Save, Trash2, X } from 'lucide-react';

export const RetroJournal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('retro_shreyan_notes');
    if (saved) {
      setNoteText(saved);
    } else {
      setNoteText('Late night thoughts...\n- Study for 2 hours\n- Listen to Lofi vibes\n- Breathe & relax...');
    }
  }, []);

  const handleSave = () => {
    playRetroClickSound();
    localStorage.setItem('retro_shreyan_notes', noteText);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2000);
  };

  const handleClear = () => {
    playRetroClickSound();
    if (window.confirm('Clear your midnight notes?')) {
      setNoteText('');
      localStorage.removeItem('retro_shreyan_notes');
    }
  };

  return (
    <>
      <button
        onClick={() => {
          playRetroClickSound();
          setIsOpen(true);
        }}
        className="p-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-amber-400 transition-colors shadow-lg backdrop-blur-md flex items-center gap-1.5 font-mono-tech text-xs"
      >
        <BookOpen className="w-4 h-4 text-amber-400" />
        <span className="hidden sm:inline">MIDNIGHT JOURNAL</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-amber-950/90 border-2 border-amber-600/80 rounded-2xl w-full max-w-md p-5 shadow-2xl space-y-3 relative text-amber-100">
            <div className="flex justify-between items-center border-b border-amber-800/80 pb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <h3 className="font-vt323 text-2xl font-bold tracking-wider text-amber-300">
                  MIDNIGHT SCRATCHPAD
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-amber-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="font-outfit text-xs text-amber-200/80">
              Jot down thoughts, study goals, or lyrics while relaxing. Auto-saves locally.
            </p>

            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Write your thoughts here..."
              rows={8}
              className="w-full bg-zinc-950/80 border border-amber-800 rounded-xl p-3 text-sm text-amber-100 font-marker placeholder-amber-800 focus:outline-none focus:border-amber-400 resize-none shadow-inner"
            />

            <div className="flex justify-between items-center pt-1">
              <button
                onClick={handleClear}
                className="px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800 text-xs font-mono-tech flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear
              </button>

              <div className="flex items-center gap-2">
                {savedMessage && (
                  <span className="font-mono-tech text-xs text-green-400">Saved!</span>
                )}
                <button
                  onClick={handleSave}
                  className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-zinc-950 font-bold font-mono-tech text-xs flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-3.5 h-3.5" /> Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
