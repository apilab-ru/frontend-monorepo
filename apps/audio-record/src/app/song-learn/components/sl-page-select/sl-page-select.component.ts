import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Song } from '../../interface';
import { SONG_COVERS_PATH } from '../../const';
import { SongsListService } from '../../services/songs-list.service';
import { BreakpointsService } from '../../services/breakpoints.service';
import { SongProgressComponent } from '../song-progress/song-progress.component';

@Component({
  selector: 'sl-page-select',
  imports: [MatFormField, MatLabel, MatSuffix, MatInput, MatIconButton, MatIcon, SongProgressComponent],
  templateUrl: './sl-page-select.component.html',
  styleUrls: ['./sl-page-select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlPageSelectComponent {
  search = signal('');
  songs = computed(() => this.songListService.filter(this.songListService.songs(), this.search()));
  currentSong = signal<Song | null>(null);
  coversPath = SONG_COVERS_PATH;

  private songListService = inject(SongsListService);
  private breakpointsService = inject(BreakpointsService);
  private router = inject(Router);

  selectSong(song: Song): void {
    if (this.breakpointsService.isMobile()) {
      this.router.navigate(['/learn', song.id]);
    } else {
      this.currentSong.set(song);
    }
  }
}
