import { Component, input, computed } from '@angular/core';
import { DierKaart } from '../../dier-kaart/dier-kaart';
import { DIEREN } from '../../dieren';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [DierKaart, RouterLink, RouterLinkActive],
  selector: 'app-overzicht',
  styleUrl: './overzicht.css',
  templateUrl: './overzicht.html',
})
export class Overzicht {
  Dieren = DIEREN;
  soort = input<string>();
  geplaatst = input<string>();
  soorten = [...new Set(DIEREN.map((d) => d.soort))];
  filter = computed(() => {
    const soortKeuze = this.soort() ?? 'alle';
    const geplaatstKeuze = this.geplaatst() ?? 'alle';
    return DIEREN.filter((d) => {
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
}
