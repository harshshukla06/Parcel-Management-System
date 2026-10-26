import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllBookingsAdminComponent } from './all-bookings-admin.component';

describe('AllBookingsAdminComponent', () => {
  let component: AllBookingsAdminComponent;
  let fixture: ComponentFixture<AllBookingsAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllBookingsAdminComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AllBookingsAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
