import { ChangeDetectionStrategy, Component, computed, inject, input, Signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { Song } from '../../interface';
import { SongsListService } from '../../services/songs-list.service';
import { SongProgressComponent } from '../song-progress/song-progress.component';

@Component({
  selector: 'sl-page-learn',
  imports: [MatFormField, MatLabel, MatSelect, MatOption, SongProgressComponent],
  templateUrl: './sl-page-learn.component.html',
  styleUrls: ['./sl-page-learn.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlPageLearnComponent {
  id = input<string>();

  currentSongId = computed(() => {
    const id = Number(this.id());

    return Number.isInteger(id) && id > 0 ? id : null;
  });
  currentSong = computed(() => this.songs().find((song) => song.id === this.currentSongId()) ?? null);
  songs: Signal<Song[]>;

  private songsListService = inject(SongsListService);
  private router = inject(Router);

  constructor() {
    this.songs = this.songsListService.songs;
  }

  selectSong(songId: number): void {
    this.router.navigate(['/learn', songId]);
  }
}
