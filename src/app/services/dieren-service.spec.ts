import { TestBed } from '@angular/core/testing';
import { DierenService } from './dieren-service';

describe('DierenService', () => {
  let service: DierenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DierenService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
