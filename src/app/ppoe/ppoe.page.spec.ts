import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PpoePage } from './ppoe.page';

describe('PpoePage', () => {
  let component: PpoePage;
  let fixture: ComponentFixture<PpoePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PpoePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
