import { TestBed } from '@angular/core/testing';

import { GetFieldDataService } from './get-field-data.service';

describe('GetFieldDataService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: GetFieldDataService = TestBed.get(GetFieldDataService);
    expect(service).toBeTruthy();
  });
});
