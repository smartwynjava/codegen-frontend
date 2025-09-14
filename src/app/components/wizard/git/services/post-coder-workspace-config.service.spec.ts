import { TestBed } from '@angular/core/testing';

import { PostCoderWorkspaceConfigService } from './post-coder-workspace-config.service';

describe('PostCoderWorkspaceConfigService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: PostCoderWorkspaceConfigService = TestBed.get(PostCoderWorkspaceConfigService);
    expect(service).toBeTruthy();
  });
});
