import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { MikrotikService } from '../mikrotik-service';
import { Platform } from '@ionic/angular';
import { Preferences } from '@capacitor/preferences';
import { SessionService } from '../service/session';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements OnDestroy {

  uptime = '-';
  model = '-';
  version = '-';
  cpu = '0%';
  ram = '0%';
  disk = '0%';
  identity = '-';
  logs: any[] = [];

  private intervalId: any;
  private autoLogoutTimer: any;

  constructor(
    private router: Router,
    private mikrotik: MikrotikService,
    private platform: Platform,
    public session: SessionService
  ) {}

  // =========================
  // INIT PAGE
  // =========================
  async ionViewWillEnter() {

    await this.platform.ready();

    // 🔥 CEK SESSION
    if (!this.session.loggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    // 🔥 TIDAK PERLU CONNECT ULANG DI HOME
    await this.fetchData();
    this.startRealtime();
    this.startAutoLogout();
  }

  // =========================
  // FETCH DATA (REAL + DEMO AUTO HANDLE BY WRAPPER)
  // =========================
  async fetchData() {

    try {

      const res = await this.mikrotik.getResource();
      const id = await this.mikrotik.getIdentity();

      if (res?.success) {
        this.uptime = res.data.uptime;
        this.model = res.data.model;
        this.version = res.data.version;
        this.cpu = res.data.cpu;
        this.ram = res.data.ram;
        this.disk = res.data.disk;
      }

      if (id?.success) {
        this.identity = id.data.identity;
      }

      const logRes = await this.mikrotik.getLogs();

      if (logRes?.success) {
        this.logs = [...(logRes.logs || [])].reverse();
      }

    } catch (e) {
      console.error('Fetch error', e);
    }
  }

  // =========================
  // REALTIME UPDATE
  // =========================
  startRealtime() {

    if (this.intervalId) clearInterval(this.intervalId);

    // 🔥 FIX: jangan 1 detik, terlalu berat
    this.intervalId = setInterval(() => {
      this.fetchData();
    }, 5000);
  }

  ionViewWillLeave() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.clearAutoLogout();
  }

  // =========================
  // AUTO LOGOUT
  // =========================
  startAutoLogout() {

    this.clearAutoLogout();

    this.autoLogoutTimer = setTimeout(() => {

      alert('Session expired');

      this.logout();

    }, 10 * 60 * 1000); // 10 menit
  }

  resetAutoLogout() {
    this.startAutoLogout();
  }

  clearAutoLogout() {
    if (this.autoLogoutTimer) {
      clearTimeout(this.autoLogoutTimer);
    }
  }

  // =========================
  // LOGOUT
  // =========================
  async logout() {

    this.clearAutoLogout();

    this.session.clearSession();

    await Preferences.remove({ key: 'mikrotik' });

    this.router.navigate(['/login']);
  }

  // =========================
  // NAVIGATION
  // =========================
  goHome() {
    this.router.navigate(['/home']);
  }

  goPpoe() {
    this.router.navigate(['/ppoe']);
  }

  goHotspot() {
    this.router.navigate(['/hotspot']);
  }

  ngOnDestroy() {
    this.ionViewWillLeave();
  }
}