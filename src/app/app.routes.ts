import { Routes } from '@angular/router';
import { DIEREN } from './dieren';
import { Overzicht } from './pages/overzicht/overzicht';
import { DierDetail } from './pages/dier-detail/dier-detail';
import { OverOns } from './pages/over-ons/over-ons';
import { NietGevonden } from './pages/niet-gevonden/niet-gevonden';
import { beheerGuard } from './beheer-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dieren', pathMatch: 'full' },
  { path: 'dieren', component: Overzicht, title: 'dieren' },
  {
    path: 'dieren/nieuw',
    loadComponent: () => import('./pages/dier-nieuw/dier-nieuw').then((m) => m.DierNieuw),
    canActivate: [beheerGuard],
    title: 'Dier nieuw',
  },
  { path: 'dieren/:id', component: DierDetail, title: 'Detail' },
  { path: 'over-ons', component: OverOns, title: 'Over ons' },
  { path: '**', component: NietGevonden, title: 'Niet gevonden' },
];
