import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Lang, SpeechSpeed } from '../const';

@Injectable({
  providedIn: 'root',
})
export class SpeechService {
  /** Completes when the message has been spoken or speech was cancelled via {@link stop}. */
  say(message: string, lang: Lang = Lang.en, speed: SpeechSpeed = SpeechSpeed.slow): Observable<void> {
    return new Observable<void>((subscriber) => {
      const utterance = new SpeechSynthesisUtterance(message);
      const finish = (): void => {
        subscriber.next();
        subscriber.complete();
      };

      utterance.lang = lang;
      utterance.rate = speed;
      utterance.onend = finish;
      utterance.onerror = finish;
      speechSynthesis.speak(utterance);

      return () => {
        utterance.onend = null;
        utterance.onerror = null;
      };
    });
  }

  stop(): void {
    speechSynthesis.cancel();
  }
}
