import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SzoftverzioComponent } from './szoftverzio.component';

describe('SzoftverzioComponent', () => {
  let component: SzoftverzioComponent;
  let fixture: ComponentFixture<SzoftverzioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SzoftverzioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SzoftverzioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
