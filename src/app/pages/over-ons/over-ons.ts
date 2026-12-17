import { Component, computed, inject } from '@angular/core';
import { Paneel } from '../../components/paneel/paneel';
import { RouterLink } from '@angular/router';
import { DierenService } from '../../services/dieren-service';
import { SOORTEN } from '../../models/dier';

@Component({
  imports: [Paneel, RouterLink],
  selector: 'app-over-ons',
  styleUrl: './over-ons.css',
  templateUrl: './over-ons.html',
})
export class OverOns {
  private service = inject(DierenService);

  overzichtPerSoort = computed(() => {
    const dieren = this.service.dieren();
    return SOORTEN.map((soort) => {
      return {
        soort: soort,
        totaal: dieren.filter((dier) => dier.soort == soort).length,
        open: dieren.filter((dier) => dier.soort == soort && !dier.geplaatst).length,
      };
    });
  });
}
