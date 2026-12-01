# PlayLog API

API REST para gestionar un catálogo de videojuegos con sus reseñas. Hecha con **Node.js, Express, MongoDB (Mongoose) y JWT**.

Cualquiera puede consultar los juegos y las reseñas. Los usuarios registrados crean sus propios juegos y reseñas, y solo ellos (o un administrador) pueden modificarlos o borrarlos.

## Tecnologías

- Node.js 22 y Express 5
- MongoDB 8 con Mongoose
- Autenticación con JWT y contraseñas cifradas con bcrypt
- Jest para los tests unitarios
- Docker Compose para levantar MongoDB y Mongo Express

## Requisitos previos

- Node.js 20 o superior
- Docker y Docker Compose
- Un cliente HTTP para probar la API (Postman)

## Instalación

```bash
git clone https://github.com/TU_USUARIO/PlayLog.git
cd PlayLog
npm install
```

## Variables de entorno

Copia el archivo de ejemplo y rellena los valores vacíos:

```bash
cp .env.example .env
```

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto de la API | `3000` |
| `NODE_ENV` | Entorno. En `development` los errores incluyen el stack | `development` |
| `MONGO_HOST` | Host de MongoDB | `localhost` |
| `MONGO_PORT` | Puerto de MongoDB | `27017` |
| `MONGO_USER` | Usuario root de MongoDB | `root` |
| `MONGO_PASSWORD` | Contraseña de MongoDB (**obligatoria**) | `playlog1234` |
| `MONGO_DB` | Nombre de la base de datos | `playlog` |
| `MONGO_AUTH_SOURCE` | Base donde se autentica el usuario | `admin` |
| `JWT_SECRET` | Clave para firmar los tokens (**obligatoria**) | una cadena larga y aleatoria |
| `JWT_EXPIRES_IN` | Duración del token | `24h` |

El archivo `.env` no se sube al repositorio. `docker-compose.yml` lee de él las credenciales de MongoDB.

## Arrancar el proyecto

1. Levanta MongoDB y Mongo Express:
   ```bash
   docker compose up -d
   ```
2. Arranca la API en modo desarrollo (se reinicia al guardar):
   ```bash
   npm run dev
   ```
   O en modo producción: `npm start`.

Cuando todo va bien, la terminal muestra:
```
Conectado a MongoDB (playlog@localhost)
Servidor escuchando en el puerto 3000
```

- API: http://localhost:3000/api
- Mongo Express (ver la base de datos): http://localhost:8081 (usuario `admin`, contraseña `admin`)

Para parar los contenedores usa `docker compose down`. **No añadas `-v`**, porque borra la base de datos.

## Tests

```bash
npm test
```

Son tests unitarios que no necesitan conexión a la base de datos. Cubren el middleware de roles (`requireRole`), la función de permisos (`canModify`) y la construcción de filtros (`buildFilter`).

## Estructura

```
src/
├── config/db.js              conexión a MongoDB
├── models/                   esquemas de Mongoose (User, Game, Review)
├── services/                 lógica de negocio y consultas
├── controllers/              capa HTTP: leen la petición y responden
├── routes/                   URLs y middlewares de cada ruta
├── middlewares/              verifyToken, requireRole y errorHandler
├── utils/                    funciones puras (canModify, buildFilter)
├── app.js                    configuración de Express
└── index.js                  arranque del servidor
tests/                        tests unitarios con Jest
docs/                         colección de Postman
```

## Endpoints

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/api/auth/register` | Público |
| POST | `/api/auth/login` | Público |
| GET | `/api/users` | Solo admin |
| GET | `/api/games` | Público |
| GET | `/api/games/:id` | Público |
| POST | `/api/games` | Usuario autenticado |
| PATCH | `/api/games/:id` | Dueño o admin |
| DELETE | `/api/games/:id` | Dueño o admin |
| GET | `/api/games/:id/reviews` | Público |
| POST | `/api/games/:id/reviews` | Usuario autenticado |
| DELETE | `/api/reviews/:id` | Autor o admin |

Las rutas protegidas necesitan la cabecera `Authorization: Bearer <token>`. El token se obtiene en `POST /api/auth/login`.

**Filtros de `GET /api/games`:** `genre`, `platform`, `minYear`, `maxYear`, `search`, `page`, `limit`, `sortBy` (`title`, `releaseYear` o `createdAt`) y `direction` (`asc` o `desc`).

Ejemplo: `GET /api/games?genre=rpg&platform=PC&minYear=2015&page=1&limit=5`

## Probar con Postman

La colección está en `docs/PlayLog.postman_collection.json`. Impórtala en Postman, rellena la variable `token` con el resultado del login y las variables `gameId` y `reviewId` con los ids que devuelva la API.

## Administradores

El registro público siempre crea usuarios con rol `user`. Para crear un administrador, registra un usuario y cambia su campo `rol` a `admin` directamente en la base de datos (por ejemplo, desde Mongo Express). Después hay que volver a hacer login, porque el rol viaja dentro del token.
