import { useState } from 'react'

// Cambia entre claro y oscuro poniendo o quitando la clase .dark en <html>.
export default function BotonTema() {
  const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'))

  function cambiarTema() {
    const nuevo = !oscuro
    document.documentElement.classList.toggle('dark', nuevo)
    localStorage.setItem('tema', nuevo ? 'oscuro' : 'claro')
    setOscuro(nuevo)
  }

  return (
    <button
      type="button"
      onClick={cambiarTema}
      aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className="grid size-11 place-items-center rounded-full text-xl hover:bg-arena focus-visible:ring-4 focus-visible:ring-miel focus-visible:outline-hidden dark:hover:bg-musgo"
    >
      <span aria-hidden="true">{oscuro ? '☀️' : '🌙'}</span>
    </button>
  )
}
