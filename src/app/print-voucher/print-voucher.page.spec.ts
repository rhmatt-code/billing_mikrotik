import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrintVoucherPage } from './print-voucher.page';

describe('PrintVoucherPage', () => {
  let component: PrintVoucherPage;
  let fixture: ComponentFixture<PrintVoucherPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PrintVoucherPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
