import { useState } from 'react'
import Boton from './Boton.tsx'
import BotonTema from './BotonTema.tsx'

const enlaces = [
  { href: '#funciones', texto: 'Funciones' },
  { href: '#como-funciona', texto: 'Cómo funciona' },
  { href: '#opiniones', texto: 'Opiniones' },
  { href: '#preguntas', texto: 'Preguntas' },
]

export default function Cabecera() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-10 border-b border-arena bg-crema/85 backdrop-blur dark:border-musgo dark:bg-noche/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#inicio" className="text-2xl font-bold text-bosque dark:text-crema">
          Cash<span className="text-hoja dark:text-menta">Mates</span>
        </a>

        {/* En móvil los enlaces se esconden y van al menú desplegable */}
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-8 font-medium">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href} className="hover:text-hoja dark:hover:text-menta">
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Boton href="#empezar">Probar gratis</Boton>
          </div>
          <BotonTema />
          <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            className="grid size-11 place-items-center rounded-full text-2xl hover:bg-arena focus-visible:ring-4 focus-visible:ring-miel focus-visible:outline-hidden md:hidden dark:hover:bg-musgo"
          >
            <span aria-hidden="true">{menuAbierto ? '✕' : '☰'}</span>
            <span className="sr-only">Menú</span>
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav id="menu-movil" aria-label="Menú móvil" className="border-t border-arena md:hidden dark:border-musgo">
          <ul className="flex flex-col px-4 py-2">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  onClick={() => setMenuAbierto(false)}
                  className="block py-3 font-medium hover:text-hoja dark:hover:text-menta"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
