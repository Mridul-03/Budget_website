import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValuetakerComponent } from './valuetaker.component';

describe('ValuetakerComponent', () => {
  let component: ValuetakerComponent;
  let fixture: ComponentFixture<ValuetakerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValuetakerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValuetakerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
