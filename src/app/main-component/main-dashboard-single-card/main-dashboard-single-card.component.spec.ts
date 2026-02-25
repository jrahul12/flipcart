import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainDashboardSingleCardComponent } from './main-dashboard-single-card.component';

describe('MainDashboardSingleCardComponent', () => {
  let component: MainDashboardSingleCardComponent;
  let fixture: ComponentFixture<MainDashboardSingleCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MainDashboardSingleCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainDashboardSingleCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
