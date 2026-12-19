import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Vernieuwd } from './vernieuwd';

describe('Vernieuwd', () => {
  let component: Vernieuwd;
  let fixture: ComponentFixture<Vernieuwd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vernieuwd],
    }).compileComponents();

    fixture = TestBed.createComponent(Vernieuwd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
