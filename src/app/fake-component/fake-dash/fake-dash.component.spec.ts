import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FakeDashComponent } from './fake-dash.component';

describe('FakeDashComponent', () => {
  let component: FakeDashComponent;
  let fixture: ComponentFixture<FakeDashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FakeDashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FakeDashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
