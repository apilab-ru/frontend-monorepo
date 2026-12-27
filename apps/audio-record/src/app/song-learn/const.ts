export enum Lang {
  ru = 'ru-RU',
  en = 'en-EN',
}

export enum SpeechSpeed {
  normal = 1,
  slow = 0.7,
  verySlow = 0.5,
}

export const AUDIO_BEEP = './assets/sounds/beep.mp3';
export const SONGS_URL = './assets/songs/songs.json';
export const SONG_COVERS_PATH = './assets/songs/album/';
export const SONG_SEARCH_URL = 'https://music.yandex.ru/search?text=';

export const ALLOWABLE_ERROR_PERCENTS = 17;
export const ALLOWABLE_ERROR_MIN_COUNT = 2;
