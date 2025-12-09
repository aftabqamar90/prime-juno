import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SynthesisView } from './synthesis-view';

describe('SynthesisView', () => {
  let component: SynthesisView;
  let fixture: ComponentFixture<SynthesisView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SynthesisView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SynthesisView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
