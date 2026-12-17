import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { DierenService } from './services/dieren-service';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private service = inject(DierenService);
  protected readonly title = signal('asiel');
  favorieten = this.service.aantalFavorieten;
  favo_huiszoek = this.service.aantalFavoZoekende;
}
