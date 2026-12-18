import { HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface Lokalizacja {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

// export abstract class LocationsService {
//   abstract pobierzLokalizacje(): Lokalizacja[];
// }
export abstract class LocationsService {
  abstract pobierzLokalizacje(): Observable<Lokalizacja[]>;
}

export function opisBledu(e: unknown): string {
  if (!(e instanceof HttpErrorResponse)) return 'Nieprawidłowe dane z serwera';
  if (e.status === 0) return 'Brak połączenia z serwerem';
  if (e.status === 404) return 'Nie znaleziono';
  if (e.status === 400) return 'Błędne dane';
  if (e.status >= 500) return 'Błąd serwera';
  return `Błąd ${e.status}`;
}