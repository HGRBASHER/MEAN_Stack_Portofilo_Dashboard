import { TestBed } from '@angular/core/testing';

import { ContuctusService } from './contuctus.service';

describe('ContuctusService', () => {
  let service: ContuctusService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContuctusService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
