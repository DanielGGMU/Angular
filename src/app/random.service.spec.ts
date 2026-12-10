import { TestBed } from '@angular/core/testing';
import { RandomService } from './random.service';

describe('RandomService', () => {
  let service: RandomService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RandomService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return a number from 1 to max', () => {
    const wyniki = Array.from({ length: 1000 }, () => service.losuj(3));
    expect([...new Set(wyniki)].sort()).toEqual([1, 2, 3]);
  });
});
