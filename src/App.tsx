import React, { useEffect, useState } from 'react';
import {
  AmbientState,
  CassetteCustomization,
  CrtEffects,
  LofiTrack,
  PlaylistPreset,
  ThemeType,
} from './types';
import { DEFAULT_QUOTES, PRESET_PLAYLISTS } from './data/lofiTracks';
import { FloatingCassette } from './components/FloatingCassette';
import { AudioPlayer } from './components/AudioPlayer';
import { AmbientMixer } from './components/AmbientMixer';
import { RetroQuotes } from './components/RetroQuotes';
import { Visualizer } from './components/Visualizer';
import { CrtSettings } from './components/CrtSettings';
import { RetroTerminal } from './components/RetroTerminal';
import { RetroJournal } from './components/RetroJournal';
import { playRetroClickSound } from './utils/audioSynth';
import { Sparkles, Radio, Music, ShieldCheck } from 'lucide-react';

export default function App() {
  // Application State
  const [activeTheme, setActiveTheme] = useState<ThemeType>('midnight');
  const [crtEffects, setCrtEffects] = useState<CrtEffects>({
    crtOverlay: true,
    vhsBar: true,
    screenFlicker: true,
    rgbShift: false,
    curvedScreen: false,
  });

  const [quotes, setQuotes] = useState<string[]>(DEFAULT_QUOTES);
  const [currentPlaylist, setCurrentPlaylist] = useState<PlaylistPreset>(
    PRESET_PLAYLISTS[0]
  );
  const [currentTrack, setCurrentTrack] = useState<LofiTrack>(
    PRESET_PLAYLISTS[0].tracks[0]
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const [ambientState, setAmbientState] = useState<AmbientState>({
    rainVolume: 0,
    vinylVolume: 0.15,
    tapeHissVolume: 0.1,
    cricketsVolume: 0,
    lofiFilterEnabled: false,
  });

  const [cassetteConfig, setCassetteConfig] = useState<CassetteCustomization>({
    bodyColor: '#222226',
    accentColor: '#44444e',
    labelTitle: 'LOFI MIX VOL. 1',
    labelSubtitle: 'Retro Aesthetic',
    sticker: 'star',
    tapeSpeed: 1.0,
  });

  const [isEjected, setIsEjected] = useState(false);

  // Keyboard interaction handler from prompt
  useEffect(() => {
    const handleKeyInteraction = () => {
      playRetroClickSound();
      // CRT Flash effect on keydown
      const overlay = document.querySelector('.crt-overlay') as HTMLElement;
      if (overlay) {
        overlay.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
        setTimeout(() => {
          overlay.style.backgroundColor = '';
        }, 50);
      }
    };

    window.addEventListener('keydown', handleKeyInteraction);
    return () => window.removeEventListener('keydown', handleKeyInteraction);
  }, []);

  // Track navigation
  const handleNextTrack = () => {
    const tracks = currentPlaylist.tracks;
    const currentIndex = tracks.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % tracks.length;
    setCurrentTrack(tracks[nextIndex]);
  };

  const handlePrevTrack = () => {
    const tracks = currentPlaylist.tracks;
    const currentIndex = tracks.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + tracks.length) % tracks.length;
    setCurrentTrack(tracks[prevIndex]);
  };

  const handleSelectPlaylist = (playlist: PlaylistPreset) => {
    setCurrentPlaylist(playlist);
    if (playlist.tracks.length > 0) {
      setCurrentTrack(playlist.tracks[0]);
    }
  };

  const handleAddQuote = (newQuote: string) => {
    setQuotes((prev) => [...prev, newQuote]);
  };

  // Background Theme Gradients
  const getThemeBackground = () => {
    switch (activeTheme) {
      case 'synthwave':
        return 'bg-gradient-to-b from-[#2b003b] via-[#120024] to-[#05000d]';
      case 'vaporwave':
        return 'bg-gradient-to-b from-[#0f242e] via-[#1a0f2b] to-[#08020f]';
      case 'amber':
        return 'bg-gradient-to-b from-[#2b1700] via-[#120a00] to-[#050200]';
      case 'cyberpunk':
        return 'bg-gradient-to-b from-[#022115] via-[#01120b] to-[#000503]';
      case 'autumn':
        return 'bg-gradient-to-b from-[#2b1609] via-[#140a04] to-[#050201]';
      case 'midnight':
      default:
        return 'bg-gradient-to-b from-[#1c0033] via-[#0b001a] to-[#000000]';
    }
  };

  const getTitleGlowClass = () => {
    switch (activeTheme) {
      case 'amber':
        return 'text-amber-400 glow-amber';
      case 'cyberpunk':
        return 'text-emerald-400 glow-green';
      case 'vaporwave':
        return 'text-cyan-300 glow-cyan';
      default:
        return 'text-cyan-400 glow-cyan';
    }
  };

  return (
    <div
      className="min-h-screen w-full bg-[#080808] text-white relative flex flex-col items-center justify-between p-4 sm:p-8 overflow-hidden select-none transition-colors duration-700 font-sans"
    >
      {/* Background Ambient Glow Orbs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 glow-blue-bg rounded-full pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 glow-pink-bg rounded-full pointer-events-none" />

      {/* CRT Scanline & VHS Effects */}
      {crtEffects.crtOverlay && <div className="crt-overlay" />}
      {crtEffects.vhsBar && <div className="crt-vhs-lines" />}

      {/* Top Header Bar */}
      <header className="w-full max-w-6xl flex flex-wrap items-start justify-between gap-4 z-20 pt-2">
        {/* Status Indicators (Top Left) */}
        <div className="space-y-1 bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            <span className="text-[10px] tracking-[0.3em] font-medium text-emerald-500 font-mono-tech">
              SIGNAL: STABLE
            </span>
          </div>
          <div className="text-[10px] tracking-[0.3em] opacity-50 uppercase text-neutral-300 font-mono-tech flex items-center gap-2">
            <span>MODE: NOSTALGIA</span>
            <span>•</span>
            <span>{cassetteConfig.tapeSpeed}x SPEED</span>
          </div>
        </div>

        {/* Brand & Action Tools (Top Right) */}
        <div className="flex flex-col items-end gap-3">
          <div className="text-right">
            <h1 className="text-xl sm:text-2xl font-light tracking-[0.25em] uppercase text-neutral-100">
              RetroShreyan
            </h1>
            <div className="h-[1px] w-12 bg-fuchsia-500 ml-auto mt-1" />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <AmbientMixer
              ambientState={ambientState}
              onAmbientChange={setAmbientState}
            />
            <RetroJournal />
            <RetroTerminal
              onTogglePlay={() => setIsPlaying(!isPlaying)}
              onNextTrack={handleNextTrack}
              onPrevTrack={handlePrevTrack}
              currentTrackTitle={currentTrack.title}
              activeTheme={activeTheme}
            />
            <CrtSettings
              crtEffects={crtEffects}
              onCrtChange={setCrtEffects}
              activeTheme={activeTheme}
              onThemeChange={setActiveTheme}
              cassetteConfig={cassetteConfig}
              onCassetteConfigChange={setCassetteConfig}
              onAutoStopTimer={() => setIsPlaying(false)}
            />
          </div>
        </div>
      </header>

      {/* Central Interactive Content */}
      <main className="w-full max-w-4xl flex flex-col items-center justify-center my-auto py-4 z-20 space-y-4">
        {/* Floating Cassette Component */}
        <FloatingCassette
          isPlaying={isPlaying}
          trackTitle={currentTrack.title}
          artistName={currentTrack.artist}
          customization={cassetteConfig}
          onEjectToggle={() => setIsEjected(!isEjected)}
          isEjected={isEjected}
        />

        {/* Visualizer Equalizer */}
        <Visualizer isPlaying={isPlaying} barCount={20} />

        {/* Retro Quotes Section */}
        <RetroQuotes quotes={quotes} onAddQuote={handleAddQuote} />

        {/* Subtle Tap Message */}
        <div className="text-[10px] tracking-[0.4em] uppercase font-medium opacity-40 flex items-center gap-2 pt-2 text-neutral-300">
          <Music className="w-3.5 h-3.5 text-cyan-400" />
          <span>PRESS ANY KEY TO PAUSE TIME // NOSTALGIA 44.1kHz</span>
        </div>
      </main>

      {/* Bottom Sticky Player Container */}
      <footer className="w-full max-w-5xl z-30 pt-2 pb-2">
        <AudioPlayer
          currentTrack={currentTrack}
          currentPlaylist={currentPlaylist}
          isPlaying={isPlaying}
          onPlayStateChange={setIsPlaying}
          onSelectTrack={setCurrentTrack}
          onNextTrack={handleNextTrack}
          onPrevTrack={handlePrevTrack}
          onSelectPlaylist={handleSelectPlaylist}
          tapeSpeed={cassetteConfig.tapeSpeed}
          onSpeedChange={(spd) =>
            setCassetteConfig((prev) => ({ ...prev, tapeSpeed: spd }))
          }
        />
      </footer>
    </div>
  );
}
