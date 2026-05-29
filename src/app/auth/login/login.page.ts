import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { MikrotikService } from 'src/app/mikrotik-service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SessionService } from 'src/app/service/session';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['login.page.scss'],
  standalone: false
})
export class LoginPage {

  userForm: FormGroup;

  ip: string = '';
  username: string = '';
  password: string = '';
  port: number = 8728;

  constructor(
    private fb: FormBuilder,
    private session: SessionService,
    private loadingCtrl: LoadingController,
    private mikrotik: MikrotikService,
    private router: Router
  ) {

    this.userForm = this.fb.group({
      ip: [''],
      username: [''],
      password: ['']
    });
  }

  async ionViewWillEnter() {

    const { value } = await Preferences.get({
      key: 'mikrotik'
    });

    if (value) {
      const data = JSON.parse(value);

      this.ip = data.ip || '';
      this.username = data.username || '';
      this.port = Number(data.port || 8728);
    }
  }

  async login() {

    const loading = await this.loadingCtrl.create({
      message: 'Connecting...'
    });

    await loading.present();

    try {


      if (this.username === 'demo' && this.password === 'demo') {

        this.session.setDemo();

        await loading.dismiss();

        this.router.navigate(['/home']);
        return;
      }

      const result = await this.mikrotik.connect({
        ip: this.ip,
        username: this.username,
        password: this.password,
        port: Number(this.port)
      });

      if (result.success) {

        await Preferences.set({
          key: 'mikrotik',
          value: JSON.stringify({
            ip: this.ip,
            username: this.username,
            port: this.port
          })
        });

        this.session.setSession({
          ip: this.ip,
          username: this.username,
          password: this.password,
          port: this.port
        });

        this.router.navigate(['/home']);

      } else {
        alert('Login gagal');
      }

    } catch (err) {

      console.error(err);
      alert("Error koneksi: " + JSON.stringify(err));

    } finally {
      await loading.dismiss();
    }
  }

  async fillDemo() {

  this.ip = '192.168.88.1';
  this.port = 8728;

  this.username = 'demo';
  this.password = 'demo';

  await this.login();
  }
}