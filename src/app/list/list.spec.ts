import { ComponentFixture, TestBed } from '@angular/core/testing';
import { List } from './list';

describe('List', () => {
  let component: List;
  let fixture: ComponentFixture<List>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [List],
    }).compileComponents();

    fixture = TestBed.createComponent(List);
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  async function dodaj(tekst: string): Promise<void> {
    const input = el.querySelector('input')!;
    input.value = tekst;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    el.querySelector('button')!.click();
    await fixture.whenStable();
  }

  const pozycje = () =>
    [...el.querySelectorAll('li')].map((li) => li.firstChild!.textContent!.trim());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add items and clear the input', async () => {
    await dodaj('a');
    await dodaj('b');
    expect(pozycje()).toEqual(['a', 'b']);
    expect(el.querySelector('input')!.value).toBe('');
  });

  it('should not add an empty item', async () => {
    await dodaj('   ');
    expect(pozycje()).toEqual([]);
  });

  it('should remove the selected item', async () => {
    await dodaj('a');
    await dodaj('b');
    await dodaj('c');
    el.querySelectorAll('a')[1].click();
    await fixture.whenStable();
    expect(pozycje()).toEqual(['a', 'c']);
  });
});
