import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbIssuesDetailsComponent } from './db-issues-details.component';

describe('DbIssuesDetailsComponent', () => {
  let component: DbIssuesDetailsComponent;
  let fixture: ComponentFixture<DbIssuesDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbIssuesDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbIssuesDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
