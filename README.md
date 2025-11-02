# Equipo 3 - Los Terroristas de la Tech

Proyecto colaborativo Angular 20.

## 🚀 Instalación

```bash
git clone https://github.com/ada-noemi/App_Curso_Eq3.git
cd App_Curso_Eq3
npm install
ng serve
```

---

## 📝 Pasos para Integrar tu Proyecto

### 1. Crea tu rama
```bash
git checkout -b tu-nombre
```

### 2. Crea tu carpeta de componente
- Copia tu carpeta completa a: `src/app/tu-nombre/`

### 3. Copia tus imágenes
- Copia tus imágenes/videos a: `public/tu-nombre/`
- En tu HTML cambia `assets/` por `tu-nombre/`

### 4. Agrega tu ruta
- Edita: `src/app/app.routes.ts`
- Importa tu componente y agrega tu ruta

### 5. Agrégale a la página principal
- Edita: `src/app/home/home.component.ts`
- Actualiza el array `integrantes` con tu info

### 6. Actualiza la navbar
- Edita: `src/app/navbar/navbar.component.html`
- Cambia un link por tu nombre

### 7. Prueba que funcione
- Ve a: `http://localhost:4200/tu-nombre`

### 8. Sube tus cambios
```bash
git add .
git commit -m "Agrega proyecto de [tu-nombre]"
git push origin tu-nombre
```

### 9. Crea un Pull Request
- Ve a GitHub y crea el PR de tu rama a `main`

---


**¡Listo! 💻**
