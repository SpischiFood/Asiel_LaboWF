import { Component } from '@angular/core';
import { Paneel } from '../../components/paneel/paneel';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Paneel, RouterLink],
  selector: 'app-over-ons',
  styleUrl: './over-ons.css',
  templateUrl: './over-ons.html',
})
export class OverOns {}
