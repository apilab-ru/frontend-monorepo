import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal, OnDestroy, Signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { MatButton, MatMiniFabButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { EMPTY, map, switchMap } from 'rxjs';
import { LyricsConfig, Song } from '../../interface';
import { SONG_SEARCH_URL } from '../../const';
import { LyricsService } from '../../services/lyrics.service';
import { SpeechService } from '../../services/speech.service';
import { RecognitionService } from '../../services/recognition.service';

@Component({
  selector: 'sl-song-progress',
  imports: [MatButton, MatMiniFabButton, MatCheckbox],
  templateUrl: './song-progress.component.html',
  styleUrls: ['./song-progress.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SongProgressComponent implements OnDestroy {
  song = input.required<Song>();

  currentStep = linkedSignal<Song, number>({ source: this.song, computation: () => 1 });
  isProgress = linkedSignal<Song, boolean>({ source: this.song, computation: () => false });
  stepsCount = computed(() => this.song().original.length);
  currentLine = computed(() => this.song().original[this.currentStep() - 1] ?? null);
  progressPercents = computed(() => (this.currentStep() / this.stepsCount()) * 100);
  songLink = computed(() => SONG_SEARCH_URL + encodeURIComponent(`${this.song().artist} ${this.song().name}`));
  currentSpeech: Signal<string>;
  config: Signal<LyricsConfig>;

  private lyricsService = inject(LyricsService);
  private speechService = inject(SpeechService);
  private recognitionService = inject(RecognitionService);

  constructor() {
    this.currentSpeech = this.recognitionService.currentSpeech;
    this.config = this.lyricsService.config;
    this.runPractice();
  }

  ngOnDestroy(): void {
    this.speechService.stop();
    this.recognitionService.stop();
  }

  start(): void {
    this.speechService.stop();
    this.recognitionService.stop();
    this.isProgress.set(true);
  }

  pause(): void {
    this.isProgress.set(false);
    this.speechService.stop();
  }

  skip(): void {
    if (this.recognitionService.isRecognizing) {
      this.recognitionService.stop();
      this.increaseStep();
    } else {
      this.speechService.stop();
    }
  }

  setStep(step: number): void {
    if (Number.isInteger(step) && step >= 1 && step <= this.stepsCount()) {
      this.speechService.stop();
      this.currentStep.set(step);
    }
  }

  increaseStep(): void {
    this.setStep(this.currentStep() + 1);
  }

  decreaseStep(): void {
    this.setStep(this.currentStep() - 1);
  }

  updateConfig(patch: Partial<LyricsConfig>): void {
    this.lyricsService.updateConfig(patch);
  }

  private runPractice(): void {
    const practice = computed(() => ({
      song: this.song(),
      step: this.currentStep(),
      isProgress: this.isProgress(),
    }));

    toObservable(practice).pipe(
      switchMap(({ song, step, isProgress }) => isProgress
        ? this.lyricsService.practiceLine(song, step).pipe(map(() => step))
        : EMPTY),
      takeUntilDestroyed(),
    ).subscribe((step) => this.completeStep(step));
  }

  private completeStep(step: number): void {
    if (step < this.stepsCount()) {
      this.currentStep.set(step + 1);
    } else {
      this.isProgress.set(false);
    }
  }
}
