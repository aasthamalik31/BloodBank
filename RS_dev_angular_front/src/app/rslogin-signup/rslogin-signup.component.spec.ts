import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RsloginSignupComponent } from './rslogin-signup.component';

describe('RsloginSignupComponent', () => {
  let component: RsloginSignupComponent;
  let fixture: ComponentFixture<RsloginSignupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RsloginSignupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RsloginSignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
