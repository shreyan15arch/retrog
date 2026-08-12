import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playRetroClickSound } from '../utils/audioSynth';
import { Quote, RefreshCw, Plus, Copy, Check } from 'lucide-react';

interface RetroQuotesProps {
  quotes: string[];
  onAddQuote: (newQuote: string) => void;
}

export const RetroQuotes: React.FC<RetroQuotesProps> = ({
  quotes,
  onAddQuote,
}) => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);
  const [customQuoteInput, setCustomQuoteInput] = useState('');
  const [copied, setCopied] = useState(false);

  // Auto rotate quotes every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [quotes.length]);

  const handleNextQuote = () => {
    playRetroClickSound();
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  const handleCopyQuote = () => {
    playRetroClickSound();
    navigator.clipboard.writeText(`"${quotes[quoteIndex]}"`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuoteInput.trim()) return;
    onAddQuote(customQuoteInput.trim());
    setQuoteIndex(quotes.length); // Point to newly added quote
    setCustomQuoteInput('');
    setShowAddModal(false);
    playRetroClickSound();
  };

  return (
    <div className="relative z-20 w-full max-w-lg mx-auto text-center px-4 my-2">
      <div className="relative min-h-[50px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={quoteIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5 }}
            className="font-cormorant text-2xl sm:text-4xl italic text-fuchsia-100/90 leading-relaxed tracking-wide drop-shadow-md select-none font-normal"
          >
            "{quotes[quoteIndex] || quotes[0]}"
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Quote Action Buttons */}
      <div className="flex justify-center items-center gap-2 mt-1">
        <button
          onClick={handleNextQuote}
          title="Shuffle Quote"
          className="p-1 rounded bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-cyan-400 border border-zinc-800 text-xs transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
        </button>

        <button
          onClick={handleCopyQuote}
          title="Copy Quote"
          className="p-1 rounded bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-pink-400 border border-zinc-800 text-xs transition-colors"
        >
          {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
        </button>

        <button
          onClick={() => {
            playRetroClickSound();
            setShowAddModal(true);
          }}
          title="Add Custom Nostalgic Quote"
          className="p-1 rounded bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-amber-400 border border-zinc-800 text-xs transition-colors flex items-center gap-1 font-mono-tech"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      {/* Add Custom Quote Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-md p-5 shadow-2xl relative space-y-4 text-left">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <div className="flex items-center gap-2">
                <Quote className="w-4 h-4 text-pink-400" />
                <h3 className="font-vt323 text-xl font-bold text-white tracking-wider">
                  ADD NOSTALGIC QUOTE
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-mono-tech text-zinc-400 mb-1">
                  Quote / Lyrics / Thought
                </label>
                <input
                  type="text"
                  placeholder="e.g. Pal pal dil ke paas, tum rehti ho..."
                  value={customQuoteInput}
                  onChange={(e) => setCustomQuoteInput(e.target.value)}
                  maxLength={100}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-pink-300 font-marker placeholder-zinc-600 focus:outline-none focus:border-pink-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-mono-tech hover:bg-zinc-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-mono-tech text-xs font-bold"
                >
                  Save Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
