import { Observable } from 'rxjs';
export interface DaneMeteo {
  date: string;
  celsius: number;
  locationId: number;
}

// export abstract class DetailsService {
//   abstract pobierzDane(id: number): DaneMeteo[];
// }
export abstract class DetailsService {
  abstract pobierzDane(id: number): Observable<DaneMeteo[]>;
}