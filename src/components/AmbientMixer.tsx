import React, { useEffect, useState } from 'react';
import { AmbientState } from '../types';
import { ambientEngine, playRetroClickSound } from '../utils/audioSynth';
import { CloudRain, Disc, Sliders, Moon, Sparkles, Volume2 } from 'lucide-react';

interface AmbientMixerProps {
  ambientState: AmbientState;
  onAmbientChange: (newState: AmbientState) => void;
}

export const AmbientMixer: React.FC<AmbientMixerProps> = ({
  ambientState,
  onAmbientChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    ambientEngine.setRainVolume(ambientState.rainVolume);
    ambientEngine.setVinylVolume(ambientState.vinylVolume);
    ambientEngine.setTapeHissVolume(ambientState.tapeHissVolume);
    ambientEngine.setCricketsVolume(ambientState.cricketsVolume);
  }, [ambientState]);

  const handleSliderChange = (key: keyof AmbientState, value: number) => {
    onAmbientChange({
      ...ambientState,
      [key]: value,
    });
  };

  const applyPreset = (presetName: string) => {
    playRetroClickSound();
    let newS: AmbientState = { ...ambientState };
    switch (presetName) {
      case 'rainy':
        newS = { ...newS, rainVolume: 0.7, vinylVolume: 0.3, tapeHissVolume: 0.2, cricketsVolume: 0.1 };
        break;
      case 'analog':
        newS = { ...newS, rainVolume: 0.1, vinylVolume: 0.6, tapeHissVolume: 0.7, cricketsVolume: 0 };
        break;
      case 'midnight':
        newS = { ...newS, rainVolume: 0.4, vinylVolume: 0.2, tapeHissVolume: 0.3, cricketsVolume: 0.6 };
        break;
      case 'quiet':
        newS = { ...newS, rainVolume: 0, vinylVolume: 0, tapeHissVolume: 0, cricketsVolume: 0 };
        break;
    }
    onAmbientChange(newS);
  };

  const activeCount = [
    ambientState.rainVolume,
    ambientState.vinylVolume,
    ambientState.tapeHissVolume,
    ambientState.cricketsVolume,
  ].filter((v) => v > 0.05).length;

  return (
    <div className="relative z-30">
      {/* Toggle Button */}
      <button
        onClick={() => {
          playRetroClickSound();
          setIsOpen(!isOpen);
        }}
        className={`px-3 py-1.5 rounded-full border text-xs font-mono-tech flex items-center gap-2 transition-all shadow-lg ${
          isOpen || activeCount > 0
            ? 'bg-gradient-to-r from-purple-900/90 to-pink-900/90 border-pink-500 text-pink-300 box-glow-pink'
            : 'bg-zinc-900/80 hover:bg-zinc-800 border-zinc-700 text-zinc-300'
        }`}
      >
        <Sliders className="w-3.5 h-3.5 text-pink-400" />
        <span>AMBIENT NOISE MIXER</span>
        {activeCount > 0 && (
          <span className="bg-pink-500 text-black font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>

      {/* Expanded Control Box */}
      {isOpen && (
        <div className="absolute bottom-10 left-0 sm:left-auto right-0 sm:right-auto w-72 sm:w-80 bg-zinc-900/95 backdrop-blur-xl border border-zinc-700/80 rounded-2xl p-4 shadow-2xl space-y-4 text-white z-50">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
            <div className="flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-cyan-400" />
              <h3 className="font-vt323 text-xl font-bold tracking-wider text-cyan-400">
                ATMOSPHERIC SOUNDSCAPES
              </h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-zinc-400 hover:text-white text-xs"
            >
              ✕
            </button>
          </div>

          {/* Preset Buttons */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => applyPreset('rainy')}
              className="px-2 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg text-[11px] font-mono-tech text-zinc-300 text-left truncate flex items-center gap-1"
            >
              <CloudRain className="w-3 h-3 text-cyan-400 shrink-0" /> Rainy Bedroom
            </button>
            <button
              onClick={() => applyPreset('analog')}
              className="px-2 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg text-[11px] font-mono-tech text-zinc-300 text-left truncate flex items-center gap-1"
            >
              <Disc className="w-3 h-3 text-amber-400 shrink-0" /> Analog Tape
            </button>
            <button
              onClick={() => applyPreset('midnight')}
              className="px-2 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg text-[11px] font-mono-tech text-zinc-300 text-left truncate flex items-center gap-1"
            >
              <Moon className="w-3 h-3 text-purple-400 shrink-0" /> Midnight Lawn
            </button>
            <button
              onClick={() => applyPreset('quiet')}
              className="px-2 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg text-[11px] font-mono-tech text-zinc-400 text-left truncate"
            >
              Mute Ambience
            </button>
          </div>

          {/* Sliders */}
          <div className="space-y-3">
            {/* Rain */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-mono-tech">
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <CloudRain className="w-3.5 h-3.5 text-cyan-400" /> Rain Drops
                </span>
                <span className="text-zinc-500">{Math.round(ambientState.rainVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={ambientState.rainVolume}
                onChange={(e) => handleSliderChange('rainVolume', Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 accent-cyan-400 rounded-lg cursor-pointer"
              />
            </div>

            {/* Vinyl Crackle */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-mono-tech">
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <Disc className="w-3.5 h-3.5 text-amber-400" /> Vinyl Crackle
                </span>
                <span className="text-zinc-500">{Math.round(ambientState.vinylVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={ambientState.vinylVolume}
                onChange={(e) => handleSliderChange('vinylVolume', Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 accent-amber-400 rounded-lg cursor-pointer"
              />
            </div>

            {/* Tape Hiss */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-mono-tech">
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <Sliders className="w-3.5 h-3.5 text-pink-400" /> Tape Hiss
                </span>
                <span className="text-zinc-500">{Math.round(ambientState.tapeHissVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={ambientState.tapeHissVolume}
                onChange={(e) => handleSliderChange('tapeHissVolume', Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 accent-pink-500 rounded-lg cursor-pointer"
              />
            </div>

            {/* Crickets */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-mono-tech">
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Night Crickets
                </span>
                <span className="text-zinc-500">{Math.round(ambientState.cricketsVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={ambientState.cricketsVolume}
                onChange={(e) => handleSliderChange('cricketsVolume', Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 accent-purple-400 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
