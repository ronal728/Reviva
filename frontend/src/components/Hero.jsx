import { useRef, useState } from 'react'

// Puntos que se pueden tocar sobre la imagen (posición en % de la imagen).
const PUNTOS = [
  { id: 'computadores', x: 22, y: 48, titulo: 'Computadores', texto: 'Mantenimiento y reparación' },
  { id: 'celulares', x: 54, y: 52, titulo: 'Celulares', texto: 'Cambio de baterías y diagnóstico' },
  { id: 'consolas', x: 66, y: 70, titulo: 'Consolas', texto: 'Controles, PS5 y metal líquido' },
  { id: 'soporte-ti', x: 85, y: 47, titulo: 'Soporte TI', texto: 'Remoto y presencial' },
]

export default function Hero() {
  const vitrina = useRef(null)
  const [activo, setActivo] = useState(null)

  // Inclina la imagen en 3D según dónde esté el ratón y mueve el reflejo de luz.
  const mover = (e) => {
    const el = vitrina.current
    const caja = el.getBoundingClientRect()
    const px = (e.clientX - caja.left) / caja.width
    const py = (e.clientY - caja.top) / caja.height
    el.style.setProperty('--giro-x', `${(0.5 - py) * 10}deg`)
    el.style.setProperty('--giro-y', `${(px - 0.5) * 14}deg`)
    el.style.setProperty('--luz-x', `${px * 100}%`)
    el.style.setProperty('--luz-y', `${py * 100}%`)
    el.style.setProperty('--fondo-x', `${(0.5 - px) * 18}px`)
    el.style.setProperty('--fondo-y', `${(0.5 - py) * 12}px`)
  }
  const salir = () => {
    const el = vitrina.current
    ;['--giro-x', '--giro-y', '--fondo-x', '--fondo-y'].forEach((v) => el.style.removeProperty(v))
    el.classList.remove('vitrina--activa')
  }

  return (
    <section className="hero" id="inicio">
      <div className="hero__fondo" aria-hidden="true" />
      <div className="hero__texto aparecer">
        <span className="sello">
          <span className="sello__punto" /> Servicio técnico especializado
        </span>
        <h1 className="titulo-grande">
          <span className="degradado">Tu tecnología merece</span>
          <span className="degradado degradado--lima">una segunda vida.</span>
        </h1>
        <p className="hero__intro">
          Reparamos, renovamos y protegemos tus equipos con soluciones confiables y profesionales.
          Atención virtual y presencial en Pasto, Colombia.
        </p>
        <div className="hero__botones">
          <a href="#servicios" className="boton boton--lima">Solicitar un servicio →</a>
          <a href="#contacto" className="boton boton--brillo">Agendar diagnóstico</a>
        </div>
      </div>

      <div className="hero__vitrina aparecer">
        <div
          className="vitrina"
          ref={vitrina}
          onMouseMove={mover}
          onMouseEnter={() => vitrina.current.classList.add('vitrina--activa')}
          onMouseLeave={salir}
        >
          <div className="vitrina__marco">
            <img
              src="img/dispositivos.png"
              alt="Laptop, celular, control y audífonos sobre una mesa con luz de neón"
              width="650"
              height="370"
            />
            <span className="vitrina__reflejo" aria-hidden="true" />
            {PUNTOS.map((p) => (
              <div
                key={p.id}
                className={`punto ${activo === p.id ? 'punto--abierto' : ''} ${p.x >= 50 ? 'punto--izq' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                onMouseEnter={() => setActivo(p.id)}
                onMouseLeave={() => setActivo(null)}
              >
                <button
                  className="punto__boton"
                  aria-label={`Ver ${p.titulo}`}
                  aria-expanded={activo === p.id}
                  onClick={() => setActivo(activo === p.id ? null : p.id)}
                >
                  <span>+</span>
                </button>
                <a href="#servicios" className="punto__globo">
                  <strong>{p.titulo}</strong>
                  <span>{p.texto}</span>
                  <em>Ver servicio →</em>
                </a>
              </div>
            ))}
          </div>
          <span className="vitrina__chip vitrina__chip--1">
            <span className="sello__punto" /> Diagnóstico rápido
          </span>
          <span className="vitrina__chip vitrina__chip--2">
            <span className="sello__punto" /> Garantía en el servicio
          </span>
        </div>
        <p className="vitrina__pista">Toca los puntos para ver qué reparamos</p>
      </div>
    </section>
  )
}
