import { useEffect, useState } from 'react'
import Cabecera from './components/Cabecera.jsx'
import Hero from './components/Hero.jsx'
import Servicios from './components/Servicios.jsx'
import BandaSeguridad from './components/BandaSeguridad.jsx'
import Pie from './components/Pie.jsx'
import { obtenerServicios } from './api.js'
import { SERVICIOS } from './datos.js'

export default function App() {
  const [servicios, setServicios] = useState(SERVICIOS)

  // Pide los servicios a la API de Python. Si no responde, se quedan los de respaldo.
  useEffect(() => {
    obtenerServicios()
      .then(setServicios)
      .catch(() => console.info('API apagada: se muestran los servicios de respaldo.'))
  }, [])

  return (
    <>
      <header className="hero" id="inicio">
        <div className="contenedor">
          <Cabecera />
          <Hero />
        </div>
      </header>
      <main>
        <Servicios servicios={servicios} />
        <BandaSeguridad />
      </main>
      <Pie />
    </>
  )
}
