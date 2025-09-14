import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthenticationInfoComponent } from './authentication-info.component';

describe('AuthenticationInfoComponent', () => {
  let component: AuthenticationInfoComponent;
  let fixture: ComponentFixture<AuthenticationInfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AuthenticationInfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthenticationInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
