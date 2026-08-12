import { LofiTrack, PlaylistPreset } from '../types';

export const DEFAULT_QUOTES = [
  "Abhi na jao chhod kar...",
  "Zindagi ki rahon mein...",
  "Mitwa... kahe dhadkan tujhe...",
  "Tere mere honthon pe...",
  "Lofi vibes, retro heart.",
  "Pixelated memories.",
  "Cassette tapes & rainy days.",
  "Pal pal dil ke paas, tum rehti ho...",
  "Chhookar mere man ko, kiya tune kya ishara...",
  "Lag jaa gale ke phir ye haseen raat ho na ho...",
  "Midnight coffee and distant city lights.",
  "Rewinding memories, one track at a time."
];

export const PRESET_PLAYLISTS: PlaylistPreset[] = [
  {
    id: 'retro-shreyan-vol1',
    name: 'RetroShreyan Vol. 1',
    description: 'The ultimate nostalgic lofi selection with retro Bollywood & chill beats',
    playlistId: 'PLVeY0XJJSxJMh2rXK2Taby1v23kj3P5_N',
    tracks: [
      {
        id: 'track-1',
        title: 'Retro Bollywood Lofi Chill Vibes',
        artist: 'RetroShreyan',
        youtubeId: 'jfKfPfyJRdk', // Lofi Girl Radio 24/7 or custom
        category: 'bollywood'
      },
      {
        id: 'track-2',
        title: 'Abhi Na Jao Chhod Kar (Lofi Flip)',
        artist: 'Nostalgia Lofi',
        youtubeId: '5qap5aO4i9A',
        category: 'bollywood'
      },
      {
        id: 'track-3',
        title: 'Late Night Coffee & Nostalgia',
        artist: 'Chillhop Beats',
        youtubeId: 'TURbeWK2wwg',
        category: 'lofi'
      },
      {
        id: 'track-4',
        title: 'Lag Jaa Gale (Midnight Chill Lofi)',
        artist: 'Retro Waves',
        youtubeId: 'DWcJFNfaw9c',
        category: 'bollywood'
      }
    ]
  },
  {
    id: 'lofi-girl-247',
    name: 'Lofi Girl - Beats to Study/Relax',
    description: '24/7 relaxing lofi hip hop radio',
    tracks: [
      {
        id: 'lg-1',
        title: 'lofi hip hop radio - beats to relax/study to',
        artist: 'Lofi Girl',
        youtubeId: 'jfKfPfyJRdk',
        category: 'lofi'
      },
      {
        id: 'lg-2',
        title: 'synthwave radio - chill / retro beats',
        artist: 'Lofi Girl Synthwave',
        youtubeId: '4xDzrJKXOOY',
        category: 'synthwave'
      },
      {
        id: 'lg-3',
        title: 'peaceful piano radio - music to focus',
        artist: 'Lofi Girl Sleep',
        youtubeId: '2OEL4P1rlo0',
        category: 'chill'
      }
    ]
  },
  {
    id: 'synthwave-80s',
    name: '80s Synthwave & Retrowave',
    description: 'Neon synth beats, midnight highway drives, analog dreams',
    tracks: [
      {
        id: 'synth-1',
        title: 'Midnight Synthwave Drive',
        artist: 'Retro Neon',
        youtubeId: 'MVPTGNGiI-4',
        category: 'synthwave'
      },
      {
        id: 'synth-2',
        title: 'Cyberpunk Chill Lofi',
        artist: 'Analog Dreams',
        youtubeId: '4xDzrJKXOOY',
        category: 'synthwave'
      }
    ]
  },
  {
    id: 'rainy-cafe',
    name: 'Rainy Cafe & Coffee Shop Lofi',
    description: 'Cozy fireplace, gentle rain outside, warm acoustic lofi',
    tracks: [
      {
        id: 'rain-1',
        title: 'Cozy Coffee Shop Lofi Beats',
        artist: 'Cafe Lofi',
        youtubeId: 'lP26UCnoH9s',
        category: 'ambient'
      },
      {
        id: 'rain-2',
        title: 'Rainy Night Lofi Hip Hop',
        artist: 'Sleepy Beats',
        youtubeId: 'HDhR2Yhn184',
        category: 'ambient'
      }
    ]
  }
];
