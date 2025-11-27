# Backend API - Gestión de Posts

API REST desarrollada en Node.js con Express y PostgreSQL para la gestión de posts.

## Requisitos

- Node.js (v14 o superior)
- PostgreSQL (v12 o superior)

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar el archivo `.env` con tus credenciales de PostgreSQL:
```
PORT=4000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=tcit_db
DB_USER=postgres
DB_PASSWORD=tu_password
```

3. Crear la base de datos en PostgreSQL:
```sql
CREATE DATABASE tcit_db;
```

4. Iniciar el servidor:
```bash
npm start
```

Para desarrollo con auto-reload:
```bash
npm run dev
```

El servidor estará disponible en `http://localhost:4000`

## Endpoints

### GET /api/posts
Obtiene todos los posts.

**Respuesta:**
```json
[
  {
    "id": 1,
    "name": "Mi primer post",
    "description": "Esta es la descripción",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
]
```

### POST /api/posts
Crea un nuevo post.

**Body:**
```json
{
  "name": "Mi primer post",
  "description": "Esta es la descripción"
}
```

**Respuesta:**
```json
{
  "id": 1,
  "name": "Mi primer post",
  "description": "Esta es la descripción",
  "createdAt": "2024-01-01T12:00:00.000Z"
}
```

### DELETE /api/posts/:id
Elimina un post por su ID.

**Respuesta:**
```json
{
  "id": 1,
  "name": "Mi primer post",
  "description": "Esta es la descripción",
  "createdAt": "2024-01-01T12:00:00.000Z"
}
```

## Estructura del Proyecto

```
backend/
├── src/
│   ├── config/
│   │   └── database.js      # Configuración de PostgreSQL
│   ├── controllers/
│   │   └── postController.js # Lógica de negocio
│   ├── models/
│   │   └── postModel.js      # Modelo de datos
│   ├── routes/
│   │   └── postRoutes.js     # Definición de rutas
│   └── index.js              # Servidor principal
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Notas

- La tabla `posts` se crea automáticamente al iniciar el servidor si no existe.
- Todos los endpoints retornan JSON en formato camel-case.
- El código sigue convenciones camel-case para JavaScript.

