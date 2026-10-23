import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DierDetail } from './dier-detail';

describe('DierDetail', () => {
  let component: DierDetail;
  let fixture: ComponentFixture<DierDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DierDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(DierDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
