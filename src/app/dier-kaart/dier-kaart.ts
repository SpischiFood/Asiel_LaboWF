import { Component, input, output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dier } from '../models/dier';
import { DierenService } from '../services/dieren-service';

@Component({
  imports: [RouterLink],
  selector: 'app-dier-kaart',
  styleUrl: './dier-kaart.css',
  templateUrl: './dier-kaart.html',
})
export class DierKaart {
  private service = inject(DierenService);
  favorieten = this.service.favorieten();
  dier = input.required<Dier>();
  favoriet = input(false);
  favorietGewisseld = output<void>();
}
