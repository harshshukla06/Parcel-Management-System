import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AndminCheckComponent } from './admin-check.component';

describe('AndminCheckComponent', () => {
  let component: AndminCheckComponent;
  let fixture: ComponentFixture<AndminCheckComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AndminCheckComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AndminCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
