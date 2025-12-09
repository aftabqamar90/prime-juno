import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CouncilMember } from './council-member';

describe('CouncilMember', () => {
  let component: CouncilMember;
  let fixture: ComponentFixture<CouncilMember>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CouncilMember]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CouncilMember);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
