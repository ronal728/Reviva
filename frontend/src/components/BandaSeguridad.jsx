import { moverLuz } from '../useAparecer.js'

export default function BandaSeguridad() {
  return (
    <section className="seccion" id="nosotros">
      <div className="seguridad aparecer" onMouseMove={moverLuz}>
        <div className="seguridad__texto">
          <h2 className="titulo-medio degradado">También te ayudamos a proteger tu información.</h2>
          <p>Copias de seguridad y buenas prácticas de seguridad digital.</p>
          <a href="#contacto" className="boton boton--brillo">Conoce más →</a>
        </div>
        <div className="seguridad__imagen">
          <img src="img/ciberseguridad.png" alt="Escudo con candado sobre un circuito digital" width="265" height="104" />
        </div>
      </div>
    </section>
  )
}
