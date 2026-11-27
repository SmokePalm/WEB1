import type { ReactNode } from 'react'

const variantes = {
  principal:
    'bg-hoja text-white hover:bg-bosque dark:bg-menta dark:text-noche dark:hover:bg-crema',
  secundario:
    'border-2 border-hoja text-hoja hover:bg-hoja hover:text-white dark:border-menta dark:text-menta dark:hover:bg-menta dark:hover:text-noche',
  // Para fondos de color (la llamada final sobre menta), igual en los dos temas
  oscuro: 'bg-bosque text-crema hover:bg-noche',
}

type Props = {
  href: string
  variante?: keyof typeof variantes
  children: ReactNode
}

// Enlace con aspecto de botón: todos los botones de la landing salen de aquí.
export default function Boton({ href, variante = 'principal', children }: Props) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 font-bold transition active:scale-95 focus-visible:ring-4 focus-visible:ring-miel focus-visible:outline-hidden ${variantes[variante]}`}
    >
      {children}
    </a>
  )
}
