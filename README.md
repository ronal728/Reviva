# Reviva

Página web de **Reviva Soluciones Tec** (Pasto, Nariño), servicio técnico de celulares, computadores, impresoras, consolas, software y soporte TI. El diseño viene de Figma: *Reviva — Plataforma comercial V2*.

## Partes del proyecto

| Carpeta | Qué es | Tecnología |
|---|---|---|
| `frontend/` | La página web que ve el cliente | React + Vite |
| `backend/` | La API que guarda las solicitudes de servicio | Python + FastAPI |
| `postman/` | Peticiones listas para probar la API | Postman |

## Qué necesitas instalar (una sola vez)

- [Python](https://www.python.org/downloads/) (al instalar en Windows, marca **Add Python to PATH**)
- [Node.js](https://nodejs.org/) (versión LTS)
- [Postman](https://www.postman.com/downloads/)

## 1. Encender la API de Python

Abre una terminal en la carpeta `backend` y escribe:

```bash
python -m venv .venv
.venv\Scripts\activate        # en Windows
# source .venv/bin/activate   # en Mac o Linux
pip install -r requirements.txt
uvicorn main:app --reload
```

La API queda en http://127.0.0.1:8000. Su documentación automática está en http://127.0.0.1:8000/docs.

## 2. Encender la página de React

Abre **otra** terminal en la carpeta `frontend` y escribe:

```bash
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador. La página pide los servicios a la API; si la API está apagada, igual muestra los servicios del diseño.

## 3. Probar la API con Postman

1. Abre Postman y pulsa **Import**.
2. Elige el archivo `postman/Reviva.postman_collection.json`.
3. Con la API encendida, abre la colección **Reviva API** y envía las peticiones en orden.

## Peticiones de la API

| Método | Ruta | Para qué |
|---|---|---|
| GET | `/api/estado` | Ver si la API está encendida |
| GET | `/api/servicios` | Lista de los 6 servicios |
| GET | `/api/servicios/{id}` | Un servicio (ej. `celulares`) |
| POST | `/api/solicitudes` | Crear una solicitud de servicio |
| GET | `/api/solicitudes` | Ver todas las solicitudes (`?estado=pendiente` para filtrar) |
| GET | `/api/solicitudes/{id}` | Ver una solicitud |
| PATCH | `/api/solicitudes/{id}` | Cambiar el estado (`pendiente`, `en_proceso`, `terminada`) |
| DELETE | `/api/solicitudes/{id}` | Borrar una solicitud |

Las solicitudes se guardan en `backend/reviva.db` (SQLite), que se crea solo.

## Ramas

- `prueba`: aquí van los cambios nuevos para revisarlos.
- `main`: la versión aprobada.
