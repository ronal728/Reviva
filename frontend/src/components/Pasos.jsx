const PASOS = [
  { titulo: 'Cuéntanos qué pasa', texto: 'Escríbenos o agenda un diagnóstico, de forma virtual o presencial.' },
  { titulo: 'Revisamos tu equipo', texto: 'Hacemos el diagnóstico y te explicamos qué tiene y cómo lo solucionamos.' },
  { titulo: 'Lo dejamos listo', texto: 'Reparamos, renovamos o configuramos tu equipo, con garantía en el servicio.' },
]

export default function Pasos() {
  return (
    <section className="seccion" id="proyectos">
      <div className="seccion__cabeza aparecer">
        <h2 className="titulo-medio degradado">Así de fácil funciona</h2>
      </div>
      <ol className="pasos">
        {PASOS.map((p, i) => (
          <li key={p.titulo} className="paso aparecer">
            <span className="paso__numero">{i + 1}</span>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
