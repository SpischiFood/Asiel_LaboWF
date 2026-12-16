import { Component, signal, inject, computed } from '@angular/core';
import {
  form,
  FormField,
  required,
  minLength,
  min,
  max,
  validate,
  applyEach,
} from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Dier, Soort } from '../../models/dier';
import { DierKaart } from '../../dier-kaart/dier-kaart';
import { Paneel } from '../../components/paneel/paneel';
import { DierenService } from '../../services/dieren-service';

interface NieuwDier {
  naam: string;
  soort: Soort;
  leeftijd: number;
  beschrijving: string;
  kenmerken: string[];
}

@Component({
  imports: [FormField, DierKaart, Paneel],
  selector: 'app-dier-nieuw',
  styleUrl: './dier-nieuw.css',
  templateUrl: './dier-nieuw.html',
})
export class DierNieuw {
  private service = inject(DierenService);
  private router = inject(Router);
  model = signal<NieuwDier>({
    naam: 'Rocky',
    soort: 'hond',
    leeftijd: 1,
    beschrijving: 'Een vrolijke beagle die graag wandelt en nog liever eet.',
    kenmerken: [],
  });

  voegKenmerkToe() {
    this.model.update((m) => ({ ...m, kenmerken: [...m.kenmerken, ''] }));
  }

  verwijderKenmerk(i: number) {
    this.model.update((m) => ({ ...m, kenmerken: m.kenmerken.filter((_, j) => j !== i) }));
  }

  form = form(this.model, (dier) => {
    required(dier.naam, { message: 'Een dier heeft een naam nodig.' });
    minLength(dier.naam, 2, { message: 'Minstens 2 tekens.' });
    min(dier.leeftijd, 0, { message: 'Een dier kan niet jonger dan 0 jaar zijn.' });
    max(dier.leeftijd, 25, { message: 'Een dier kan niet ouder dan 25 jaar zijn.' });
    minLength(dier.beschrijving, 10, { message: 'Minstens 10 tekens.' });
    validate(dier.naam, (veld) =>
      veld.value() &&
      this.service.dieren().some((d) => d.naam.toLowerCase() === veld.value().toLowerCase())
        ? { kind: 'duplicaat', message: 'Er is al een dier met die naam.' }
        : undefined,
    );
    applyEach(dier.kenmerken, (sub) =>
      required(sub, { message: 'Een leeg kenmerk heeft geen zin.' }),
    );
  });

  bewaar(event: Event) {
    event.preventDefault();
    if (this.form().invalid()) return;

    console.log('Nieuw dier', this.model());
    this.router.navigate(['/']);
  }

  voorbeeld = computed<Dier>(() => {
    const { naam, soort, leeftijd, beschrijving } = this.model();
    const adoptiekosten: Record<Soort, number> = {
      hond: 180,
      kat: 120,
      konijn: 45,
    };
    return {
      id: 0,
      naam,
      soort,
      leeftijd,
      beschrijving,
      geplaatst: false,
      chip: '',
      opgenomenOp: new Date().toISOString().slice(0, 10),
      adoptiekost: adoptiekosten[soort],
    };
  });
}
