export type ThemeType = 'midnight' | 'synthwave' | 'vaporwave' | 'amber' | 'autumn' | 'cyberpunk';

export interface LofiTrack {
  id: string;
  title: string;
  artist: string;
  youtubeId: string;
  category: 'lofi' | 'bollywood' | 'synthwave' | 'ambient' | 'chill';
  thumbnailUrl?: string;
}

export interface PlaylistPreset {
  id: string;
  name: string;
  description: string;
  playlistId?: string;
  tracks: LofiTrack[];
}

export interface AmbientState {
  rainVolume: number; // 0 to 1
  vinylVolume: number; // 0 to 1
  tapeHissVolume: number; // 0 to 1
  cricketsVolume: number; // 0 to 1
  lofiFilterEnabled: boolean; // Low-pass muffling effect
}

export interface CassetteCustomization {
  bodyColor: string;
  accentColor: string;
  labelTitle: string;
  labelSubtitle: string;
  sticker: 'none' | 'heart' | 'star' | 'cassette' | 'cat' | 'coffee' | 'skull';
  tapeSpeed: number; // 0.8, 1.0, 1.25
}

export interface CrtEffects {
  crtOverlay: boolean;
  vhsBar: boolean;
  screenFlicker: boolean;
  rgbShift: boolean;
  curvedScreen: boolean;
}
