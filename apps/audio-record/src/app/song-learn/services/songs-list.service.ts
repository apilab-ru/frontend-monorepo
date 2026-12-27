import { inject, Injectable, Signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { Song } from '../interface';
import { SONGS_URL } from '../const';

@Injectable({
  providedIn: 'root',
})
export class SongsListService {
  songs: Signal<Song[]>;

  private httpClient = inject(HttpClient);

  constructor() {
    this.songs = toSignal(this.httpClient.get<Song[]>(SONGS_URL), { initialValue: [] });
  }

  filter(songs: Song[], input: string): Song[] {
    const search = input.trim().toLowerCase();

    if (!search) {
      return songs;
    }

    return songs.filter((song) => song.name.toLowerCase().includes(search)
      || song.artist.toLowerCase().includes(search));
  }
}
