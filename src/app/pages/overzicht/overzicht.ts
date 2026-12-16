import { Component, input, computed, inject } from '@angular/core';
import { DierKaart } from '../../dier-kaart/dier-kaart';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DierenService } from '../../services/dieren-service';

@Component({
  imports: [DierKaart, RouterLink, RouterLinkActive],
  selector: 'app-overzicht',
  styleUrl: './overzicht.css',
  templateUrl: './overzicht.html',
})
export class Overzicht {
  private service = inject(DierenService);
  Dieren = this.service.dieren();
  soort = input<string>();
  geplaatst = input<string>();
  soorten = [...new Set(this.service.dieren().map((d) => d.soort))];
  filter = computed(() => {
    const soortKeuze = this.soort() ?? 'alle';
    const geplaatstKeuze = this.geplaatst() ?? 'alle';
    return this.service.dieren().filter((d) => {
      const soortKlopt = soortKeuze === d.soort || soortKeuze === 'alle';
      let geplaatstKlopt = true;
      if (geplaatstKeuze === 'ja') {
        geplaatstKlopt = d.geplaatst;
      }
      if (geplaatstKeuze === 'nee') {
        geplaatstKlopt = !d.geplaatst;
      }
      return soortKlopt && geplaatstKlopt;
    });
  });
  wisselFavoriet(id: number) {
    this.service.wisselFavoriet(id);
  }
}
