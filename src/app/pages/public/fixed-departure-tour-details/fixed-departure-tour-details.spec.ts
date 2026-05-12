import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedDepartureTourDetails } from './fixed-departure-tour-details';

describe('FixedDepartureTourDetails', () => {
  let component: FixedDepartureTourDetails;
  let fixture: ComponentFixture<FixedDepartureTourDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FixedDepartureTourDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FixedDepartureTourDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
