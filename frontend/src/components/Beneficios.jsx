import { BENEFICIOS } from '../datos.js'

export default function Beneficios() {
  return (
    <section className="beneficios">
      <p className="beneficios__titulo aparecer">Lo que nos hace diferentes</p>
      <ul className="beneficios__lista aparecer">
        {BENEFICIOS.map((b) => (
          <li key={b.titulo}>
            <strong>{b.titulo}</strong>
            <span>{b.detalle}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
