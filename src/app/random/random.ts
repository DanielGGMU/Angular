import { Component, inject, input, signal } from '@angular/core';
import { RandomService } from '../random.service';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class Random {
  private readonly randomService = inject(RandomService);

  readonly max = input.required<number>();
  protected readonly liczba = signal<number | null>(null);

  protected losuj(): void {
    this.liczba.set(this.randomService.losuj(this.max()));
  }
}
