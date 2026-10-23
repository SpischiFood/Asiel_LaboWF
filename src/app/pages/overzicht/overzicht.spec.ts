import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Overzicht } from './overzicht';

describe('Overzicht', () => {
  let component: Overzicht;
  let fixture: ComponentFixture<Overzicht>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Overzicht],
    }).compileComponents();

    fixture = TestBed.createComponent(Overzicht);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
