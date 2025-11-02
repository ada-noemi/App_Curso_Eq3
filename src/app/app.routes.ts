import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NoemiRenteriaComponent } from './noemi-renteria/noemi-renteria.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'noemi-renteria', component: NoemiRenteriaComponent }
];
