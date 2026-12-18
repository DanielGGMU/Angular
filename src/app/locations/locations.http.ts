import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Lokalizacja, LocationsService } from './locations.service';

@Injectable()
export class LocationsHttp implements LocationsService {
  private readonly http = inject(HttpClient);

  pobierzLokalizacje(): Observable<Lokalizacja[]> {
    return this.http
      .get<{ _embedded: { locations: Lokalizacja[] } }>('/api/locations')
      .pipe(map((odp) => odp._embedded.locations));
  }
}