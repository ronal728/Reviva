"""API de Reviva Soluciones Tec, hecha con Python y FastAPI.

Para encenderla:  uvicorn main:app --reload
Documentación automática: http://127.0.0.1:8000/docs
"""

import sqlite3
from contextlib import closing
from datetime import datetime
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

BASE_DATOS = Path(__file__).parent / "reviva.db"

app = FastAPI(title="API de Reviva", version="1.0.0")

# Permite que la página de React (puerto 5173) hable con esta API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Datos de los servicios (los mismos del diseño de Figma) ----------

SERVICIOS = [
    {"id": "celulares", "nombre": "Celulares", "descripcion": "Cambio de baterías y diagnóstico", "imagen": "/img/celulares.png"},
    {"id": "computadores", "nombre": "Computadores", "descripcion": "Mantenimiento y reparación", "imagen": "/img/computadores.png"},
    {"id": "impresoras", "nombre": "Impresoras", "descripcion": "Limpieza y configuración", "imagen": "/img/impresoras.png"},
    {"id": "consolas", "nombre": "Consolas", "descripcion": "PS5 y metal líquido", "imagen": "/img/consolas.png"},
    {"id": "software", "nombre": "Software", "descripcion": "Instalación y licencias", "imagen": "/img/software.png"},
    {"id": "soporte-ti", "nombre": "Soporte TI", "descripcion": "Remoto y presencial", "imagen": "/img/soporte-ti.png"},
]
IDS_SERVICIOS = {s["id"] for s in SERVICIOS}

ESTADOS = Literal["pendiente", "en_proceso", "terminada"]

# ---------- Base de datos (un archivo SQLite, no hay que instalar nada) ----------


def conectar():
    conexion = sqlite3.connect(BASE_DATOS)
    conexion.row_factory = sqlite3.Row
    return conexion


def crear_tablas():
    with closing(conectar()) as conexion, conexion:
        conexion.execute(
            """
            CREATE TABLE IF NOT EXISTS solicitudes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nombre TEXT NOT NULL,
                telefono TEXT NOT NULL,
                correo TEXT,
                servicio TEXT NOT NULL,
                mensaje TEXT NOT NULL,
                modalidad TEXT NOT NULL,
                estado TEXT NOT NULL DEFAULT 'pendiente',
                creada TEXT NOT NULL
            )
            """
        )


crear_tablas()

# ---------- Modelos: qué datos recibe y devuelve la API ----------


class NuevaSolicitud(BaseModel):
    nombre: str = Field(min_length=2, examples=["Ana Pérez"])
    telefono: str = Field(min_length=7, examples=["3001234567"])
    correo: EmailStr | None = Field(default=None, examples=["ana@correo.com"])
    servicio: str = Field(examples=["celulares"])
    mensaje: str = Field(min_length=5, examples=["La batería de mi celular dura muy poco."])
    modalidad: Literal["virtual", "presencial"] = "presencial"


class CambioEstado(BaseModel):
    estado: ESTADOS


def fila_a_dict(fila):
    return dict(fila) if fila else None


# ---------- Rutas (peticiones) ----------


@app.get("/api/estado", tags=["General"])
def estado():
    """Sirve para comprobar que la API está encendida."""
    return {"mensaje": "La API de Reviva está funcionando", "hora": datetime.now().isoformat(timespec="seconds")}


@app.get("/api/servicios", tags=["Servicios"])
def listar_servicios():
    """Devuelve los 6 servicios que se muestran en la página."""
    return SERVICIOS


@app.get("/api/servicios/{servicio_id}", tags=["Servicios"])
def ver_servicio(servicio_id: str):
    for servicio in SERVICIOS:
        if servicio["id"] == servicio_id:
            return servicio
    raise HTTPException(status_code=404, detail="Ese servicio no existe")


@app.post("/api/solicitudes", status_code=201, tags=["Solicitudes"])
def crear_solicitud(datos: NuevaSolicitud):
    """Guarda una solicitud de servicio de un cliente."""
    if datos.servicio not in IDS_SERVICIOS:
        raise HTTPException(status_code=400, detail=f"Servicio no válido. Usa uno de: {', '.join(sorted(IDS_SERVICIOS))}")
    with closing(conectar()) as conexion, conexion:
        cursor = conexion.execute(
            "INSERT INTO solicitudes (nombre, telefono, correo, servicio, mensaje, modalidad, creada) VALUES (?, ?, ?, ?, ?, ?, ?)",
            (datos.nombre, datos.telefono, datos.correo, datos.servicio, datos.mensaje, datos.modalidad,
             datetime.now().isoformat(timespec="seconds")),
        )
        fila = conexion.execute("SELECT * FROM solicitudes WHERE id = ?", (cursor.lastrowid,)).fetchone()
    return fila_a_dict(fila)


@app.get("/api/solicitudes", tags=["Solicitudes"])
def listar_solicitudes(estado: ESTADOS | None = None):
    """Lista todas las solicitudes. Puedes filtrar por estado: ?estado=pendiente"""
    with closing(conectar()) as conexion:
        if estado:
            filas = conexion.execute("SELECT * FROM solicitudes WHERE estado = ? ORDER BY id DESC", (estado,)).fetchall()
        else:
            filas = conexion.execute("SELECT * FROM solicitudes ORDER BY id DESC").fetchall()
    return [dict(f) for f in filas]


@app.get("/api/solicitudes/{solicitud_id}", tags=["Solicitudes"])
def ver_solicitud(solicitud_id: int):
    with closing(conectar()) as conexion:
        fila = conexion.execute("SELECT * FROM solicitudes WHERE id = ?", (solicitud_id,)).fetchone()
    if not fila:
        raise HTTPException(status_code=404, detail="No existe una solicitud con ese número")
    return fila_a_dict(fila)


@app.patch("/api/solicitudes/{solicitud_id}", tags=["Solicitudes"])
def cambiar_estado(solicitud_id: int, cambio: CambioEstado):
    """Cambia el estado: pendiente, en_proceso o terminada."""
    with closing(conectar()) as conexion, conexion:
        cursor = conexion.execute("UPDATE solicitudes SET estado = ? WHERE id = ?", (cambio.estado, solicitud_id))
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="No existe una solicitud con ese número")
        fila = conexion.execute("SELECT * FROM solicitudes WHERE id = ?", (solicitud_id,)).fetchone()
    return fila_a_dict(fila)


@app.delete("/api/solicitudes/{solicitud_id}", status_code=204, tags=["Solicitudes"])
def borrar_solicitud(solicitud_id: int):
    with closing(conectar()) as conexion, conexion:
        cursor = conexion.execute("DELETE FROM solicitudes WHERE id = ?", (solicitud_id,))
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="No existe una solicitud con ese número")
