import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MikrotikService, Hotspot } from '../mikrotik-service';
import { GenerateHotspotComponent } from '../modal/generate-hotspot/generate-hotspot.component';
import { ProfileHotspotComponent } from '../modal/profile-hotspot/profile-hotspot.component';
import { ModalController, ToastController, Platform } from '@ionic/angular';
import { SessionService } from '../service/session';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-hotspot',
  templateUrl: './hotspot.page.html',
  styleUrls: ['./hotspot.page.scss'],
  standalone: false
})
export class HotspotPage implements OnInit {

  hotspot: Hotspot[] = [];
  filtered: Hotspot[] = [];
  isLoading = false;
  filterStatus: 'all' | 'active' | 'offline' = 'all';
  searchText = '';
  isMenuOpen = false;
  isEditOpen = false;
  selectedSecret: Hotspot | null = null;
  profile: any[] = [];
  name = '';
  password = '';
  profileNew = '';

  constructor(
    private router: Router,
    private mikrotik: MikrotikService,
    private modalCtrl: ModalController,
    private toastCtrl: ToastController,
    private platform: Platform,
    public session: SessionService
  ) {}

  ngOnInit() {
    this.ionViewWillEnter();
  }

  async showToast(msg: string, color: string = 'success') {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color,
      position: 'bottom'
    });
    toast.present();
  }

  openAction(secret: Hotspot) {
    this.selectedSecret = secret;
    this.name = secret.name;
    this.password = secret.password;
    this.profileNew = secret.profile;
    this.isMenuOpen = true;
  }

  openEditModal() {
    this.isMenuOpen = false;
    this.isEditOpen = true;
  }

  async ionViewWillEnter() {
    await this.platform.ready();

    if (!this.session.loggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    await this.load();
  }

  async GenerateHotspot() {
    const modal = await this.modalCtrl.create({
      component: GenerateHotspotComponent,
    });
    await modal.present();
  }

  async ProfileHotspot() {
    const modal = await this.modalCtrl.create({
      component: ProfileHotspotComponent,
    });
    await modal.present();
  }

 async load() {
  this.isLoading = true;

  try {

    const res = await this.mikrotik.getHotspot();
    const data = await this.mikrotik.getHotspotProfiles();

    console.log('HOTSPOT RAW:', res);

    if (res?.success) {

      this.hotspot = (res.data || []).map((item: any) => ({
        name: item.name || '-',
        password: item.password || '-',
        profile: item.profile || '-',
        status: (item.status || 'offline').toLowerCase()
      }));

      this.filtered = [...this.hotspot];
    }

    if (data?.success) {
      this.profile = data.data || [];
    }

  } finally {
    this.isLoading = false;
  }
}

  applyFilter() {
    this.filtered = this.hotspot.filter(s => {
      const matchStatus =
        this.filterStatus === 'all' || s.status === this.filterStatus;

      const matchSearch =
        s.name.toLowerCase().includes(this.searchText.toLowerCase());

      return matchStatus && matchSearch;
    });
  }

  get activeCount() {
    return this.hotspot.filter(s => s.status === 'active').length;
  }

  get offlineCount() {
    return this.hotspot.filter(s => s.status === 'offline').length;
  }

  async EditHotspot() {
    this.isLoading = true;

    try {
      const res = await this.mikrotik.EditHotspot({
        name: this.name,
        password: this.password,
        profileNew: this.profileNew
      });

      if (res.success) {
        this.showToast('User ' + this.name + ' berhasil diperbarui');
        this.isEditOpen = false;
        await this.load();
      } else {
        this.showToast(res.error || 'Terjadi kesalahan', 'danger');
      }

    } catch {
      this.showToast('Error koneksi ke MikroTik', 'danger');
    } finally {
      this.isLoading = false;
    }
  }

  async confirmDelete() {
    if (!confirm(`Hapus user ${this.name}?`)) return;

    this.isMenuOpen = false;
    this.isLoading = true;

    try {
      const res = await this.mikrotik.deleteHotspot({
        name: this.name
      });

      if (res.success) {
        this.showToast('User berhasil dihapus');
        await this.load();
      } else {
        this.showToast(res.error || 'Gagal hapus', 'danger');
      }

    } finally {
      this.isLoading = false;
    }
  }

  async logout() {
    this.session.clearSession();

    await Preferences.remove({ key: 'mikrotik' });

    this.router.navigate(['/login']);
  }

  goHome() {
    this.router.navigate(['/home']);
  }

  goPpoe() {
    this.router.navigate(['/ppoe']);
  }

  goHotspot() {
    this.router.navigate(['/hotspot']);
  }
}