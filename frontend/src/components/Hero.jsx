import { BENEFICIOS } from '../datos.js'

export default function Hero() {
  return (
    <>
      <div className="hero__cuerpo">
        <div className="hero__texto">
          <span className="sello">Servicio técnico especializado</span>
          <h1>
            <span className="hero__linea1">Tu tecnología merece</span>
            <span className="hero__linea2">una segunda vida.</span>
          </h1>
          <p className="hero__intro">
            Reparamos, renovamos y protegemos tus equipos <br />con soluciones confiables y profesionales.
          </p>
          <p className="hero__ubicacion">Atención virtual y presencial en Pasto, Colombia.</p>
          <div className="hero__botones">
            <a href="#servicios" className="boton boton--principal">Solicitar un servicio&nbsp; →</a>
            <a href="#contacto" className="boton boton--borde">Agendar diagnóstico</a>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__marco">
            <img
              src="img/dispositivos.png"
              alt="Laptop, celular, control y audífonos sobre una mesa con luz de neón"
              className="hero__imagen"
              width="650"
              height="370"
            />
          </div>
          <span className="hero__chip hero__chip--arriba">Diagnóstico rápido</span>
          <span className="hero__chip hero__chip--abajo">Atención virtual y presencial</span>
        </div>
      </div>

      <ul className="beneficios">
        {BENEFICIOS.map((b) => (
          <li key={b.titulo}>
            <strong>{b.titulo}</strong>
            <span>{b.detalle}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
