import { TestBed } from '@angular/core/testing';

import { PostCoderOrganizationConfigService } from './post-coder-organization-config.service';

describe('PostCoderOrganizationConfigService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: PostCoderOrganizationConfigService = TestBed.get(PostCoderOrganizationConfigService);
    expect(service).toBeTruthy();
  });
});
