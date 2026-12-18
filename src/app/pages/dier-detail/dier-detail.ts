import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Paneel } from '../../components/paneel/paneel';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChipPipe } from '../../pipes/chip-pipe';
import { DierenService } from '../../services/dieren-service';
import { httpResource } from '@angular/common/http';
import { Dier } from '../../models/dier';
import { API } from '../../api';

@Component({
  imports: [RouterLink, Paneel, DatePipe, CurrencyPipe, ChipPipe],
  selector: 'app-dier-detail',
  styleUrl: './dier-detail.css',
  templateUrl: './dier-detail.html',
})
export class DierDetail {
  private service = inject(DierenService);
  id = input.required<string>();
  dier = httpResource<Dier>(() => `${API}/dieren/${this.id()}`);
  idAlsGetal = computed(() => Number(this.id()));
}
