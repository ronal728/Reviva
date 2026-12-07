import { MENU } from '../datos.js'

export default function Pie() {
  return (
    <footer className="pie">
      <div className="pie__interior">
        <a href="#inicio" className="marca" aria-label="Reviva Soluciones Tec, inicio">
          <img src="img/logo-r.png" alt="" className="marca__r" width="46" height="44" />
          <span className="marca__texto">
            <span className="marca__nombre">eviva</span>
            <span className="marca__descriptor">SOLUCIONES TEC</span>
          </span>
        </a>
        <ul className="pie__enlaces">
          {MENU.map((m) => (
            <li key={m.enlace}>
              <a href={m.enlace}>{m.texto}</a>
            </li>
          ))}
          <li>
            <a href="#">Privacidad</a>
          </li>
        </ul>
      </div>
      <p className="pie__legal">Reviva Soluciones Tec · Pasto, Nariño</p>
    </footer>
  )
}
