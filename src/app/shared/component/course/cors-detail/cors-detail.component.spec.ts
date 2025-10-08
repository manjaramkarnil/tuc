import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorsDetailComponent } from './cors-detail.component';

describe('CorsDetailComponent', () => {
  let component: CorsDetailComponent;
  let fixture: ComponentFixture<CorsDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CorsDetailComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CorsDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
