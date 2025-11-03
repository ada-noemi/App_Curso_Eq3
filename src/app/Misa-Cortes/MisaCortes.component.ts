import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { HeroComponent } from './hero/hero.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeroComponent
  ],
  templateUrl: './MisaCortes.component.html',
  styleUrls: ['./MisaCortes.component.scss']
})
export class MisaCortesComponent {}
