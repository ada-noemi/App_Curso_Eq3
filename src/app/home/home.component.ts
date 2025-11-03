import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  integrantes = [
    {
      nombre: 'Adaia Renteria',
      ruta: '/noemi-renteria',
      imagen: 'noemi-renteria/soy_yo.jpg',
      especialidad: 'Desarrollo de Software'
    },
    {
      nombre: 'Dylan Almaguer',
      ruta: '/dylan-almaguer',
      imagen: 'dylan-almaguer/toallin.jpg',
      especialidad: 'Desarrollo de Software'
    },
    {
      nombre: 'Mairene Espejel',
      ruta: '/mairene-espejel',
      imagen: 'mairene-espejel/atardecer.jpg',
      especialidad: 'Entornos Virtuales y Negocios Digitales'
    },
    {
      nombre: 'Integrante 4',
      ruta: '/integrante-4',
      imagen: 'https://via.placeholder.com/300x300/667eea/ffffff?text=Integrante+4',
      especialidad: 'Pendiente de agregar'
    },
    {
      nombre: 'Integrante 5',
      ruta: '/integrante-5',
      imagen: 'https://via.placeholder.com/300x300/764ba2/ffffff?text=Integrante+5',
      especialidad: 'Pendiente de agregar'
    }
  ];
}
