import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { MikrotikService } from 'src/app/mikrotik-service';


@Component({
  selector: 'app-profile-hotspot',
  templateUrl: './profile-hotspot.component.html',
  styleUrls: ['./profile-hotspot.component.scss'],
  standalone: false,
})
export class ProfileHotspotComponent implements OnInit  {

  name = '';
  duration = '';
  rate = '2M/2M';

  constructor(
    private mikrotik: MikrotikService,
    private modalCtrl: ModalController,
    private router: Router
  ) {}

  ngOnInit(): void {
    
  }

  async saveProfile() {

    const res = await this.mikrotik.addHotspotProfile({
      name: this.name,
      duration: this.duration,
      rate: this.rate
    });

    if (res.success) {
      alert("Profile berhasil dibuat");

      this.name = '';
      this.duration = '';
      this.rate = '';
      this.router.navigate(['/hotspot']);
    } else {
      alert(res.error);
    }
  }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

}