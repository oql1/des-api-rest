# API de proyectos y tareas

API REST con Express y PostgreSQL para gestionar usuarios, proyectos y tareas. La autenticación usa tokens JWT; cada usuario accede a sus propios proyectos y tareas.

## Requisitos

- Node.js compatible con `--env-file` y pnpm 11.23.0.
- PostgreSQL y el cliente `psql` para aplicar las migraciones.

## Instalación

Desde la carpeta `Proyecto`:

```bash
pnpm install
cp .env.example .env
```

Edita `.env` y configura `DATABASE_URL` con la conexión a PostgreSQL. Genera un secreto para `JWT_SECRET` con el siguiente comando y copia el resultado en el archivo:

```bash
openssl rand -base64 32
```

El secreto debe tener al menos 32 caracteres. `PORT` es opcional y usa el puerto 3000 por defecto. Mantén `.env` fuera del control de versiones.

Aplica las migraciones en orden, usando la URL de tu base de datos:

```bash
psql "$DATABASE_URL" -f migrations/001_create_api_users.sql
psql "$DATABASE_URL" -f migrations/002_create_projects_and_tasks.sql
```

Estos comandos requieren que `DATABASE_URL` esté exportada en la terminal; el archivo `.env` lo carga la aplicación, no `psql`.

## Ejecución

```bash
pnpm dev    # desarrollo con recarga automática
pnpm start  # ejecución normal
```

La API estará disponible en `http://localhost:3000` y la documentación interactiva en `http://localhost:3000/api-docs/`. La especificación también está en `docs/api/openapi.yaml`.

CORS permite solicitudes desde cualquier origen, incluidos los encabezados de autorización.

## Autenticación y rutas

Registra un usuario con `POST /api/auth/register` enviando `username`, `email` y `password`. Después, `POST /api/auth/login` recibe `email` y `password` y devuelve un `accessToken`. Inclúyelo en las solicitudes protegidas:

```http
Authorization: Bearer <accessToken>
```

- `/api/users`: consulta y eliminación de usuarios según los permisos del usuario autenticado.
- `/api/projects`: creación, consulta, actualización y eliminación de proyectos. `POST /api/projects/:id/tasks` crea una tarea en un proyecto.
- `/api/tasks`: consulta, actualización y eliminación de tareas.

Consulta Swagger para los métodos, campos, filtros y respuestas de cada ruta.

## Otros comandos

```bash
pnpm test  # ejecuta las pruebas
pnpm doc   # genera la documentación JSDoc
```
