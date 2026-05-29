import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MikrotikService, PppoeSecret } from '../mikrotik-service';
import { ProfilePpoeComponent } from '../modal/profile-ppoe/profile-ppoe.component';
import { SecretPpoeComponent } from '../modal/secret-ppoe/secret-ppoe.component';
import { ModalController, ToastController, Platform } from '@ionic/angular';
import { SessionService } from '../service/session';

@Component({
  selector: 'app-ppoe',
  templateUrl: './ppoe.page.html',
  styleUrls: ['./ppoe.page.scss'],
  standalone: false
})
export class PpoePage implements OnInit {

  name = '';
  secrets: PppoeSecret[] = [];
  filtered: PppoeSecret[] = [];
  isLoading = false;
  filterStatus: 'all' | 'active' | 'offline' = 'all';
  searchText = '';
  profile: any[] = [];
  profileNew = '';

  isMenuOpen = false;
  isEditOpen = false;
  selectedSecret: PppoeSecret | null = null;

  constructor(
    private mikrotik: MikrotikService,
    private router: Router,
    private modalCtrl: ModalController,
    private toastCtrl: ToastController,
    private platform: Platform,
    public session: SessionService
  ) {}

  ngOnInit() {
    this.ionViewWillEnter();
  }

  async ionViewWillEnter() {
    await this.platform.ready();

    if (!this.session.loggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    try {
      await this.load();
    } catch (err) {
      console.error(err);
      this.router.navigate(['/login']);
    }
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

  openAction(secret: PppoeSecret) {
    this.selectedSecret = secret;
    this.name = secret.name;
    this.profileNew = secret.profile;
    this.isMenuOpen = true;
  }

  openEditModal() {
    this.isMenuOpen = false;
    this.isEditOpen = true;
  }

  async ProfilePpoe() {
    const modal = await this.modalCtrl.create({
      component: ProfilePpoeComponent,
    });
    await modal.present();
  }

  async SecretPpoe() {
    const modal = await this.modalCtrl.create({
      component: SecretPpoeComponent,
    });
    await modal.present();
  }

  async load() {
    this.isLoading = true;

    try {
      const res = await this.mikrotik.getPppoeSecrets();
      const profiles = await this.mikrotik.getPpoeProfile();

      if (res?.success) {
        this.secrets = res.data || [];
      }

      if (profiles?.success) {
        this.profile = profiles.data || [];
      }

      this.applyFilter();

    } finally {
      this.isLoading = false;
    }
  }

  applyFilter() {
    this.filtered = this.secrets.filter(s => {

      const matchStatus =
        this.filterStatus === 'all' || s.status === this.filterStatus;

      const matchSearch =
        s.name.toLowerCase().includes(this.searchText.toLowerCase());

      return matchStatus && matchSearch;
    });
  }

  get activeCount() {
    return this.secrets.filter(s => s.status === 'active').length;
  }

  get offlineCount() {
    return this.secrets.filter(s => s.status === 'offline').length;
  }

  async EditPPoE() {
    this.isLoading = true;

    try {
      const res = await this.mikrotik.EditPpoe({
        name: this.name,
        profileNew: this.profileNew
      });

      if (res.success) {
        this.showToast(`PPPoE ${this.name} berhasil diperbarui`);
        this.isEditOpen = false;
        await this.load();
      } else {
        this.showToast(res.error || 'Gagal update', 'danger');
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
      const res = await this.mikrotik.deletePpoe({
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