import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  protected readonly tekst = signal('');
  protected readonly elementy = signal<string[]>([]);

  protected dodaj(): void {
    const nowy = this.tekst().trim();
    if (nowy === '') {
      return;
    }
    this.elementy.update((lista) => [...lista, nowy]);
    this.tekst.set('');
  }

  protected usun(index: number): void {
    this.elementy.update((lista) => lista.filter((_, i) => i !== index));
  }
}
