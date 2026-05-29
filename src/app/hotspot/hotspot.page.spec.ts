import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HotspotPage } from './hotspot.page';

describe('HotspotPage', () => {
  let component: HotspotPage;
  let fixture: ComponentFixture<HotspotPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HotspotPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
