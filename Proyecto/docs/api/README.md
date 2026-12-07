# Documentación de la API

Esta página describe la API REST para usuarios, proyectos y tareas. Usa las
operaciones de esta documentación para consultar los parámetros, los cuerpos
de solicitud y las respuestas disponibles.

## Acceso

- Interfaz interactiva: `/api-docs/`
- Especificación OpenAPI en JSON: `/api-docs/openapi.json`
- Archivo fuente de esta documentación: `docs/api/openapi.yaml`

La interfaz usa el servidor desde el que se abrió. Inicia la API y accede a
`/api-docs/`.

## Autenticación

El registro (`POST /api/auth/register`) y el inicio de sesión
(`POST /api/auth/login`) son públicos. Inicia sesión para obtener un
`accessToken` y usa **Authorize** en Swagger para autenticar las demás
operaciones. El token debe enviarse como un bearer token:

```http
Authorization: Bearer <accessToken>
```

## Secciones

- **Autenticación:** registro e inicio de sesión.
- **Usuarios:** consulta y administración de usuarios según sus permisos.
- **Proyectos:** operaciones sobre los proyectos del usuario autenticado.
- **Tareas:** operaciones sobre tareas asociadas a proyectos.

Cada operación indica los permisos requeridos, los datos que acepta y los
códigos de respuesta que puede devolver.
