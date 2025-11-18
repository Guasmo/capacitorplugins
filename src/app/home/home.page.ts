import { fileSystemService } from './../services/filesystem.service';
import { clipboardService } from './../services/clipboard.service';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GeolocationService } from '../services/geolocation.service';
import { deviceInfoService } from '../services/device.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  templateUrl: './home.page.html',
})
export class HomePage {
  latitude: number | null = null;
  longitude: number | null = null;
  nombreArchivo: string = '';
  contenidoArchivo: string = '';
  contenidoLeido: string = '';

  constructor(
    private geoService: GeolocationService,
    private deviceService: deviceInfoService,
    private clipboardService: clipboardService,
    private fileSystemService: fileSystemService
  ) {}

  async obtenerUbicacion() {
    const position = await this.geoService.obtenerUbicacion();
    this.latitude = position.coords.latitude;
    this.longitude = position.coords.longitude;
  }

  async obtenerInfo() {
    await this.deviceService.getInfoDevice();
  }

  async writeClipBoard(input: string | number | null | undefined) {
    if (input) {
      await this.clipboardService.writeToClipboard(input.toString());
    }
  }

  async checkClipBoard() {
    await this.clipboardService.checkClipboard();
  }

  async writeFile() {
    const result = await this.fileSystemService.writeSecretFile(
      this.nombreArchivo,
      this.contenidoArchivo
    );
    this.contenidoLeido = result.message;
  }

  async readFile() {
    this.contenidoLeido = await this.fileSystemService.readSecretFile(this.nombreArchivo);
  }

  async readPath() {
    this.contenidoLeido = await this.fileSystemService.readFilePath(this.nombreArchivo);
  }

  async deleteFile() {
    const result = await this.fileSystemService.deleteSecretFile(this.nombreArchivo);
    this.contenidoLeido = result.message;
  }
}