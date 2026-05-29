import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { MikrotikPlugin } from 'mikrotik-plugin/src';
import { SessionService } from './service/session';
import { DemoDataService } from './service/demo-data';

export interface Connect{
  ip: string;
  username: string;
  password: string;
  port: number;
}

export interface PppoeSecret {
  name: string;
  profile: string;
  service: string;
  comment: string;
  status: 'active' | 'offline';
  ipAddress?: string;
  uptime?: string;
  caller?: string;
} 

export interface Hotspot {
  name: string;
  profile: string;
  password: string;
  status: 'active' | 'offline';
  ipAddress?: string;
  uptime?: string;
}

export interface RouterResource {
  uptime: string;
  model: string;
  version: string;
  cpu: string;
  ram: string;
  disk: string;
}

export interface MikrotikLog {
  time: string;
  message: string;
  topics: string;
}

@Injectable({ providedIn: 'root' })
export class MikrotikService {

   constructor(
    private session: SessionService,
    private demo: DemoDataService
  ) {}


  async connect(options:{ip: string, username: string, password: string, port: number}) {
    return await MikrotikPlugin.connect(options);
  }

  async getLogs(): Promise<{ success: boolean; logs?: MikrotikLog[]; error?: string }> {
    if (this.session.isDemoMode) {
      return this.demo.getLogs();
    }
    try {
      const result = await MikrotikPlugin.getLogs();
      return result;
    } catch (e: any) {
      return { 
        success: false, 
        error: e.message || "Gagal memanggil fungsi getLogs di Plugin" 
      };
    }
  }

  async getIdentity(): Promise<any>{
    if (this.session.isDemoMode) {
      return this.demo.getIdentity();
    }
    return await MikrotikPlugin.getIdentity();
  }

  async getPppoeSecrets(): Promise<{ success: boolean; data: PppoeSecret[] }> {
    if (this.session.isDemoMode) {
      return this.demo.getPppoeProfile();
    }
    return await MikrotikPlugin.getPppoeSecrets();
  }

async getHotspot(): Promise<{ success: boolean; data: Hotspot[] }> {

  console.log('DEMO MODE:', this.session.isDemoMode);

  if (this.session.isDemoMode) {

    console.log('PAKAI DEMO');

    return this.demo.getHotspotUsers();
  }

  console.log('PAKAI PLUGIN');

  return await MikrotikPlugin.getHotspot();
}

  async getActiveOnly(): Promise<{ success: boolean; data: PppoeSecret[] }> {
    return await MikrotikPlugin.getActiveOnly();
  }

  async getResource(): Promise<any> {
    if (this.session.isDemoMode) {
      return this.demo.getResource();
    }
  return await MikrotikPlugin.getResource();
}
  async getPpoeProfile(): Promise<any> {
    if (this.session.isDemoMode) {
      return this.demo.getPppoeProfile();
    }
    return await MikrotikPlugin.getPppoeProfile();
  }

  async addPpoeProfile(data:{name: string, rate: number}): Promise<any> {
    if (this.session.isDemoMode) {
      return this.demo.addPppoeProfile(data);
    }

    return await MikrotikPlugin.addPppoeProfile(data);
  }

  async addPpoeSecret(data: {username: string; password: string; profile: string;}): Promise<any> {
    if (this.session.isDemoMode) {
      return this.demo.addPppoeSecret(data);
    }
    return await MikrotikPlugin.addPppoeSecret(data);
  }
  
  async addHotspotProfile(data: {name: string; duration: string; rate: string;}): Promise<any> {
    if (this.session.isDemoMode) {
      return this.demo.addHotspotProfile(data);
    }
    return await MikrotikPlugin.addHotspotProfile(data);
  }

  async generateHotspotVouchers(data:any) {
    if (this.session.isDemoMode) {
      return this.demo.generateHotspotVouchers(data);
    }
    return await MikrotikPlugin.generateHotspotVouchers(data);
  }

  async getHotspotProfiles(): Promise<any> {
    if (this.session.isDemoMode) {
    return this.demo.getHotspotProfiles();
  }

  return await MikrotikPlugin.getHotspotProfiles();
  }

  async EditPpoe(data: {name: string; profileNew: string;}): Promise<any> {
    return await MikrotikPlugin.editPPoE(data);
  }
  async deletePpoe(data: {name: string}): Promise<any> {
    return await MikrotikPlugin.deletePPoE(data);
  }

  async EditHotspot(data: {name: string; password: string; profileNew: string}): Promise<any> {
    return await MikrotikPlugin.EditHotspot(data);
  }

  async deleteHotspot(data: {name: string}): Promise<any> {
    return await MikrotikPlugin.deleteHotspot(data);
  }
}