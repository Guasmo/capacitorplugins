import { Injectable } from '@angular/core';
import { Device } from '@capacitor/device';

@Injectable({
  providedIn: 'root'
})
export class deviceInfoService { 
  async getInfoDevice() {
    const info = await Device.getInfo();
    console.log(info);
  }
}