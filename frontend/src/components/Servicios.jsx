import { moverLuz } from '../useAparecer.js'

function TarjetaServicio({ servicio, destacada }) {
  return (
    <a href="#contacto" className={`tarjeta aparecer ${destacada ? 'tarjeta--grande' : ''}`} onMouseMove={moverLuz}>
      <div className="tarjeta__foto">
        <img src={servicio.imagen} alt="" width="108" height="88" />
      </div>
      <div className="tarjeta__texto">
        <h3>{servicio.nombre}</h3>
        <p>{servicio.descripcion}</p>
      </div>
      <span className="tarjeta__flecha" aria-hidden="true">→</span>
    </a>
  )
}

export default function Servicios({ servicios }) {
  return (
    <section className="seccion" id="servicios">
      <div className="seccion__cabeza aparecer">
        <h2 className="titulo-medio degradado">¿Qué necesitas solucionar?</h2>
        <p>Elige tu equipo y te ayudamos a dejarlo como nuevo.</p>
      </div>
      <div className="bento">
        {servicios.map((s, i) => (
          <TarjetaServicio key={s.id} servicio={s} destacada={i === 0 || i === 5} />
        ))}
      </div>
    </section>
  )
}
