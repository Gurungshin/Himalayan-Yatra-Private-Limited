import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FitDetails } from './fit-details';

describe('FitDetails', () => {
  let component: FitDetails;
  let fixture: ComponentFixture<FitDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FitDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FitDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
