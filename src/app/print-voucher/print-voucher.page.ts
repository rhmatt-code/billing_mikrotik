import { Component } from '@angular/core';

@Component({
  selector: 'app-print-voucher',
  templateUrl: './print-voucher.page.html',
  styleUrls: ['./print-voucher.page.scss'],
  standalone: false
})
export class PrintVoucherPage {

  vouchers:any[] = [];

  ionViewDidEnter(){

    const data =
    localStorage.getItem('printVoucher');

    this.vouchers =
    JSON.parse(data || '[]');

    setTimeout(() => {
      window.print();
    }, 1200);
  }

}
