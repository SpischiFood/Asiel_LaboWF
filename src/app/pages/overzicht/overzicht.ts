import { Component } from '@angular/core';
import { DierKaart } from '../../dier-kaart/dier-kaart';
import { DIEREN } from '../../dieren';

@Component({
  imports: [DierKaart],
  selector: 'app-overzicht',
  styleUrl: './overzicht.css',
  templateUrl: './overzicht.html',
})
export class Overzicht {
  Dieren = DIEREN;
}
