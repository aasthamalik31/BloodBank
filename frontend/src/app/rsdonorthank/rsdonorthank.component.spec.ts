import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RSdonorthankComponent } from './rsdonorthank.component';

describe('RSdonorthankComponent', () => {
  let component: RSdonorthankComponent;
  let fixture: ComponentFixture<RSdonorthankComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RSdonorthankComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RSdonorthankComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
