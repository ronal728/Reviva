export default function Hero() {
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
        <div className="vitrina">
          <img
            src="img/dispositivos.png"
            alt="Laptop, celular, control y audífonos sobre una mesa con luz de neón"
            width="650"
            height="370"
          />
          <span className="vitrina__chip vitrina__chip--1">
            <span className="sello__punto" /> Diagnóstico rápido
          </span>
          <span className="vitrina__chip vitrina__chip--2">
            <span className="sello__punto" /> Garantía en el servicio
          </span>
        </div>
      </div>
    </section>
  )
}
