import { Component, input } from '@angular/core';
import { Dier } from '../dieren';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-dier-kaart',
  styleUrl: './dier-kaart.css',
  templateUrl: './dier-kaart.html',
})
export class DierKaart {
  dier = input.required<Dier>();
}
