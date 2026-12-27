export interface Song {
  id: number;
  name: string;
  cover: string;
  artist: string;
  original: string[];
  translate: string[];
}

export interface MenuItem {
  path: string;
  name: string;
}

export interface LyricsConfig {
  sayHitPercent: boolean;
  sayIntro: boolean;
}
