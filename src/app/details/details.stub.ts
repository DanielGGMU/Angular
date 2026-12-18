import { DaneMeteo, DetailsService } from './details.service';
import { Observable, of } from 'rxjs';

export class DetailsStub implements DetailsService {
  private readonly dane: DaneMeteo[] = [
    { date: '2026-12-01', celsius: 10, locationId: 1 },
    { date: '2026-12-02', celsius: 8, locationId: 1 },
    { date: '2027-07-01', celsius: 22, locationId: 2 },
  ];

  pobierzDane(id: number): Observable<DaneMeteo[]> {
    return of(this.dane.filter((pomiar) => pomiar.locationId === id));
  }
}
