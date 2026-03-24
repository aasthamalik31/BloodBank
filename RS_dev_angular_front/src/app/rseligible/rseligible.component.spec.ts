import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RSeligibleComponent } from './rseligible.component';

describe('RSeligibleComponent', () => {
  let component: RSeligibleComponent;
  let fixture: ComponentFixture<RSeligibleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RSeligibleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RSeligibleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
