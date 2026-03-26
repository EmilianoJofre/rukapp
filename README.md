# Rukapp

Plataforma web de delivery local para Villarrica, Chile.

## Estructura del proyecto

```
Rukkapp/
├── rukapp-api/      # Backend — Ruby on Rails 7.1 API
├── rukapp-web/      # Frontend — React + Vite + TypeScript
├── compose.yml      # Orquestación Docker para desarrollo local
├── .env.example     # Variables de entorno de referencia
└── README.md
```

---

## Desarrollo con Docker

### Requisitos previos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y corriendo
- Docker Compose v2 (incluido en Docker Desktop)

No necesitas tener Ruby, Node ni PostgreSQL instalados en tu máquina.

---

### Primera vez — setup inicial

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd Rukkapp

# 2. Copiar y revisar variables de entorno
cp .env.example .env
# Editar .env si necesitas cambiar algo (en desarrollo los valores por defecto funcionan)

# 3. Construir las imágenes y levantar todos los servicios
docker compose up --build
```

Espera a ver algo como:
```
api   | ▶ Preparando base de datos...
api   | ✓ Base de datos lista.
api   | => Booting Puma
api   | => Rails 7.1.6 application starting in development
api   | * Listening on http://0.0.0.0:3000
web   | VITE v8.x.x  ready in Xs
web   | ➜  Local:   http://localhost:5173/
```

Abre el navegador en `http://localhost:5173`.

---

### Levantar el entorno (uso diario)

```bash
# Levantar todos los servicios en foreground (ver logs)
docker compose up

# Levantar en background
docker compose up -d

# Ver logs en tiempo real (si está en background)
docker compose logs -f

# Ver logs de un servicio específico
docker compose logs -f api
docker compose logs -f web
docker compose logs -f db
```

---

### Detener el entorno

```bash
# Detener sin borrar contenedores ni volúmenes
docker compose stop

# Detener y eliminar contenedores (los volúmenes se conservan)
docker compose down

# Detener y eliminar TODO incluyendo volúmenes (⚠️ borra la base de datos)
docker compose down -v
```

---

### Reconstruir contenedores

Necesario cuando cambias `Gemfile`, `package.json`, o los `Dockerfile.dev`:

```bash
# Reconstruir todos los servicios
docker compose up --build

# Reconstruir solo uno
docker compose up --build api
docker compose up --build web
```

---

### Migraciones de base de datos

Las migraciones se ejecutan automáticamente al levantar el servicio `api`.
Si necesitas correrlas manualmente:

```bash
# Correr migraciones pendientes
docker compose exec api bundle exec rails db:migrate

# Ver estado de migraciones
docker compose exec api bundle exec rails db:migrate:status

# Rollback de la última migración
docker compose exec api bundle exec rails db:rollback

# Reset completo de BD (⚠️ borra todos los datos)
docker compose exec api bundle exec rails db:drop db:create db:migrate
```

---

### Consola de Rails

```bash
docker compose exec api bundle exec rails console
```

---

### Instalar nuevas gemas

```bash
# 1. Agregar la gem al Gemfile

# 2. Instalar dentro del contenedor
docker compose exec api bundle install

# 3. Reiniciar el servidor
docker compose restart api
```

> Si la gem necesita extensiones nativas (C), puede ser necesario reconstruir:
> `docker compose up --build api`

---

### Instalar nuevos paquetes npm

```bash
# 1. Instalar dentro del contenedor
docker compose exec web npm install <paquete>

# package.json y package-lock.json se actualizan en el host automáticamente
# porque el directorio está montado como volumen.
```

---

### Generar migraciones y modelos

```bash
# Generar un modelo
docker compose exec api bundle exec rails generate model NombreModelo campo:tipo

# Generar una migración
docker compose exec api bundle exec rails generate migration NombreMigracion

# Correr la migración nueva
docker compose exec api bundle exec rails db:migrate
```

---

### Acceder directamente a PostgreSQL

```bash
# Cliente psql dentro del contenedor de la base de datos
docker compose exec db psql -U rukapp -d rukapp_development
```

---

## Servicios y puertos

| Servicio | URL local | Puerto |
|---|---|---|
| Frontend (React) | http://localhost:5173 | 5173 |
| API (Rails) | http://localhost:3000 | 3000 |
| PostgreSQL | localhost:5432 | 5432 |

---

## Archivos de entorno

| Archivo | Descripción |
|---|---|
| `.env.example` | Plantilla con todos los valores necesarios |
| `.env` | Valores locales reales (no se sube a git) |

Variables disponibles:

| Variable | Descripción | Valor por defecto |
|---|---|---|
| `DB_USERNAME` | Usuario de PostgreSQL | `rukapp` |
| `DB_PASSWORD` | Contraseña de PostgreSQL | `rukapp` |
| `SECRET_KEY_BASE` | Secret base de Rails | valor de desarrollo |
| `DEVISE_JWT_SECRET_KEY` | Secret para JWT | valor de desarrollo |
| `VITE_API_URL` | URL de la API (vista desde el browser) | `http://localhost:3000/api/v1` |
| `FRONTEND_URL` | URL del frontend (usada por CORS) | `http://localhost:5173` |

> **En producción**, generar secrets seguros con:
> ```bash
> openssl rand -hex 64
> ```

---

## Solución de problemas comunes

### El servidor Rails no arranca — "server.pid already exists"

Esto ocurre si el contenedor se detuvo sin hacer un stop limpio.
El entrypoint lo resuelve automáticamente. Si persiste:

```bash
docker compose exec api rm -f tmp/pids/server.pid
docker compose restart api
```

---

### Cambios en el frontend no se reflejan (hot reload no funciona)

Vite usa polling dentro de Docker. Si los cambios no se reflejan:

1. Asegúrate de que el archivo se esté guardando correctamente
2. Espera 1-2 segundos (el polling tiene un intervalo de 300ms)
3. Si persiste: `docker compose restart web`

---

### Error de conexión a la base de datos al arrancar la API

La API espera que PostgreSQL esté listo antes de arrancar (via healthcheck).
Si ves errores de conexión al inicio, Docker Compose los resuelve automáticamente con el sistema de dependencias. Si el error persiste después de 30 segundos:

```bash
# Verificar que el contenedor de db está sano
docker compose ps

# Ver logs de la base de datos
docker compose logs db

# Reiniciar solo la base de datos
docker compose restart db
```

---

### Las gems no se encuentran después de `docker compose up --build`

El volumen `api_gems` persiste entre rebuilds, pero puede quedar desactualizado.
Forzar reinstalación limpia:

```bash
docker compose down -v
docker compose up --build
```

---

### Conflicto de puertos — "port already in use"

Si tienes PostgreSQL, Rails o Vite corriendo localmente, Docker no puede usar los mismos puertos.

Opciones:
1. Detener los servicios locales antes de levantar Docker
2. Cambiar los puertos en `compose.yml` (sólo el puerto del host, ej: `"3001:3000"`)

---

## Stack tecnológico

| Componente | Tecnología |
|---|---|
| Backend | Ruby 3.3.7, Rails 7.1, Puma |
| Frontend | React 19, Vite 8, TypeScript |
| Base de datos | PostgreSQL 16 |
| Autenticación | Devise + JWT |
| UI | shadcn/ui, Tailwind CSS v4 |
| Estado | Zustand, TanStack Query |
