import { Component, computed, inject, signal } from '@angular/core';
import { Paneel } from '../../components/paneel/paneel';
import { RouterLink } from '@angular/router';
import { DierenService } from '../../services/dieren-service';
import { SOORTEN, Soort, Dier } from '../../models/dier';
import { httpResource } from '@angular/common/http';
import { API } from '../../api';

@Component({
  imports: [Paneel, RouterLink],
  selector: 'app-over-ons',
  styleUrl: './over-ons.css',
  templateUrl: './over-ons.html',
})
export class OverOns {
  private service = inject(DierenService);
  soorten = SOORTEN;

  soort = signal<Soort>('hond');

  kies(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.soort.set(select.value as Soort);
  }

  soortInfo = httpResource<Dier[]>(
    () => ({
      url: `${API}/dieren`,
      params: {
        soort: this.soort(),
        geplaatst: false,
      },
    }),
    { defaultValue: [] },
  );

  overzichtPerSoort = computed(() => {
    const dieren = this.service.lijst();
    return SOORTEN.map((soort) => {
      return {
        soort: soort,
        totaal: dieren.filter((dier) => dier.soort == soort).length,
        open: dieren.filter((dier) => dier.soort == soort && !dier.geplaatst).length,
      };
    });
  });
}
