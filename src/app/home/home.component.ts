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
      nombre: 'Misa Cortes',
      ruta: '/misa-cortes',
      imagen: 'misa-cortes/Portada.png',
      especialidad: 'Desarrollo de Software'
    },
    {
  nombre: 'Alberto Sosa Rivera',
  descripcion: 'Me gustan las historias del Murim',
  ruta: '/alberto',
  especialidad: "infreastructura en redes digitales"
    }
  ];
}
