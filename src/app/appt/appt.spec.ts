import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Appt } from './appt';

describe('Appt', () => {
  let component: Appt;
  let fixture: ComponentFixture<Appt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Appt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Appt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
