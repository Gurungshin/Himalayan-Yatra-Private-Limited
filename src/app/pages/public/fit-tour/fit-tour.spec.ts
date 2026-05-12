import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FitTour } from './fit-tour';

describe('FitTour', () => {
  let component: FitTour;
  let fixture: ComponentFixture<FitTour>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FitTour]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FitTour);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
