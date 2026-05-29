import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { MikrotikService } from 'src/app/mikrotik-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-secret-ppoe',
  templateUrl: './secret-ppoe.component.html',
  styleUrls: ['./secret-ppoe.component.scss'],
  standalone: false,
})
export class SecretPpoeComponent  implements OnInit {
  
  profiles: any[] = [];
  name: string = '';
  password: string = '';
  rate: number = 0;
  profile: string = '';


  constructor(
    private modalCtrl: ModalController,
    private mikrotik: MikrotikService,
    private router: Router
  ) {}

  ngOnInit() {
    this.load();
  }

  async load(){
    const res = await this.mikrotik.getPpoeProfile();
    if (res.success){
      this.profiles = res.data;
    }
    
  }

  async addPpoe(){

    try {
      const res = await this.mikrotik.addPpoeSecret({
        username: this.name,
        password: this.password,
        profile: this.profile
      });

      if (res.success) {

        alert('PPPoE berhasil dibuat');

        this.name = '';
        this.password = '';
        this.profile = '';
        this.router.navigate(['/ppoe']);
      } else {
        alert('Gagal' + res.error || 'Tidak bisa membuat akun');
      }

    } catch (err: any) {
      alert('Error' +  JSON.stringify(err));
    }

  }

  cancel(){
    return this.modalCtrl.dismiss('cancel');
  }
  

}
