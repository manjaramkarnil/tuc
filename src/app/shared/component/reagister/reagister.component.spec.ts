import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReagisterComponent } from './reagister.component';

describe('ReagisterComponent', () => {
  let component: ReagisterComponent;
  let fixture: ComponentFixture<ReagisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReagisterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReagisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
