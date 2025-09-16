import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'home',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatCardModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit, OnDestroy {
  banners = [
    'banner1.png',
    'banner2.png',
    'banner3.jpg',
    'banner4.png'
  ];
  currentIndex = 0;
  fade = true;
  intervalId: any;

  carreras = ['Ingeniería', 'Administración', 'Computación'];
  estudios = ['Técnico', 'Profesional', 'Diplomado'];
  sedes = ['Lima', 'Arequipa', 'Trujillo'];

  selectedCarrera = '';
  selectedEstudio = '';
  selectedSede = '';

  activeTab = 'modalidades';

  ngOnInit() {
    this.intervalId = setInterval(() => this.nextBanner(), 5000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  nextBanner() {
    this.fade = false;           
    setTimeout(() => {
      this.currentIndex = (this.currentIndex + 1) % this.banners.length;
      this.fade = true;          
    }, 500); 
  }

  prevBanner() {
    this.fade = false;
    setTimeout(() => {
      this.currentIndex = (this.currentIndex - 1 + this.banners.length) % this.banners.length;
      this.fade = true;
    }, 500);
  }

  buscarCarreras() {
    alert(`Buscando carreras para:
      Carrera: ${this.selectedCarrera}
      Estudio: ${this.selectedEstudio}
      Sede: ${this.selectedSede}`);
  }
}
