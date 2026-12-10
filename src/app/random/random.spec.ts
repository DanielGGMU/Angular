import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RandomService } from '../random.service';
import { Random } from './random';

describe('Random', () => {
  let component: Random;
  let fixture: ComponentFixture<Random>;
  let wynik: number;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Random],
      providers: [{ provide: RandomService, useValue: { losuj: () => wynik } }],
    }).compileComponents();

    fixture = TestBed.createComponent(Random);
    fixture.componentRef.setInput('max', 10);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  async function losuj(liczba: number): Promise<HTMLElement> {
    wynik = liczba;
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector('button')!.click();
    await fixture.whenStable();
    return el;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show a green comment when number <= 0.5 * max', async () => {
    const el = await losuj(5);
    expect(el.textContent).toContain('Wylosowana liczba: 5');
    expect(el.querySelector('.zielony')).toBeTruthy();
    expect(el.querySelector('.czerwony')).toBeNull();
  });

  it('should show a red comment when number > 0.5 * max', async () => {
    const el = await losuj(6);
    expect(el.querySelector('.czerwony')).toBeTruthy();
    expect(el.querySelector('.zielony')).toBeNull();
  });
});
