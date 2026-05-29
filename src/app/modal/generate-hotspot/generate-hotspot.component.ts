import { Component, OnInit } from '@angular/core';
import {
  ModalController,
  LoadingController,
  ToastController
} from '@ionic/angular';

import { MikrotikService } from 'src/app/mikrotik-service';

import {
  Filesystem,
  Directory,
  Encoding
} from '@capacitor/filesystem';

import { Share } from '@capacitor/share';

@Component({
  selector: 'app-generate-hotspot',
  templateUrl: './generate-hotspot.component.html',
  styleUrls: ['./generate-hotspot.component.scss'],
  standalone: false,
})
export class GenerateHotspotComponent implements OnInit {

  total = 1;
  profile = '';
  prefix = 'VC';

  profiles: any[] = [];
  results: any[] = [];

  constructor(
    private modalCtrl: ModalController,
    private mikrotik: MikrotikService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {}

  async ngOnInit() {
    await this.loadProfiles();
  }

  async showToast(
    message: string,
    color: string = 'primary'
  ) {

    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color,
      position: 'top'
    });

    await toast.present();
  }

  async loadProfiles() {

    try {

      const res = await this.mikrotik.getHotspotProfiles();

      if (res.success) {

        this.profiles = res.data;

      } else {

        this.showToast(
          'Gagal load hotspot profile',
          'danger'
        );
      }

    } catch (e) {

      console.error(e);

      this.showToast(
        'Terjadi kesalahan saat load profile',
        'danger'
      );
    }
  }

  async generateHotspot() {

    if (!this.profile) {

      this.showToast(
        'Pilih profile terlebih dahulu',
        'warning'
      );

      return;
    }

    if (this.total <= 0) {

      this.showToast(
        'Total voucher tidak valid',
        'warning'
      );

      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Generating voucher...'
    });

    await loading.present();

    try {

      const res =
        await this.mikrotik.generateHotspotVouchers({
          total: this.total,
          profile: this.profile,
          prefix: this.prefix
        });

      if (res.success) {

        this.results = res.data;

        this.showToast(
          'Voucher berhasil dibuat',
          'success'
        );

      } else {

        this.showToast(
          res.error || 'Generate voucher gagal',
          'danger'
        );
      }

    } catch (e: any) {

      console.error(e);

      this.showToast(
        e.message || 'Terjadi kesalahan',
        'danger'
      );

    } finally {

      await loading.dismiss();
    }
  }

  async printVoucher() {

    if (this.results.length === 0) {

      this.showToast(
        'Voucher kosong',
        'warning'
      );

      return;
    }

    try {

      let html = `
      <html>
      <head>

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

        <style>

          body{
            font-family: monospace;
            background: #fff;
            padding: 10px;
          }

          .card{
            width: 260px;
            border: 1px dashed #000;
            border-radius: 10px;
            padding: 12px;
            margin-bottom: 15px;
            page-break-after: always;
          }

          .title{
            text-align:center;
            font-size:18px;
            font-weight:bold;
            margin-bottom:10px;
          }

          .line{
            margin-bottom:6px;
          }

          .footer{
            margin-top:10px;
            text-align:center;
            font-size:10px;
          }

        </style>

      </head>

      <body>
      `;

      this.results.forEach((v: any) => {

        html += `
        <div class="card">

          <div class="title">
            WIFI HOTSPOT
          </div>

          <div class="line">
            Username:
            <b>${v.username || v.name}</b>
          </div>

          <div class="line">
            Password:
            <b>${v.password}</b>
          </div>

          <div class="line">
            Profile:
            <b>${v.profile}</b>
          </div>

          <div class="footer">
            MikroBill Hotspot
          </div>

        </div>
        `;
      });

      html += `
      </body>
      </html>
      `;

      const fileName =
        `voucher-${Date.now()}.html`;

      await Filesystem.writeFile({
        path: fileName,
        data: html,
        directory: Directory.Cache,
        encoding: Encoding.UTF8
      });

      const file = await Filesystem.getUri({
        path: fileName,
        directory: Directory.Cache
      });

      await Share.share({
        title: 'Voucher Hotspot',
        text: 'Voucher Hotspot MikroBill',
        url: file.uri,
        dialogTitle: 'Print / Share Voucher'
      });

    } catch (e) {

      console.error(e);

      this.showToast(
        'Gagal print voucher',
        'danger'
      );
    }
  }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }
}