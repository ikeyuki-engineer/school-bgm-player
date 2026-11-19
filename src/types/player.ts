export type RepeatMode = 'playlist' | 'single';

export interface Track {
  id: number;
  title: string;
  filename: string;
  src: string;
}

export interface PlayerSettings {
  lastTrackIndex: number;
  repeatMode: RepeatMode;
}
