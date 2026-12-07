import { useState } from 'react'
import { MENU } from '../datos.js'

export default function Cabecera() {
  const [activo, setActivo] = useState('#inicio')

  return (
    <nav className="cabecera">
      <a href="#inicio" className="marca" aria-label="Reviva Soluciones Tec, inicio">
        <img src="/img/logo-r.png" alt="" className="marca__r" width="46" height="44" />
        <span className="marca__texto">
          <span className="marca__nombre">eviva</span>
          <span className="marca__descriptor">SOLUCIONES TEC</span>
        </span>
      </a>
      <ul className="menu">
        {MENU.map((item) => (
          <li key={item.enlace}>
            <a
              href={item.enlace}
              className={activo === item.enlace ? 'activo' : undefined}
              onClick={() => setActivo(item.enlace)}
            >
              {item.texto}
            </a>
          </li>
        ))}
      </ul>
      <a href="#" className="boton boton--borde">Iniciar sesión</a>
    </nav>
  )
}
