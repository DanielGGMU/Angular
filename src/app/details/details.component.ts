import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Lokalizacja, LocationsService } from '../locations/locations.service';
import { DaneMeteo, DetailsService } from './details.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';


@Component({
  imports: [RouterLink, MatCardModule, MatListModule, MatButtonModule],
  selector: 'app-details',
  styleUrl: './details.component.css',
  templateUrl: './details.component.html',
})
export class DetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly locationsService = inject(LocationsService);
  private readonly detailsService = inject(DetailsService);
  protected readonly id = signal<string | null>(null);
  protected readonly lokalizacja = signal<Lokalizacja | undefined>(undefined);
  protected readonly dane = signal<DaneMeteo[]>([]);
  protected readonly wariant: number = 0;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.id.set(params.get('id'));
      const id = Number(this.id());
      this.lokalizacja.set(this.locationsService.pobierzLokalizacje().find((l) => l.id === id));
      this.dane.set(this.detailsService.pobierzDane(id));
    });
  }
}
