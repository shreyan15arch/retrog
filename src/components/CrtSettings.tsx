import React, { useEffect, useState } from 'react';
import { CrtEffects, ThemeType, CassetteCustomization } from '../types';
import { playRetroClickSound, playTapeSnapSound } from '../utils/audioSynth';
import { Settings, Tv, Palette, Clock, Disc, Sparkles } from 'lucide-react';

interface CrtSettingsProps {
  crtEffects: CrtEffects;
  onCrtChange: (effects: CrtEffects) => void;
  activeTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
  cassetteConfig: CassetteCustomization;
  onCassetteConfigChange: (config: CassetteCustomization) => void;
  onAutoStopTimer: () => void;
}

export const CrtSettings: React.FC<CrtSettingsProps> = ({
  crtEffects,
  onCrtChange,
  activeTheme,
  onThemeChange,
  cassetteConfig,
  onCassetteConfigChange,
  onAutoStopTimer,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCassetteModal, setShowCassetteModal] = useState(false);

  // Sleep Timer state in minutes (0 = off)
  const [sleepTimerMin, setSleepTimerMin] = useState<number>(0);
  const [timeRemainingSec, setTimeRemainingSec] = useState<number | null>(null);

  useEffect(() => {
    let timer: number | null = null;
    if (sleepTimerMin > 0) {
      setTimeRemainingSec(sleepTimerMin * 60);
      timer = window.setInterval(() => {
        setTimeRemainingSec((prev) => {
          if (prev === null || prev <= 1) {
            clearInterval(timer!);
            onAutoStopTimer();
            setSleepTimerMin(0);
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setTimeRemainingSec(null);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [sleepTimerMin]);

  const themesList: { id: ThemeType; label: string; bgStyle: string }[] = [
    { id: 'midnight', label: 'Midnight Purple', bgStyle: 'from-purple-900 to-black' },
    { id: 'synthwave', label: 'Neon Synthwave', bgStyle: 'from-pink-900 via-purple-950 to-black' },
    { id: 'vaporwave', label: 'Vaporwave Teal', bgStyle: 'from-teal-950 via-slate-900 to-purple-950' },
    { id: 'amber', label: 'Amber Terminal', bgStyle: 'from-amber-950 to-black' },
    { id: 'cyberpunk', label: 'Cyber Matrix', bgStyle: 'from-emerald-950 to-black' },
    { id: 'autumn', label: 'Autumn Lofi Cafe', bgStyle: 'from-amber-900 via-stone-900 to-black' },
  ];

  const formatTimer = (sec: number | null) => {
    if (!sec) return '';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <>
      <div className="relative z-30">
        <button
          onClick={() => {
            playRetroClickSound();
            setIsOpen(!isOpen);
          }}
          className="p-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-cyan-400 transition-colors shadow-lg backdrop-blur-md flex items-center gap-1.5 font-mono-tech text-xs"
        >
          <Settings className="w-4 h-4 text-cyan-400" />
          <span className="hidden sm:inline">SETTINGS</span>
          {timeRemainingSec !== null && (
            <span className="bg-amber-500 text-black px-1.5 py-0.5 rounded text-[10px] font-bold">
              ⏱ {formatTimer(timeRemainingSec)}
            </span>
          )}
        </button>

        {isOpen && (
          <div className="absolute top-12 right-0 w-72 sm:w-80 bg-zinc-900/95 backdrop-blur-xl border border-zinc-700 rounded-2xl p-4 shadow-2xl space-y-4 text-white z-50">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-cyan-400" />
                <h3 className="font-vt323 text-xl font-bold tracking-wider text-cyan-400">
                  SYSTEM & DISPLAY CONFIG
                </h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white text-xs">
                ✕
              </button>
            </div>

            {/* Display / CRT Overlays */}
            <div className="space-y-2">
              <h4 className="font-mono-tech text-xs text-zinc-400 flex items-center gap-1.5">
                <Tv className="w-3.5 h-3.5 text-pink-400" /> CRT & VHS SCANLINE EFFECTS
              </h4>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono-tech">
                <button
                  onClick={() => {
                    playRetroClickSound();
                    onCrtChange({ ...crtEffects, crtOverlay: !crtEffects.crtOverlay });
                  }}
                  className={`p-2 rounded-lg border text-left transition-colors ${
                    crtEffects.crtOverlay
                      ? 'bg-pink-950/60 border-pink-500 text-pink-300'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                  }`}
                >
                  CRT Scanlines: {crtEffects.crtOverlay ? 'ON' : 'OFF'}
                </button>

                <button
                  onClick={() => {
                    playRetroClickSound();
                    onCrtChange({ ...crtEffects, vhsBar: !crtEffects.vhsBar });
                  }}
                  className={`p-2 rounded-lg border text-left transition-colors ${
                    crtEffects.vhsBar
                      ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                  }`}
                >
                  VHS Distortion: {crtEffects.vhsBar ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Themes */}
            <div className="space-y-2">
              <h4 className="font-mono-tech text-xs text-zinc-400 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-amber-400" /> PALETTE & ATMOSPHERE
              </h4>

              <div className="grid grid-cols-2 gap-1.5">
                {themesList.map((th) => (
                  <button
                    key={th.id}
                    onClick={() => {
                      playRetroClickSound();
                      onThemeChange(th.id);
                    }}
                    className={`px-2 py-1.5 rounded-lg border text-[11px] font-mono-tech text-left truncate transition-colors ${
                      activeTheme === th.id
                        ? 'bg-amber-950/70 border-amber-400 text-amber-300 font-bold'
                        : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-zinc-600'
                    }`}
                  >
                    {th.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sleep Timer */}
            <div className="space-y-2">
              <h4 className="font-mono-tech text-xs text-zinc-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-purple-400" /> RETRO SLEEP TIMER
              </h4>

              <div className="flex gap-1.5 font-mono-tech text-xs">
                {[0, 15, 30, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => {
                      playRetroClickSound();
                      setSleepTimerMin(mins);
                    }}
                    className={`flex-1 py-1 rounded-lg border text-center transition-colors ${
                      sleepTimerMin === mins
                        ? 'bg-purple-900 border-purple-400 text-purple-200 font-bold'
                        : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {mins === 0 ? 'Off' : `${mins}m`}
                  </button>
                ))}
              </div>
            </div>

            {/* Cassette Deck Customizer Trigger */}
            <div className="pt-2 border-t border-zinc-800">
              <button
                onClick={() => {
                  playTapeSnapSound();
                  setShowCassetteModal(true);
                  setIsOpen(false);
                }}
                className="w-full py-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-mono-tech text-xs rounded-xl font-bold transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Disc className="w-4 h-4" /> CUSTOMIZE CASSETTE TAPE
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Cassette Customizer Modal */}
      {showCassetteModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-md p-5 shadow-2xl relative space-y-4 text-white">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <h3 className="font-vt323 text-xl font-bold text-white tracking-wider">
                  CASSETTE TAPE WORKSHOP
                </h3>
              </div>
              <button
                onClick={() => setShowCassetteModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-mono-tech text-zinc-400 mb-1">
                  Cassette Label Title
                </label>
                <input
                  type="text"
                  value={cassetteConfig.labelTitle}
                  onChange={(e) =>
                    onCassetteConfigChange({ ...cassetteConfig, labelTitle: e.target.value })
                  }
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-white font-vt323 text-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-zinc-400 mb-1">
                  Artist / Subtitle
                </label>
                <input
                  type="text"
                  value={cassetteConfig.labelSubtitle}
                  onChange={(e) =>
                    onCassetteConfigChange({ ...cassetteConfig, labelSubtitle: e.target.value })
                  }
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-white font-outfit"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-zinc-400 mb-1">
                  Cassette Body Color
                </label>
                <div className="flex gap-2">
                  {[
                    { name: 'Dark Noir', color: '#222226' },
                    { name: 'Clear Neon', color: '#112836' },
                    { name: 'Retro Pink', color: '#3d122b' },
                    { name: 'Gold Edition', color: '#3a2e12' },
                  ].map((item) => (
                    <button
                      key={item.color}
                      onClick={() =>
                        onCassetteConfigChange({ ...cassetteConfig, bodyColor: item.color })
                      }
                      className={`flex-1 py-1.5 rounded-lg border text-[10px] font-mono-tech truncate ${
                        cassetteConfig.bodyColor === item.color
                          ? 'border-pink-500 font-bold text-pink-300'
                          : 'border-zinc-700 text-zinc-400'
                      }`}
                      style={{ backgroundColor: item.color }}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-zinc-400 mb-1">
                  Decorative Sticker
                </label>
                <div className="grid grid-cols-4 gap-1.5 font-mono-tech text-xs">
                  {['none', 'heart', 'star', 'cat', 'coffee', 'skull', 'cassette'].map((stk) => (
                    <button
                      key={stk}
                      onClick={() =>
                        onCassetteConfigChange({
                          ...cassetteConfig,
                          sticker: stk as CassetteCustomization['sticker'],
                        })
                      }
                      className={`py-1.5 rounded-lg border capitalize text-[11px] ${
                        cassetteConfig.sticker === stk
                          ? 'bg-pink-950 border-pink-500 text-pink-300 font-bold'
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      {stk}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowCassetteModal(false)}
                className="px-4 py-1.5 bg-pink-600 hover:bg-pink-500 text-white font-mono-tech text-xs rounded-lg font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
