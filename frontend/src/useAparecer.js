import { useEffect } from 'react'

// Hace aparecer suavemente cada elemento con la clase "aparecer" cuando entra en pantalla.
export function useAparecer() {
  useEffect(() => {
    const elementos = document.querySelectorAll('.aparecer')
    if (!('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.classList.add('visible'))
      return
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observador.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    elementos.forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  })
}

// Luz que sigue al ratón dentro de una tarjeta.
export function moverLuz(evento) {
  const caja = evento.currentTarget.getBoundingClientRect()
  evento.currentTarget.style.setProperty('--x', `${evento.clientX - caja.left}px`)
  evento.currentTarget.style.setProperty('--y', `${evento.clientY - caja.top}px`)
}
