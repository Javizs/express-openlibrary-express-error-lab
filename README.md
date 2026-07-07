# Express OpenLibrary Error Lab

API basica con Express para practicar consumo de una API externa, organizacion por capas y manejo centralizado de errores.

El proyecto consulta datos de Open Library y expone rutas propias bajo `/api/books`.

## Tecnologias

- Node.js
- Express 5
- JavaScript con ES Modules
- API publica de Open Library

## Instalacion

```bash
npm install
```

## Ejecucion

El archivo principal es `app.js`.

```bash
node app.js
```

El servidor queda disponible en:

```txt
http://localhost:3000
```

## Endpoints

### GET `/`

Comprueba que la API esta funcionando.

Respuesta esperada:

```json
{
  "ok": true,
  "message": "Api funcional"
}
```

### GET `/api/books`

Llama al servicio `getexternalbook()` para consultar Open Library.

Respuesta general:

```json
{
  "ok": true,
  "data": {}
}
```

### GET `/api/books/works/:workId`

Busca un libro por `workId`.

Ejemplo:

```txt
http://localhost:3000/api/books/works/OL45883W
```

Si no se recibe `workId`, el controlador lanza un `AppError` con estado `400`.

### GET `/api/books/author?name=nombre`

Busca autores usando el parametro de query `name`.

Ejemplo:

```txt
http://localhost:3000/api/books/author?name=tolkien
```

Si no se envia `name`, la API responde con un error `400`.

## Estructura del proyecto

```txt
.
├── app.js
├── controllers
│   └── books.controllers.js
├── middlewares
│   ├── errorHandler.js
│   └── notFoundHandler.js
├── routes
│   └── books.routes.js
├── services
│   └── books.services.js
├── utils
│   └── AppError.js
├── package.json
└── package-lock.json
```

## Flujo de la aplicacion

1. `app.js` crea la aplicacion Express y registra las rutas.
2. `routes/books.routes.js` define los endpoints de libros.
3. `controllers/books.controllers.js` valida parametros y prepara respuestas HTTP.
4. `services/books.services.js` contiene la logica para consumir Open Library.
5. `middlewares/notFoundHandler.js` captura rutas inexistentes.
6. `middlewares/errorHandler.js` devuelve los errores en formato JSON.

## Manejo de errores

El proyecto usa dos tipos de errores:

- `AppError`: errores controlados con mensaje y codigo HTTP.
- Errores genericos: se gestionan en `errorHandler` y responden con estado `500` si no tienen `status`.

Formato de error:

```json
{
  "ok": false,
  "status": 404,
  "error": "Error ruta no encontrada en /ruta"
}
```

## Errores conocidos

El servicio de libros todavia tiene partes incompletas:

- `getexternalbookid()` usa `encondeURIComponent`, pero deberia ser `encodeURIComponent`.
- En `getexternalbookid(workId)` se recibe `workId`, pero se usa `WorkId` con mayuscula.
- `getexternalautor()` se importa en el controlador, pero no esta definido en `services/books.services.js`.
- `getexternalbookid()` no devuelve datos todavia.

Estos puntos deben corregirse para que todos los endpoints funcionen correctamente.
