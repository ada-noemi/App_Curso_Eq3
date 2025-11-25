import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alberto-sosa',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alberto-sosa.component.html',  // ← CORREGIDO
  styleUrl: './alberto-sosa.component.css',      // ← CORREGIDO
})
export class AlbertoSosaComponent implements OnInit {  // ← CORREGIDO

  ngOnInit() {
    this.generarParticulas();
  }

  generarParticulas() {
    const container = document.querySelector('.particles');
    const total = 25;
    
    for(let i = 0; i < total; i++) {
      const el = document.createElement('div');
      el.className = 'particle';
      const size = 6 + Math.random() * 14;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${Math.random() * 100}%`;
      const dur = 10 + Math.random() * 15;
      el.style.animationDuration = `${dur}s`;
      el.style.animationDelay = `${-Math.random() * dur}s`;
      
      if (container) {
        container.appendChild(el);
      }
    }
  }
}