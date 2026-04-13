import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCall } from './new-call';

describe('NewCall', () => {
  let component: NewCall;
  let fixture: ComponentFixture<NewCall>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewCall]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewCall);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
