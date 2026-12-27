import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AudioControlService {
  private audio = new Audio();

  play(src: string): Observable<void> {
    return new Observable<void>((subscriber) => {
      const onEnded = (): void => {
        subscriber.next();
        subscriber.complete();
      };

      this.audio.src = src;
      this.audio.addEventListener('ended', onEnded);
      this.audio.play().catch((error) => subscriber.error(error));

      return () => {
        this.audio.removeEventListener('ended', onEnded);
        this.audio.pause();
      };
    });
  }
}
