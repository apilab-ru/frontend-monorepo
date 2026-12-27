import { inject, Injectable, signal } from '@angular/core';
import { Observable, of, switchMap } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SpeechService } from './speech.service';
import { RecognitionService } from './recognition.service';
import { AudioControlService } from './audio-control.service';
import { clearLine, levenshtein } from './helpers';
import { ALLOWABLE_ERROR_MIN_COUNT, ALLOWABLE_ERROR_PERCENTS, AUDIO_BEEP, Lang, SpeechSpeed } from '../const';
import { COMMAND_SKIP } from '../consts/commands';
import { LyricsConfig, Song } from '../interface';

@Injectable({
  providedIn: 'root',
})
export class LyricsService {
  config = signal<LyricsConfig>({
    sayHitPercent: false,
    sayIntro: false,
  });

  private speechService = inject(SpeechService);
  private recognitionService = inject(RecognitionService);
  private audioControlService = inject(AudioControlService);
  private snackBar = inject(MatSnackBar);

  updateConfig(patch: Partial<LyricsConfig>): void {
    this.config.update((config) => ({ ...config, ...patch }));
  }

  /** Reads a line with its translation, then listens until the user repeats it or skips it. */
  practiceLine(song: Song, step: number): Observable<void> {
    return this.speechService.say(song.original[step - 1], Lang.en, SpeechSpeed.slow).pipe(
      switchMap(() => this.speechService.say(song.translate[step - 1], Lang.ru, SpeechSpeed.normal)),
      switchMap(() => this.tryLine(song, step)),
    );
  }

  private tryLine(song: Song, step: number, tryNumber = 1): Observable<void> {
    const line = clearLine(song.original[step - 1]);
    const intro$ = step === 1 && tryNumber === 1 && this.config().sayIntro
      ? this.speechService.say('Please try to say it after the beep', Lang.en)
      : of(undefined);

    return intro$.pipe(
      switchMap(() => this.speechService.say(line, Lang.en)),
      switchMap(() => this.audioControlService.play(AUDIO_BEEP)),
      switchMap(() => this.recognitionService.listen()),
      switchMap((speech) => this.checkSpeech(song, step, tryNumber, line, clearLine(speech))),
    );
  }

  private checkSpeech(song: Song, step: number, tryNumber: number, line: string, speech: string): Observable<void> {
    if (speech === COMMAND_SKIP) {
      return this.speechService.say(`You skip step ${step}`);
    }

    const diff = levenshtein(speech, line);
    const allowable = Math.max(
      Math.ceil(line.length * ALLOWABLE_ERROR_PERCENTS / 100),
      ALLOWABLE_ERROR_MIN_COUNT,
    );

    if (diff > allowable) {
      this.notify(`Try again, errors: ${diff} / ${allowable}`, 'error');

      return this.tryLine(song, step, tryNumber + 1);
    }

    const percent = Math.ceil((1 - +(diff / line.length).toFixed(2)) * 100);

    this.notify(`Success! You score: ${Math.ceil(percent / 10)}`, 'success');

    return this.config().sayHitPercent
      ? this.speechService.say(`Hit in ${percent} percent`)
      : of(undefined);
  }

  private notify(message: string, type: 'success' | 'error'): void {
    this.snackBar.open(message, undefined, {
      duration: 5000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: `snack-${type}`,
    });
  }
}
