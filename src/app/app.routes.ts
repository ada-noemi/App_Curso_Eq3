import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NoemiRenteriaComponent } from './noemi-renteria/noemi-renteria.component';
import { DylanAlmaguerComponent } from './dylan-almaguer/dylan_almaguer.component';
import { MaireneEspejelComponent } from './mairene-espejel/mairene-espejel';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'noemi-renteria', component: NoemiRenteriaComponent },
  { path: 'dylan-almaguer', component: DylanAlmaguerComponent },
  { path: 'mairene-espejel', component: MaireneEspejelComponent },
];
