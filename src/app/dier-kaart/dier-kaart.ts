import { Component, input } from '@angular/core';
import { Dier } from '../dieren';

@Component({
  imports: [],
  selector: 'app-dier-kaart',
  styleUrl: './dier-kaart.css',
  templateUrl: './dier-kaart.html',
})
export class DierKaart {
  dier = input.required<Dier>();
}
