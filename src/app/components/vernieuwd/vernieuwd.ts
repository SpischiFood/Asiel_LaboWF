import { Component, OnDestroy, OnInit, signal, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-vernieuwd',
  styleUrl: './vernieuwd.css',
  templateUrl: './vernieuwd.html',
})
export class Vernieuwd implements OnInit, OnDestroy {
  seconden = signal<number>(0);
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.timer = setInterval(() => this.seconden.set(this.seconden() + 1), 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  vernieuwen = output<void>();

  vernieuw(): void {
    this.seconden.set(0);
    this.vernieuwen.emit();
  }
}
