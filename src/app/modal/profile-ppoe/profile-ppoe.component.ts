import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { MikrotikService } from 'src/app/mikrotik-service';


@Component({
  selector: 'app-profile-ppoe',
  templateUrl: './profile-ppoe.component.html',
  styleUrls: ['./profile-ppoe.component.scss'],
  standalone: false,
})
export class ProfilePpoeComponent  implements OnInit {
  name: string = '';
  rate: number = 0;


  constructor(
    private modalCtrl: ModalController, 
    private mikrotik: MikrotikService,
    private router: Router
  ) {}

  ngOnInit() {}


  async addProfile(){

    try {

      const res = await this.mikrotik.addPpoeProfile({
        name: this.name,
        rate: this.rate
      });

      if (res.success) {

        alert('Profile berhasil dibuat');

        this.name = '';
        this.rate = 0;
        this.router.navigate(['/ppoe']);        

      } else {
        alert('Gagal' + res.error || 'Tidak bisa membuat Profile');
      }

    } catch (err: any) {
      alert('Error' +  JSON.stringify(err));
    }
  }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }


}
