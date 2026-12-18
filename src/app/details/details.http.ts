import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { DaneMeteo, DetailsService } from './details.service';

@Injectable()
export class DetailsHttp implements DetailsService {
  private readonly http = inject(HttpClient);

  pobierzDane(id: number): Observable<DaneMeteo[]> {
    return this.http
      .get<{ _embedded: { measurements: { date: string; temperature: number }[] } }>(`/api/locations/${id}/measurements`)
      .pipe(map((odp) => odp._embedded.measurements.map((m) => ({ date: m.date, celsius: m.temperature, locationId: id }))));
  }
}