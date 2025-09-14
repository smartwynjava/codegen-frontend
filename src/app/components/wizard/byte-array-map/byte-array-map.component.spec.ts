import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ByteArrayMapComponent } from './byte-array-map.component';

describe('ByteArrayMapComponent', () => {
  let component: ByteArrayMapComponent;
  let fixture: ComponentFixture<ByteArrayMapComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ByteArrayMapComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ByteArrayMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
