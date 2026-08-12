import React, { useEffect, useRef, useState } from 'react';
import { LofiTrack, PlaylistPreset } from '../types';
import { PRESET_PLAYLISTS } from '../data/lofiTracks';
import { playRetroClickSound, playTapeSnapSound } from '../utils/audioSynth';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ListMusic,
  Tv,
  Plus,
  Zap,
  Disc,
  Radio,
} from 'lucide-react';

interface AudioPlayerProps {
  currentTrack: LofiTrack;
  currentPlaylist: PlaylistPreset;
  isPlaying: boolean;
  onPlayStateChange: (playing: boolean) => void;
  onSelectTrack: (track: LofiTrack) => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onSelectPlaylist: (playlist: PlaylistPreset) => void;
  tapeSpeed: number;
  onSpeedChange: (speed: number) => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  currentTrack,
  currentPlaylist,
  isPlaying,
  onPlayStateChange,
  onSelectTrack,
  onNextTrack,
  onPrevTrack,
  onSelectPlaylist,
  tapeSpeed,
  onSpeedChange,
}) => {
  const [player, setPlayer] = useState<any>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [showTvPreview, setShowTvPreview] = useState(false);
  const [customYtInput, setCustomYtInput] = useState('');
  const [customYtTitle, setCustomYtTitle] = useState('');

  const iframeRef = useRef<HTMLDivElement>(null);
  const progressIntervalRef = useRef<number | null>(null);

  // Initialize YouTube Iframe API
  useEffect(() => {
    let ytPlayer: any = null;

    const initPlayer = () => {
      if (!window.YT || !window.YT.Player) return;

      ytPlayer = new window.YT.Player('yt-hidden-player', {
        height: '100%',
        width: '100%',
        videoId: currentTrack.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
        },
        events: {
          onReady: (event: any) => {
            setPlayer(event.target);
            event.target.setVolume(volume);
            setDuration(event.target.getDuration() || 180);
          },
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              onPlayStateChange(true);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              onPlayStateChange(false);
              if (event.data === window.YT.PlayerState.ENDED) {
                onNextTrack();
              }
            }
          },
        },
      });
    };

    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      window.onYouTubeIframeAPIReady = () => initPlayer();
    } else {
      initPlayer();
    }

    return () => {
      if (ytPlayer && ytPlayer.destroy) {
        ytPlayer.destroy();
      }
    };
  }, []);

  // Sync track change
  useEffect(() => {
    if (player && currentTrack) {
      if (player.loadVideoById) {
        player.loadVideoById(currentTrack.youtubeId);
        if (isPlaying) {
          player.playVideo();
        }
      }
    }
  }, [currentTrack.youtubeId]);

  // Sync play/pause with prop
  useEffect(() => {
    if (player && player.getPlayerState) {
      const state = player.getPlayerState();
      if (isPlaying && state !== window.YT?.PlayerState?.PLAYING) {
        player.playVideo();
      } else if (!isPlaying && state === window.YT?.PlayerState?.PLAYING) {
        player.pauseVideo();
      }
    }
  }, [isPlaying]);

  // Sync tape speed playback rate
  useEffect(() => {
    if (player && player.setPlaybackRate) {
      player.setPlaybackRate(tapeSpeed);
    }
  }, [tapeSpeed, player]);

  // Progress Interval
  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = window.setInterval(() => {
        if (player && player.getCurrentTime) {
          setCurrentTime(player.getCurrentTime() || 0);
          setDuration(player.getDuration() || 180);
        }
      }, 1000);
    } else {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPlaying, player]);

  const togglePlay = () => {
    playRetroClickSound();
    if (!player) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    if (player && player.setVolume) {
      player.setVolume(val);
      if (val === 0) {
        setIsMuted(true);
        player.mute();
      } else if (isMuted) {
        setIsMuted(false);
        player.unMute();
      }
    }
  };

  const toggleMute = () => {
    playRetroClickSound();
    if (!player) return;
    if (isMuted) {
      player.unMute();
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!player || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = clickX / rect.width;
    const seekTime = ratio * duration;
    setCurrentTime(seekTime);
    player.seekTo(seekTime, true);
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Helper to parse YouTube ID from video or playlist URL
  const handleAddCustomTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customYtInput.trim()) return;

    let ytId = customYtInput.trim();
    if (ytId.includes('v=')) {
      ytId = ytId.split('v=')[1]?.split('&')[0] || ytId;
    } else if (ytId.includes('youtu.be/')) {
      ytId = ytId.split('youtu.be/')[1]?.split('?')[0] || ytId;
    }

    const newTrack: LofiTrack = {
      id: `custom-${Date.now()}`,
      title: customYtTitle.trim() || 'Custom Lofi Track',
      artist: 'User Choice',
      youtubeId: ytId,
      category: 'lofi',
    };

    onSelectTrack(newTrack);
    setCustomYtInput('');
    setCustomYtTitle('');
    setShowPlaylistModal(false);
    playTapeSnapSound();
  };

  return (
    <>
      {/* Hidden or Popout TV Container for YouTube Iframe */}
      <div
        className={
          showTvPreview
            ? 'fixed top-20 right-4 sm:right-8 z-50 w-72 sm:w-80 h-48 bg-zinc-900 rounded-xl p-2 border-2 border-cyan-500 shadow-2xl box-glow-cyan'
            : 'absolute opacity-0 pointer-events-none w-1 h-1 overflow-hidden'
        }
      >
        {showTvPreview && (
          <div className="flex justify-between items-center mb-1 px-1">
            <div className="flex items-center gap-1.5 text-xs font-mono-tech text-cyan-400">
              <Tv className="w-3.5 h-3.5" /> RETRO TV PREVIEW
            </div>
            <button
              onClick={() => setShowTvPreview(false)}
              className="text-xs text-zinc-400 hover:text-white"
            >
              ✕
            </button>
          </div>
        )}
        <div className="w-full h-full rounded overflow-hidden relative bg-black">
          <div id="yt-hidden-player" ref={iframeRef} className="w-full h-full" />
        </div>
      </div>

      {/* Main Glassmorphism Player Container */}
      <div className="w-full max-w-xl mx-auto bg-zinc-900/80 backdrop-blur-xl border border-zinc-700/60 rounded-2xl p-4 sm:p-5 shadow-2xl z-30 space-y-3 relative">
        {/* Top Info Bar */}
        <div className="flex justify-between items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <Radio className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
              <span className="font-mono-tech text-[11px] tracking-wider text-pink-400 font-bold uppercase truncate">
                {currentPlaylist.name}
              </span>
            </div>
            <h2 className="font-outfit text-base sm:text-lg font-bold text-white truncate leading-snug">
              {currentTrack.title}
            </h2>
            <p className="font-outfit text-xs text-zinc-400 truncate">
              {currentTrack.artist}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playRetroClickSound();
                setShowTvPreview(!showTvPreview);
              }}
              title="Toggle Retro TV Video Preview"
              className={`p-2 rounded-lg border text-xs font-mono-tech transition-colors ${
                showTvPreview
                  ? 'bg-cyan-950 border-cyan-500 text-cyan-400 box-glow-cyan'
                  : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:text-white'
              }`}
            >
              <Tv className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                playRetroClickSound();
                setShowPlaylistModal(true);
              }}
              title="Open Playlist Selector"
              className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 hover:text-pink-400 transition-colors flex items-center gap-1 text-xs font-mono-tech"
            >
              <ListMusic className="w-4 h-4 text-pink-400" />
            </button>
          </div>
        </div>

        {/* Scrubbing Progress Bar */}
        <div className="space-y-1">
          <div
            onClick={handleSeek}
            className="w-full h-2 bg-zinc-800 rounded-full cursor-pointer overflow-hidden border border-zinc-700/50 group relative"
          >
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 rounded-full transition-all duration-300"
              style={{
                width: `${duration ? (currentTime / duration) * 100 : 0}%`,
              }}
            />
          </div>
          <div className="flex justify-between items-center text-[11px] font-mono-tech text-zinc-400">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Central Audio Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Tape Speed Selector */}
          <div className="flex items-center gap-1 bg-zinc-950/80 p-1 rounded-lg border border-zinc-800">
            <Zap className="w-3 h-3 text-amber-400 ml-1" />
            {[0.8, 1.0, 1.25].map((spd) => (
              <button
                key={spd}
                onClick={() => {
                  playRetroClickSound();
                  onSpeedChange(spd);
                }}
                className={`px-1.5 py-0.5 text-[10px] font-mono-tech rounded transition-colors ${
                  tapeSpeed === spd
                    ? 'bg-amber-500 text-black font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {/* Playback Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                playRetroClickSound();
                onPrevTrack();
              }}
              className="p-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white transition-all active:scale-95 border border-zinc-700"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              onClick={togglePlay}
              className="p-3.5 rounded-full bg-gradient-to-tr from-pink-500 to-cyan-400 hover:from-pink-600 hover:to-cyan-500 text-black font-bold shadow-lg box-glow-pink transition-all active:scale-95"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-black" />
              ) : (
                <Play className="w-5 h-5 fill-black ml-0.5" />
              )}
            </button>

            <button
              onClick={() => {
                playRetroClickSound();
                onNextTrack();
              }}
              className="p-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white transition-all active:scale-95 border border-zinc-700"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2 min-w-[120px]">
            <button
              onClick={toggleMute}
              className="text-zinc-400 hover:text-pink-400 transition-colors"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-red-400" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-20 h-1.5 accent-pink-500 bg-zinc-800 rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Playlist & Track Picker Modal */}
      {showPlaylistModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-lg p-5 max-h-[85vh] overflow-y-auto space-y-5 shadow-2xl relative">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Disc className="w-5 h-5 text-pink-500" />
                <h3 className="font-vt323 text-2xl font-bold text-white tracking-wider">
                  SELECT PLAYLIST / TRACK
                </h3>
              </div>
              <button
                onClick={() => setShowPlaylistModal(false)}
                className="text-zinc-400 hover:text-white p-1 rounded-md"
              >
                ✕
              </button>
            </div>

            {/* Presets List */}
            <div className="space-y-4">
              <h4 className="font-mono-tech text-xs text-zinc-400 tracking-wider uppercase">
                Curated Preset Playlists
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {PRESET_PLAYLISTS.map((preset) => (
                  <div
                    key={preset.id}
                    onClick={() => {
                      playTapeSnapSound();
                      onSelectPlaylist(preset);
                      setShowPlaylistModal(false);
                    }}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      currentPlaylist.id === preset.id
                        ? 'bg-pink-950/40 border-pink-500 box-glow-pink'
                        : 'bg-zinc-800/60 border-zinc-700/60 hover:bg-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <h5 className="font-outfit font-bold text-sm text-white">
                        {preset.name}
                      </h5>
                      <span className="font-mono-tech text-[10px] bg-zinc-900 text-zinc-300 px-2 py-0.5 rounded border border-zinc-700">
                        {preset.tracks.length} tracks
                      </span>
                    </div>
                    <p className="font-outfit text-xs text-zinc-400 mt-1">
                      {preset.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Playlist Tracks */}
            <div className="space-y-2">
              <h4 className="font-mono-tech text-xs text-zinc-400 tracking-wider uppercase">
                Tracks in {currentPlaylist.name}
              </h4>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {currentPlaylist.tracks.map((tr) => (
                  <button
                    key={tr.id}
                    onClick={() => {
                      playTapeSnapSound();
                      onSelectTrack(tr);
                      setShowPlaylistModal(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-colors ${
                      currentTrack.id === tr.id
                        ? 'bg-cyan-950/50 border-cyan-500 text-cyan-300 font-semibold'
                        : 'bg-zinc-800/40 border-zinc-700/40 hover:bg-zinc-800 text-zinc-300'
                    }`}
                  >
                    <span className="truncate pr-2">{tr.title}</span>
                    <span className="font-mono-tech text-[10px] text-zinc-500 shrink-0">
                      {tr.artist}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom YouTube URL Loader */}
            <div className="border-t border-zinc-800 pt-3">
              <h4 className="font-mono-tech text-xs text-zinc-400 tracking-wider uppercase mb-2">
                Add Any YouTube Lofi Video ID / Link
              </h4>
              <form onSubmit={handleAddCustomTrack} className="space-y-2">
                <input
                  type="text"
                  placeholder="Paste YouTube Video URL or ID (e.g. jfKfPfyJRdk)"
                  value={customYtInput}
                  onChange={(e) => setCustomYtInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500 font-mono-tech"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Custom Title (Optional)"
                    value={customYtTitle}
                    onChange={(e) => setCustomYtTitle(e.target.value)}
                    className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500 font-outfit"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white font-mono-tech text-xs rounded-lg font-bold transition-colors flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" /> LOAD TRACK
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
