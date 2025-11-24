
# Cómo levantar tu proyecto Angular en Docker desde cero

## 1. Crea estos archivos en la raíz del proyecto:

### Dockerfile
```dockerfile
FROM node:18
RUN npm install -g @angular/cli
WORKDIR /app
RUN git clone https://github.com/ada-noemi/App_Curso_Eq3.git .
RUN npm install && ng build --configuration=production
# El build queda en /app/dist/app-angular/browser
```

### Dockerfile.nginx
```dockerfile
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

### nginx.conf
```nginx
server {
		listen 80;
		server_name localhost;
		root /usr/share/nginx/html;
		index index.html;
		location / {
				try_files $uri $uri/ /index.html;
		}
		auth_basic off;
}
```

### docker-compose.yml
```yaml
version: '3'
services:
  angular-build:
    build:
      context: .
      dockerfile: Dockerfile
    volumes:
      - ./dist:/app/dist
    command: sh -c "npm install && ng build --configuration=production"

  nginx:
    build:
      context: .
      dockerfile: Dockerfile.nginx
    depends_on:
      - angular-build
    ports:
      - "8081:80"
    volumes:
      - ./dist/app-angular/browser:/usr/share/nginx/html

```

## 2. Comandos para limpiar y levantar

Limpia todo:
```
docker-compose down --rmi all -v
```

Construye y ejecuta:
```
docker-compose up --build
```

## 3. Accede a tu app

Abre tu navegador en:
```
http://localhost:8081
```

---
Eso es todo. Así puedes levantar tu proyecto Angular en Docker desde cero, con los archivos y comandos necesarios.
