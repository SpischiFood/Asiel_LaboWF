import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DierKaart } from './dier-kaart';

describe('DierKaart', () => {
  let component: DierKaart;
  let fixture: ComponentFixture<DierKaart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DierKaart],
    }).compileComponents();

    fixture = TestBed.createComponent(DierKaart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
