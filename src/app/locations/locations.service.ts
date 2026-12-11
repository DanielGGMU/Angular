export interface Lokalizacja {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export abstract class LocationsService {
  abstract pobierzLokalizacje(): Lokalizacja[];
}