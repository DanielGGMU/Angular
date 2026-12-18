import { Lokalizacja, LocationsService } from './locations.service';
import { Observable, of } from 'rxjs';

export class LocationsStub implements LocationsService {
  pobierzLokalizacje(): Observable<Lokalizacja[]> {
    return of([
    { id: 1, city: 'Szczecin', country: 'Poland', latitude: 53.4285, longitude: 14.5530 },
    { id: 2, city: 'Police', country: 'Poland', latitude: 53.5521, longitude: 14.5718 }
  ]);
  }
}