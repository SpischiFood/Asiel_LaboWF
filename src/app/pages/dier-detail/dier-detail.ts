import { Component, computed, input } from '@angular/core';
import { DIEREN } from '../../dieren';
import { RouterLink } from '@angular/router';
import { Paneel } from '../../components/paneel/paneel';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChipPipe } from '../../pipes/chip-pipe';

@Component({
  imports: [RouterLink, Paneel, DatePipe, CurrencyPipe, ChipPipe],
  selector: 'app-dier-detail',
  styleUrl: './dier-detail.css',
  templateUrl: './dier-detail.html',
})
export class DierDetail {
  id = input.required<string>();
  dier = computed(() => DIEREN.find((d) => d.id === Number(this.id())));
}
