import { Injectable, Signal, signal } from '@angular/core';
import { Observable, Subject, take } from 'rxjs';
import { Lang } from '../const';

const SpeechRecognitionApi = window.SpeechRecognition ?? window.webkitSpeechRecognition;

function isMobileDevice(): boolean {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}

@Injectable({
  providedIn: 'root',
})
export class RecognitionService {
  currentSpeech: Signal<string>;
  isRecognizing = false;

  private speech = signal('');
  private results = new Subject<string>();
  private recognition: SpeechRecognition | null;

  constructor() {
    this.currentSpeech = this.speech.asReadonly();
    this.recognition = this.createRecognition();
  }

  /** Starts recognition and emits the first final transcript; recognition stops on unsubscribe. */
  listen(): Observable<string> {
    return new Observable<string>((subscriber) => {
      const subscription = this.results.subscribe(subscriber);

      this.start();

      return () => {
        subscription.unsubscribe();
        this.stop();
      };
    }).pipe(take(1));
  }

  stop(): void {
    this.recognition?.abort();
    this.isRecognizing = false;
  }

  private start(): void {
    if (!this.recognition) {
      alert('Speech recognition is not supported in this browser.');

      return;
    }

    try {
      this.recognition.start();
      this.isRecognizing = true;
    } catch (error) {
      console.error(error);
      alert('Recognition not working!');
    }
  }

  private createRecognition(): SpeechRecognition | null {
    if (!SpeechRecognitionApi) {
      return null;
    }

    const recognition = new SpeechRecognitionApi();

    recognition.lang = Lang.en;
    recognition.continuous = true;
    recognition.interimResults = !isMobileDevice();
    recognition.onresult = (event) => this.handleResult(event);

    return recognition;
  }

  private handleResult(event: SpeechRecognitionEvent): void {
    const result = event.results[event.results.length - 1];
    const transcript = result[0].transcript;

    this.speech.set(transcript);

    if (result.isFinal) {
      this.results.next(transcript);
    }
  }
}
