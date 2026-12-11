import { Lokalizacja, LocationsService } from './locations.service';

export class LocationsStub implements LocationsService {
  pobierzLokalizacje(): Lokalizacja[] {
    return [
    { id: 1, city: 'Szczecin', country: 'Poland', latitude: 53.4285, longitude: 14.5530 },
    { id: 2, city: 'Police', country: 'Poland', latitude: 53.5521, longitude: 14.5718 }
  ];
  }
}