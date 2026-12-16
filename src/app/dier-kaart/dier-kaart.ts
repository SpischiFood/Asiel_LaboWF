import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dier } from '../models/dier';

@Component({
  imports: [RouterLink],
  selector: 'app-dier-kaart',
  styleUrl: './dier-kaart.css',
  templateUrl: './dier-kaart.html',
})
export class DierKaart {
  dier = input.required<Dier>();
}
