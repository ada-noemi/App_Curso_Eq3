import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaireneEspejel } from './mairene-espejel';

describe('MaireneEspejel', () => {
  let component: MaireneEspejel;
  let fixture: ComponentFixture<MaireneEspejel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaireneEspejel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaireneEspejel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
