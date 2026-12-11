import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Lokalizacja, LocationsService } from '../locations/locations.service';
import { DaneMeteo, DetailsService } from './details.service';

@Component({
  imports: [],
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

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.id.set(params.get('id'));
      const id = Number(this.id());
      this.lokalizacja.set(this.locationsService.pobierzLokalizacje().find((l) => l.id === id));
      this.dane.set(this.detailsService.pobierzDane(id));
    });
  }
}
