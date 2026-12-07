// Funciones para hablar con la API de Python.

export async function obtenerServicios() {
  const respuesta = await fetch('/api/servicios')
  if (!respuesta.ok) throw new Error('No se pudieron cargar los servicios')
  return respuesta.json()
}
