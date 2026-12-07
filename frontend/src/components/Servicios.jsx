function TarjetaServicio({ servicio }) {
  return (
    <a href="#contacto" className="tarjeta">
      <img src={servicio.imagen} alt="" width="108" height="88" />
      <h3>{servicio.nombre}</h3>
      <p>{servicio.descripcion}</p>
      <span className="tarjeta__flecha" aria-hidden="true">→</span>
    </a>
  )
}

export default function Servicios({ servicios }) {
  return (
    <section className="servicios contenedor" id="servicios">
      <h2>¿Qué necesitas solucionar?</h2>
      <div className="servicios__lista">
        {servicios.map((s) => (
          <TarjetaServicio key={s.id} servicio={s} />
        ))}
      </div>
    </section>
  )
}
