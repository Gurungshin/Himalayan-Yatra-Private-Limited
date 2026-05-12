import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FdTour } from './fd-tour';

describe('FdTour', () => {
  let component: FdTour;
  let fixture: ComponentFixture<FdTour>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FdTour]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FdTour);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
