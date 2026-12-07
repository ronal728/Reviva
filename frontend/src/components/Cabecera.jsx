import { useEffect, useState } from 'react'
import { MENU } from '../datos.js'

export default function Cabecera() {
  const [activo, setActivo] = useState('#inicio')
  const [flotante, setFlotante] = useState(false)
  const [abierto, setAbierto] = useState(false)

  // Al bajar, la barra se convierte en una píldora flotante.
  useEffect(() => {
    const alBajar = () => setFlotante(window.scrollY > 40)
    alBajar()
    window.addEventListener('scroll', alBajar, { passive: true })
    return () => window.removeEventListener('scroll', alBajar)
  }, [])

  const elegir = (enlace) => {
    setActivo(enlace)
    setAbierto(false)
  }

  return (
    <header className={`barra ${flotante ? 'barra--flotante' : ''} ${abierto ? 'barra--abierta' : ''}`}>
      <nav className="barra__interior">
        <a href="#inicio" className="marca" aria-label="Reviva Soluciones Tec, inicio" onClick={() => elegir('#inicio')}>
          <img src="img/logo-r.png" alt="" className="marca__r" width="46" height="44" />
          <span className="marca__texto">
            <span className="marca__nombre">eviva</span>
            <span className="marca__descriptor">SOLUCIONES TEC</span>
          </span>
        </a>
        <ul className="menu">
          {MENU.map((item) => (
            <li key={item.enlace}>
              <a href={item.enlace} className={activo === item.enlace ? 'activo' : undefined} onClick={() => elegir(item.enlace)}>
                {item.texto}
              </a>
            </li>
          ))}
        </ul>
        <a href="#" className="boton boton--brillo barra__accion">Iniciar sesión</a>
        <button className="barra__hamburguesa" aria-label="Abrir menú" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
          <span />
          <span />
        </button>
      </nav>
    </header>
  )
}
