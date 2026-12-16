import { Component, signal, inject } from '@angular/core';
import { form, FormField, required, minLength, min, max, validate } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { DIEREN, Soort } from '../../dieren';

interface NieuwDier {
  naam: string;
  soort: Soort;
  leeftijd: number;
  beschrijving: string;
}

@Component({
  imports: [FormField],
  selector: 'app-dier-nieuw',
  styleUrl: './dier-nieuw.css',
  templateUrl: './dier-nieuw.html',
})
export class DierNieuw {
  private router = inject(Router);
  model = signal<NieuwDier>({
    naam: 'Rocky',
    soort: 'hond',
    leeftijd: 1,
    beschrijving: 'Een vrolijke beagle die graag wandelt en nog liever eet.',
  });

  form = form(this.model, (dier) => {
    required(dier.naam, { message: 'Een dier heeft een naam nodig.' });
    minLength(dier.naam, 2, { message: 'Minstens 2 tekens.' });
    min(dier.leeftijd, 0, { message: 'Een dier kan niet jonger dan 0 jaar zijn.' });
    max(dier.leeftijd, 25, { message: 'Een dier kan niet ouder dan 25 jaar zijn.' });
    minLength(dier.beschrijving, 10, { message: 'Minstens 10 tekens.' });
    validate(dier.naam, (veld) =>
      veld.value() && DIEREN.some((d) => d.naam.toLowerCase() === veld.value().toLowerCase())
        ? { kind: 'duplicaat', message: 'Er is al een dier met die naam.' }
        : undefined,
    );
  });

  bewaar(event: Event) {
    event.preventDefault();
    if (this.form().invalid()) return;

    console.log('Nieuw dier', this.model());
    this.router.navigate(['/']);
  }
}
