import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CassetteCustomization } from '../types';
import { playTapeSnapSound, playRetroClickSound } from '../utils/audioSynth';
import { Heart, Star, Disc, Cat, Coffee, Skull, Sparkles } from 'lucide-react';

interface FloatingCassetteProps {
  isPlaying: boolean;
  trackTitle: string;
  artistName?: string;
  customization: CassetteCustomization;
  onEjectToggle?: () => void;
  isEjected?: boolean;
}

export const FloatingCassette: React.FC<FloatingCassetteProps> = ({
  isPlaying,
  trackTitle,
  artistName = 'RetroShreyan',
  customization,
  onEjectToggle,
  isEjected = false,
}) => {
  const [rotateDeg, setRotateDeg] = useState(0);

  const handleCassetteClick = () => {
    playRetroClickSound();
    // Random subtle wobble degree on click
    const newRot = (Math.random() * 12 - 6);
    setRotateDeg(newRot);
  };

  const renderStickerIcon = () => {
    switch (customization.sticker) {
      case 'heart':
        return <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />;
      case 'star':
        return <Star className="w-4 h-4 text-amber-400 fill-amber-400" />;
      case 'cat':
        return <Cat className="w-4 h-4 text-cyan-400" />;
      case 'coffee':
        return <Coffee className="w-4 h-4 text-amber-600" />;
      case 'skull':
        return <Skull className="w-4 h-4 text-purple-400" />;
      case 'cassette':
        return <Disc className="w-4 h-4 text-pink-400" />;
      default:
        return null;
    }
  };

  // Speed class mapping
  const spinSpeedClass = isPlaying
    ? customization.tapeSpeed > 1
      ? 'animate-spin-tape-fast'
      : 'animate-spin-tape'
    : '';

  return (
    <div className="relative flex flex-col items-center justify-center my-6 z-10 perspective-1000">
      <motion.div
        animate={{
          y: isPlaying ? [0, -12, 0] : [0, -5, 0],
          rotateX: [3, -3, 3],
          rotateZ: rotateDeg,
          scale: isEjected ? 0.6 : 1,
          opacity: isEjected ? 0.3 : 1,
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          rotateX: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          rotateZ: { type: 'spring', stiffness: 200, damping: 15 },
          scale: { duration: 0.4 },
        }}
        onClick={handleCassetteClick}
        className="relative w-[320px] sm:w-[360px] h-[210px] sm:h-[230px] rounded-xl p-3 shadow-2xl cursor-pointer select-none border-4 transition-colors duration-300"
        style={{
          backgroundColor: customization.bodyColor || '#222226',
          borderColor: customization.accentColor || '#383842',
          boxShadow: isPlaying
            ? '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(255, 0, 255, 0.25)'
            : '0 15px 35px rgba(0,0,0,0.7)',
        }}
      >
        {/* Screw Details in corners */}
        <div className="absolute top-2 left-2 w-2 h-2 rounded-full border border-gray-600 bg-gray-800 flex items-center justify-center">
          <div className="w-1.5 h-[1px] bg-gray-400 transform rotate-45" />
        </div>
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full border border-gray-600 bg-gray-800 flex items-center justify-center">
          <div className="w-1.5 h-[1px] bg-gray-400 transform -rotate-45" />
        </div>
        <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full border border-gray-600 bg-gray-800 flex items-center justify-center">
          <div className="w-1.5 h-[1px] bg-gray-400 transform rotate-12" />
        </div>
        <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full border border-gray-600 bg-gray-800 flex items-center justify-center">
          <div className="w-1.5 h-[1px] bg-gray-400 transform rotate-90" />
        </div>

        {/* Cassette Top Label Container */}
        <div className="w-full bg-slate-100 dark:bg-zinc-200 rounded-md p-2 text-zinc-900 border-b-4 border-pink-500 shadow-inner flex flex-col justify-between h-[115px] relative overflow-hidden">
          {/* Subtle paper texture overlay */}
          <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-red-500 via-amber-500 via-green-500 to-blue-500 pointer-events-none" />

          {/* Sticker display if active */}
          {customization.sticker !== 'none' && (
            <div className="absolute top-1 right-2 bg-white/80 p-1 rounded-md shadow-sm border border-zinc-300">
              {renderStickerIcon()}
            </div>
          )}

          {/* Side A marker & Label text */}
          <div className="flex justify-between items-start border-b border-zinc-300 pb-1">
            <span className="font-press-start text-[10px] font-bold bg-zinc-900 text-white px-1.5 py-0.5 rounded">
              SIDE A
            </span>
            <span className="font-mono-tech text-xs tracking-wider text-zinc-600 font-semibold">
              HIGH BIAS CrO2
            </span>
          </div>

          <div className="my-auto px-1">
            <h3 className="font-vt323 text-2xl sm:text-3xl font-bold tracking-wider text-zinc-900 truncate leading-none">
              {customization.labelTitle || trackTitle || 'LOFI MIX VOL. 1'}
            </h3>
            <p className="font-outfit text-xs text-zinc-600 font-medium truncate mt-0.5">
              {customization.labelSubtitle || artistName}
            </p>
          </div>

          {/* Ribbon / Scale ticks */}
          <div className="w-full flex justify-between items-center px-1">
            <div className="flex gap-1">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-[2px] h-2 bg-zinc-400" />
              ))}
            </div>
            <span className="font-vt323 text-sm font-bold text-pink-600">60 MIN</span>
          </div>
        </div>

        {/* Cassette Reels & Tape Window Area */}
        <div className="mt-2.5 w-full flex items-center justify-between px-6 py-1.5 bg-zinc-900 rounded-md border border-zinc-700 shadow-inner relative">
          {/* Tape Ribbon visible behind wheels */}
          <div className="absolute inset-x-12 top-1/2 -translate-y-1/2 h-4 bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 opacity-90 border-y border-amber-800/40" />

          {/* Left Reel Wheel */}
          <div className="relative z-10 w-12 h-12 rounded-full bg-zinc-950 border-2 border-zinc-600 flex items-center justify-center shadow-md">
            <div
              className={`w-10 h-10 rounded-full border-2 border-dashed border-zinc-300 flex items-center justify-center bg-zinc-900 ${spinSpeedClass}`}
            >
              <div className="w-4 h-4 rounded-full bg-zinc-950 border border-zinc-500 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
              </div>
            </div>
          </div>

          {/* Tape Counter / Meter Window */}
          <div className="relative z-10 bg-zinc-950 px-3 py-1 rounded border border-zinc-800 text-center flex flex-col items-center">
            <span className="font-vt323 text-amber-400 text-base tracking-widest leading-none">
              {isPlaying ? '04:20' : 'STOP'}
            </span>
            <div className="flex gap-1 mt-1">
              <div className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-red-950'}`} />
              <div className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-green-500' : 'bg-green-950'}`} />
            </div>
          </div>

          {/* Right Reel Wheel */}
          <div className="relative z-10 w-12 h-12 rounded-full bg-zinc-950 border-2 border-zinc-600 flex items-center justify-center shadow-md">
            <div
              className={`w-10 h-10 rounded-full border-2 border-dashed border-zinc-300 flex items-center justify-center bg-zinc-900 ${spinSpeedClass}`}
            >
              <div className="w-4 h-4 rounded-full bg-zinc-950 border border-zinc-500 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trapezoid Cassette Head Shield */}
        <div className="mt-1.5 mx-auto w-3/4 h-3 bg-zinc-800 rounded-b border-t border-zinc-700 flex justify-around items-center px-4">
          <div className="w-2 h-1.5 bg-zinc-950 rounded-sm" />
          <div className="w-4 h-1.5 bg-amber-900/80 rounded-sm" />
          <div className="w-2 h-1.5 bg-zinc-950 rounded-sm" />
        </div>
      </motion.div>

      {/* Eject / Insert Button Badge */}
      {onEjectToggle && (
        <button
          onClick={() => {
            playTapeSnapSound();
            onEjectToggle();
          }}
          className="mt-3 px-3 py-1 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-pink-400 font-mono-tech text-xs flex items-center gap-1.5 transition-colors shadow-md backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          {isEjected ? 'INSERT TAPE' : 'EJECT TAPE'}
        </button>
      )}
    </div>
  );
};
