import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lokalizacja, LocationsService, opisBledu } from './locations.service';
import {MatListModule} from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';

@Component({
  imports: [RouterLink, MatListModule, MatCardModule],
  selector: 'app-locations',
  styleUrl: './locations.component.css',
  templateUrl: './locations.component.html',
})
export class LocationsComponent implements OnInit {
  private readonly locationsService = inject(LocationsService);
  protected readonly lokalizacje = signal<Lokalizacja[]>([]);
  protected readonly blad = signal<string | null>(null);
  protected readonly wariant: number = 1;

  ngOnInit(): void {
    this.locationsService.pobierzLokalizacje().subscribe({
      next: (lista) => this.lokalizacje.set(lista),
      error: (e) => this.blad.set(opisBledu(e)),
    });
  }
}
