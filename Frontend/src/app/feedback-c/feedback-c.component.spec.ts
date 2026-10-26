import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedbackCComponent } from './feedback-c.component';

describe('FeedbackCComponent', () => {
  let component: FeedbackCComponent;
  let fixture: ComponentFixture<FeedbackCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedbackCComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FeedbackCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
