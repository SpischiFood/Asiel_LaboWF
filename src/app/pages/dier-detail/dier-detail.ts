import { Component, computed, input } from '@angular/core';
import { DIEREN } from '../../dieren';
import { RouterLink } from '@angular/router';
import { Paneel } from '../../components/paneel/paneel';

@Component({
  imports: [RouterLink, Paneel],
  selector: 'app-dier-detail',
  styleUrl: './dier-detail.css',
  templateUrl: './dier-detail.html',
})
export class DierDetail {
  id = input.required<string>();
  dier = computed(() => DIEREN.find((d) => d.id === Number(this.id())));
}
