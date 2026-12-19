import { Service, signal, computed, effect } from '@angular/core';
import { Dier, NieuwDier, Soort } from '../models/dier';
import { httpResource } from '@angular/common/http';
import { API } from '../api';

@Service()
export class DierenService {
  constructor() {
    effect(() => console.log('status:', this.dieren.status()));
  }
  readonly dieren = httpResource<Dier[]>(() => `${API}/dieren`, { defaultValue: [] });
  readonly lijst = computed(() => (this.dieren.hasValue() ? this.dieren.value() : []));

  voegToe(nieuw: NieuwDier) {
    const adoptiekosten: Record<Soort, number> = {
      hond: 180,
      kat: 120,
      konijn: 45,
    };
    const bewerktDier: Dier = {
      id: String(Math.max(0, ...this.lijst().map((d) => Number(d.id))) + 1),
      naam: nieuw.naam,
      soort: nieuw.soort,
      leeftijd: nieuw.leeftijd,
      geplaatst: false,
      beschrijving: nieuw.beschrijving,
      chip: '',
      opgenomenOp: new Date().toISOString().slice(0, 10),
      adoptiekost: adoptiekosten[nieuw.soort],
      kenmerken: nieuw.kenmerken,
    };
    this.dieren.value.update((l) => [...l, bewerktDier]);
  }
  private _favorieten = signal<string[]>([]);
  favorieten = this._favorieten.asReadonly();
  wisselFavoriet(id: string) {
    if (this._favorieten().includes(id)) {
      this._favorieten.update((l) => l.filter((favId) => favId !== id));
    } else {
      this._favorieten.update((l) => [...l, id]);
    }
  }
  aantalFavorieten = computed(() => this._favorieten().length);
  aantalFavoZoekende = computed(() => {
    const favo_dieren = this.lijst().filter((d) => this._favorieten().includes(d.id));
    return favo_dieren.filter((d) => !d.geplaatst).length;
  });
}
