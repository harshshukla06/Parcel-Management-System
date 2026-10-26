import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickupSchedulingAdminComponent } from './pickup-scheduling-admin.component';

describe('PickupSchedulingAdminComponent', () => {
  let component: PickupSchedulingAdminComponent;
  let fixture: ComponentFixture<PickupSchedulingAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PickupSchedulingAdminComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PickupSchedulingAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
