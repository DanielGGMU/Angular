import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lokalizacja, LocationsService } from './locations.service';

@Component({
  imports: [RouterLink],
  selector: 'app-locations',
  styleUrl: './locations.component.css',
  templateUrl: './locations.component.html',
})
export class LocationsComponent implements OnInit {
  private readonly locationsService = inject(LocationsService);
  protected readonly lokalizacje = signal<Lokalizacja[]>([]);

  ngOnInit(): void {
    this.lokalizacje.set(this.locationsService.pobierzLokalizacje());
  }
}