# API REST - Gestión de Tareas (APA)

Proyecto desarrollado para la materia **Desarrollo de Software Backend** - Fundación Universitaria Compensar.

**Autores:** Camilo Andrés González Guzmán, Sebastian Rojas Molina, Juan Esteban Serna Gutiérrez  
**Docente:** John Fredy Cespedes Beltran

---

## Requisitos

- Node.js v18 o superior
- npm

---

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor (producción)
npm start

# 3. Iniciar con recarga automática (desarrollo)
npm run dev
```

El servidor corre en `http://localhost:3000`

---

## Estructura del proyecto

```
api-tareas/
├── index.js                        ← Punto de entrada
├── package.json
├── README.md
└── src/
    ├── app.js                      ← Configuración de Express
    ├── routes/
    │   └── tareas.routes.js        ← Definición de endpoints
    ├── controllers/
    │   └── tareas.controller.js    ← Lógica de negocio
    ├── models/
    │   └── tarea.model.js          ← Modelo de datos (en memoria)
    └── validations/
        └── tarea.validation.js     ← Validaciones de entrada
```

---

## Endpoints

| Método | Endpoint       | Descripción               |
|--------|----------------|---------------------------|
| POST   | /tareas        | Crear tarea (RF1)         |
| GET    | /tareas        | Listar tareas (RF2)       |
| GET    | /tareas/:id    | Obtener tarea (RF3)       |
| PUT    | /tareas/:id    | Actualizar tarea (RF4)    |
| DELETE | /tareas/:id    | Eliminar tarea (RF5)      |

---

## Permisos del token y registro

POST http://localhost:3000/auth/registro
Ejemplo 
{ 
  "nombre": "Juan", "email": "juan@test.com", "password": "123456" 
}

## Login de usuario
POST http://localhost:3000/auth/login
{
  "email": "juan@test.com", "password": "123456
}

## Ingresar la contraseña del token
GET http://localhost:3000/tareas
en postman ir a: 
Authorization: Bearer "eyJhbGciOiJIUzI1NiIs..." (la contraseña de token)

## Ejemplos con Postman / curl

### POST /tareas - Crear tarea
```json
POST http://localhost:3000/tareas
Content-Type: application/json

{
  "titulo": "Estudiar para el parcial",
  "descripcion": "Repasar los temas de Express y REST",
  "fecha": "2026-04-20",
  "estado": "pendiente"
}
```

### GET /tareas - Listar todas
```
GET http://localhost:3000/tareas
```

### GET /tareas?estado=pendiente - Filtrar por estado
```
GET http://localhost:3000/tareas?estado=pendiente
```

### GET /tareas?fecha=2026-04-20 - Filtrar por fecha
```
GET http://localhost:3000/tareas?fecha=2026-04-20
```

### GET /tareas/1 - Obtener por ID
```
GET http://localhost:3000/tareas/1
```

### PUT /tareas/1 - Actualizar
```json
PUT http://localhost:3000/tareas/1
Content-Type: application/json

{
  "estado": "completado"
}
```

### DELETE /tareas/1 - Eliminar
```
DELETE http://localhost:3000/tareas/1
```

---

## Modelo de datos

| Campo       | Tipo    | Descripción                          |
|-------------|---------|--------------------------------------|
| id          | Integer | Identificador único (auto-generado)  |
| titulo      | String  | Nombre de la tarea (requerido)       |
| descripcion | String  | Detalles de la tarea                 |
| fecha       | Date    | Fecha asignada (YYYY-MM-DD)          |
| estado      | String  | `pendiente` o `completado`           |

---

## Códigos HTTP utilizados

| Código | Significado                        |
|--------|------------------------------------|
| 200    | OK - Operación exitosa             |
| 201    | Created - Tarea creada             |
| 400    | Bad Request - Datos inválidos      |
| 404    | Not Found - Tarea no encontrada    |
| 500    | Internal Server Error              |
