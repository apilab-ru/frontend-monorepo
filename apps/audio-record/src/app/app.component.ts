import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MENU } from './app.routes';

@Component({
  selector: 'sl-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, MatButton],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  menu = MENU;
}
