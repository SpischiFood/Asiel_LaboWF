import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DierNieuw } from './dier-nieuw';

describe('DierNieuw', () => {
  let component: DierNieuw;
  let fixture: ComponentFixture<DierNieuw>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DierNieuw],
    }).compileComponents();

    fixture = TestBed.createComponent(DierNieuw);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
