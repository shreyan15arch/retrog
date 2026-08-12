import React, { useState } from 'react';
import { playRetroClickSound } from '../utils/audioSynth';
import { Terminal, Send, X } from 'lucide-react';

interface RetroTerminalProps {
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  currentTrackTitle: string;
  activeTheme: string;
}

export const RetroTerminal: React.FC<RetroTerminalProps> = ({
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  currentTrackTitle,
  activeTheme,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<string[]>([
    'RETRO-OS v1.08 [LOFI SHELL INIT... OK]',
    'Type "help" for available retro commands.',
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    playRetroClickSound();
    const newLogs = [...logs, `> ${inputVal}`];

    if (cmd === 'help') {
      newLogs.push(
        'COMMANDS AVAILABLE:',
        '  play     - Toggle audio playback',
        '  next     - Skip to next track',
        '  prev     - Go to previous track',
        '  status   - Show current player state',
        '  clear    - Clear terminal screen',
        '  whoami   - Display system identity'
      );
    } else if (cmd === 'play' || cmd === 'pause') {
      onTogglePlay();
      newLogs.push('Toggled playback state.');
    } else if (cmd === 'next') {
      onNextTrack();
      newLogs.push('Skipped to next track.');
    } else if (cmd === 'prev') {
      onPrevTrack();
      newLogs.push('Returned to previous track.');
    } else if (cmd === 'status') {
      newLogs.push(
        `[STATUS] Track: "${currentTrackTitle}" | Theme: ${activeTheme} | Signal: STABLE`
      );
    } else if (cmd === 'clear') {
      setLogs([]);
      setInputVal('');
      return;
    } else if (cmd === 'whoami') {
      newLogs.push('USER: RetroShreyan Lofi Enthusiast // Node #88');
    } else {
      newLogs.push(`Unknown command: "${cmd}". Type "help" for options.`);
    }

    setLogs(newLogs);
    setInputVal('');
  };

  return (
    <>
      <button
        onClick={() => {
          playRetroClickSound();
          setIsOpen(true);
        }}
        className="p-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-green-400 transition-colors shadow-lg backdrop-blur-md flex items-center gap-1.5 font-mono-tech text-xs"
      >
        <Terminal className="w-4 h-4 text-green-400" />
        <span className="hidden sm:inline">CLI TERMINAL</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border-2 border-green-500/80 rounded-xl w-full max-w-lg p-4 font-mono-tech text-xs text-green-400 shadow-2xl box-glow-green space-y-3 relative">
            <div className="flex justify-between items-center border-b border-green-900 pb-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-green-400" />
                <span className="font-bold tracking-wider">RETRO_SHREYAN.EXE</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-green-600 hover:text-green-400 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="h-56 overflow-y-auto space-y-1 bg-black/80 p-2 rounded border border-green-900/50">
              {logs.map((log, idx) => (
                <div key={idx} className="leading-relaxed whitespace-pre-wrap">
                  {log}
                </div>
              ))}
            </div>

            <form onSubmit={handleCommand} className="flex gap-2">
              <span className="text-green-500 font-bold self-center">&gt;</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type a command (e.g. help)..."
                className="flex-1 bg-black border border-green-800 rounded px-2 py-1 text-green-300 focus:outline-none focus:border-green-400 font-mono-tech"
                autoFocus
              />
              <button
                type="submit"
                className="px-3 py-1 bg-green-900 hover:bg-green-800 text-green-200 rounded font-bold"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
