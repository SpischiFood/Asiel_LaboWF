import { Component, input, computed, inject } from '@angular/core';
import { DierKaart } from '../../dier-kaart/dier-kaart';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DierenService } from '../../services/dieren-service';
import { Vernieuwd } from '../../components/vernieuwd/vernieuwd';

@Component({
  imports: [DierKaart, RouterLink, RouterLinkActive, Vernieuwd],
  selector: 'app-overzicht',
  styleUrl: './overzicht.css',
  templateUrl: './overzicht.html',
})
export class Overzicht {
  private service = inject(DierenService);
  dierenLijst = this.service.lijst;
  dieren = this.service.dieren;
  soort = input<string>();
  geplaatst = input<string>();
  soorten = [...new Set(this.dierenLijst().map((d) => d.soort))];
  filter = computed(() => {
    const soortKeuze = this.soort() ?? 'alle';
    const geplaatstKeuze = this.geplaatst() ?? 'alle';
    return this.dierenLijst().filter((d) => {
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
  wisselFavoriet(id: string) {
    this.service.wisselFavoriet(id);
  }
}
