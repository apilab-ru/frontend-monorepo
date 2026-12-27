import { Injectable } from '@angular/core';

const DESKTOP_WIDTH = 1024;

@Injectable({
  providedIn: 'root',
})
export class BreakpointsService {
  isMobile(): boolean {
    return screen.width < DESKTOP_WIDTH;
  }
}
