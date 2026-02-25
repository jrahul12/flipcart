import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FakeSingleComponent } from './fake-single.component';

describe('FakeSingleComponent', () => {
  let component: FakeSingleComponent;
  let fixture: ComponentFixture<FakeSingleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FakeSingleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FakeSingleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
