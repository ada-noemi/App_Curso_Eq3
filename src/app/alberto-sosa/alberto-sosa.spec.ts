import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlbertoSosa } from './alberto-sosa';

describe('AlbertoSosa', () => {
  let component: AlbertoSosa;
  let fixture: ComponentFixture<AlbertoSosa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlbertoSosa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlbertoSosa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
