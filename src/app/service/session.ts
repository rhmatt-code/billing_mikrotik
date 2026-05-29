import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  ip: string = '';
  username: string = '';
  password: string = '';
  port: number = 8728;

  loggedIn: boolean = false;

  // 🔥 TAMBAHAN: DEMO MODE FLAG
  isDemoMode: boolean = false;

  // =========================
  // REAL SESSION
  // =========================
  setSession(data: any) {

    this.isDemoMode = false;

    this.ip = data.ip;
    this.username = data.username;
    this.password = data.password;
    this.port = Number(data.port);

    this.loggedIn = true;
    this.isDemoMode = false;
  }

  // =========================
  // DEMO SESSION
  // =========================
  setDemo() {

    this.isDemoMode = true;

    this.ip = '192.168.88.1';
    this.username = 'demo';
    this.password = 'demo';
    this.port = 8728;

    this.loggedIn = true;
  }

  // =========================
  // CLEAR SESSION
  // =========================
  clearSession() {

    this.ip = '';
    this.username = '';
    this.password = '';
    this.port = 8728;

    this.loggedIn = false;
    this.isDemoMode = false;
  }

  // =========================
  // HELPER
  // =========================
  isLoggedIn(): boolean {
    return this.loggedIn;
  }

}