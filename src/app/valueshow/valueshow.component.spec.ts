import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValueshowComponent } from './valueshow.component';

describe('ValueshowComponent', () => {
  let component: ValueshowComponent;
  let fixture: ComponentFixture<ValueshowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValueshowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValueshowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
