import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryStatusAdminComponent } from './delivery-status-admin.component';

describe('DeliveryStatusAdminComponent', () => {
  let component: DeliveryStatusAdminComponent;
  let fixture: ComponentFixture<DeliveryStatusAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryStatusAdminComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DeliveryStatusAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
