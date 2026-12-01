# API de incidencias del aula

API REST hecha con Express y TypeScript para gestionar las incidencias del aula. Permite listar, consultar y crear incidencias. Los datos se guardan en un array en memoria, así que se restablecen al reiniciar el servidor.

Proyecto creado a partir del template de clase: [template-node-ts-api-mongo](https://github.com/oriolcortes/template-node-ts-api-mongo).

## Instalación y ejecución

Requisitos: Node.js 22 o superior y pnpm.

```bash
git switch feat/incidents
pnpm install
cp .env.example .env   # solo se usa PORT
```

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Arranca `src/server.ts` con `tsx watch`, sin compilar y reiniciando al guardar. |
| `pnpm build` | Compila con `tsc` y deja el JavaScript en `dist/`. |
| `pnpm start:local` | Ejecuta la versión compilada (`dist/server.js`) cargando el `.env`. |
| `pnpm lint` | Pasa ESLint por `src`. |

Configuración que aporta el template:

- `noImplicitAny` impide que una variable o un parámetro quede con tipo `any` sin declararlo. Si TypeScript no puede deducir el tipo, hay que escribirlo.
- `package.json` tiene `"type": "module"`, por eso en `tsconfig.json` se usa `"module": "NodeNext"` y `"moduleResolution": "NodeNext"`. Por el mismo motivo, los imports relativos terminan en `.js` (`import app from './app.js'`).

## Estructura de carpetas

| Carpeta | Función |
|---|---|
| `src/routes` | Asocia cada método y URL con la función del controlador que lo atiende. No contiene lógica. |
| `src/controllers` | Es la capa HTTP: lee `req.params` y `req.body`, valida la entrada, llama al servicio y construye la respuesta con su código de estado. Es la única capa que usa `Request` y `Response`. |
| `src/services` | Reglas de negocio. Decide qué significa un resultado del repositorio (por ejemplo, `null` → 404) y comprueba que no haya títulos duplicados (409). |
| `src/repositories` | Acceso a los datos. Aquí está el array de incidencias con las funciones para buscar y añadir. No sabe nada de HTTP. |
| `src/interfaces` | Tipos del dominio: `IIncident`, `Priority` y `CreateIncidentInput`, que se comparten entre capas. |

También se usan `src/validators` (validación del id y del body), `src/utils` (clase `HttpError`) y `src/middlewares` (middleware de errores).

## Endpoints

| Método | URL | Respuesta correcta |
|---|---|---|
| GET | `/health` | 200 `{"status":"ok"}` |
| GET | `/api/v1/incidents` | 200 `{"data":[...]}` |
| GET | `/api/v1/incidents/:id` | 200 `{"data":{...}}` |
| POST | `/api/v1/incidents` | 201 `{"data":{...}}` |

Los errores siempre tienen el formato `{"error": "mensaje"}`.

## Resultados de las pruebas

Las pruebas se hicieron seguidas, sin reiniciar el servidor.

| Prueba | Petición | HTTP | Respuesta |
|---|---|---|---|
| Arranque | `GET /health` | 200 | `{"status":"ok"}` |
| Listado | `GET /api/v1/incidents` | 200 | `{"data":[{"id":1,"title":"Proyector sin señal","priority":"high","resolved":false},{"id":2,"title":"Ratón sustituido","priority":"low","resolved":true}]}` |
| Consulta | `GET /api/v1/incidents/1` | 200 | `{"data":{"id":1,"title":"Proyector sin señal","priority":"high","resolved":false}}` |
| ID ausente | `GET /api/v1/incidents/9999` | 404 | `{"error":"No existe ninguna incidencia con id 9999"}` |
| ID incorrecto | `GET /api/v1/incidents/abc` | 400 | `{"error":"El id debe ser un entero positivo"}` |
| Alta | `POST` `{"title":"Teclado del puesto 7","priority":"high"}` | 201 | `{"data":{"id":3,"title":"Teclado del puesto 7","priority":"high","resolved":false}}` |
| Duplicado | `POST` `{"title":"  TECLADO DEL PUESTO 7  ","priority":"high"}` | 409 | `{"error":"Ya existe una incidencia con ese título"}` |
| Título vacío | `POST` `{"title":"   ","priority":"low"}` | 400 | `{"error":"El título es obligatorio y no puede estar vacío"}` |
| Prioridad inválida | `POST` `{"title":"Silla rota","priority":"urgent"}` | 400 | `{"error":"La prioridad debe ser low o high"}` |

Comprobaciones adicionales:

- El `id` de la nueva incidencia es numérico y nuevo (3).
- El título se guarda sin los espacios de los extremos.
- `resolved` empieza en `false`, aunque el body intente enviar `resolved: true` o un `id`.
- Después de las altas rechazadas, el listado sigue teniendo 3 incidencias.
- `pnpm build` y `pnpm start:local` funcionan igual que `pnpm dev`.

## Recorrido de una petición POST

1. `express.json()` convierte el body en un objeto. Si el JSON está mal formado, el middleware de errores responde 400.
2. El router (`incident.routes.ts`) envía `POST /api/v1/incidents` a `createIncident` del controlador.
3. El controlador valida el body con `parseCreateIncident`, que comprueba que sea un objeto, que `title` sea un texto no vacío tras `trim()` y que `priority` sea `low` o `high`. Devuelve solo `{ title, priority }`, así que los campos extra se ignoran.
4. El servicio busca con `findByTitle` si ya existe una incidencia con ese título, sin distinguir mayúsculas. Si existe, lanza `HttpError(409)` y no se modifica el array.
5. El repositorio crea la incidencia con el siguiente `id` del contador y `resolved: false`, y la añade al array.
6. El controlador responde 201 con `{"data": incidencia}`. Si algo falla, pasa el error con `next(error)` y el middleware responde con `{"error": ...}` y el estado de la clase `HttpError`.

## Cambio a MongoDB

Solo habría que cambiar la capa de **repositorio**: el array y el contador se sustituirían por un modelo de Mongoose (`find`, `findById`, `findOne`, `create`). Como esas operaciones son asíncronas, el servicio y el controlador tendrían que pasar a `async/await`, pero su lógica seguiría siendo la misma. Las rutas no cambiarían. El tipo de `id` también cambiaría, porque Mongo usa `ObjectId` en lugar de un número.
