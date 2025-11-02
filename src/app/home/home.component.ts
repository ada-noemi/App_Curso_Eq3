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
      nombre: 'Integrante 2',
      ruta: '/integrante-2',
      imagen: 'https://via.placeholder.com/300x300/667eea/ffffff?text=Integrante+2',
      especialidad: 'Pendiente de agregar'
    },
    {
      nombre: 'Integrante 3',
      ruta: '/integrante-3',
      imagen: 'https://via.placeholder.com/300x300/764ba2/ffffff?text=Integrante+3',
      especialidad: 'Pendiente de agregar'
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
