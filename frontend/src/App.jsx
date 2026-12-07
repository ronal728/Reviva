import { useEffect, useState } from 'react'
import Cabecera from './components/Cabecera.jsx'
import Hero from './components/Hero.jsx'
import Beneficios from './components/Beneficios.jsx'
import Servicios from './components/Servicios.jsx'
import BandaSeguridad from './components/BandaSeguridad.jsx'
import Pasos from './components/Pasos.jsx'
import LlamadoFinal from './components/LlamadoFinal.jsx'
import Pie from './components/Pie.jsx'
import { obtenerServicios } from './api.js'
import { SERVICIOS } from './datos.js'
import { useAparecer } from './useAparecer.js'

export default function App() {
  const [servicios, setServicios] = useState(SERVICIOS)
  useAparecer()

  // Pide los servicios a la API de Python. Si no responde, se quedan los de respaldo.
  useEffect(() => {
    obtenerServicios()
      .then(setServicios)
      .catch(() => console.info('API apagada: se muestran los servicios de respaldo.'))
  }, [])

  return (
    <>
      <Cabecera />
      <main>
        <Hero />
        <Beneficios />
        <Servicios servicios={servicios} />
        <BandaSeguridad />
        <Pasos />
        <LlamadoFinal />
      </main>
      <Pie />
    </>
  )
}
