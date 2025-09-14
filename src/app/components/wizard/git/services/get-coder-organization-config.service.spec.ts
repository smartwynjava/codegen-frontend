import { TestBed } from '@angular/core/testing';

import { GetCoderOrganizationConfigService } from './get-coder-organization-config.service';

describe('GetCoderOrganizationConfigService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: GetCoderOrganizationConfigService = TestBed.get(GetCoderOrganizationConfigService);
    expect(service).toBeTruthy();
  });
});
