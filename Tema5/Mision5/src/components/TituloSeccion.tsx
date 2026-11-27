type Props = {
  id: string
  antetitulo: string
  titulo: string
  children?: string
}

// Cabecera común de cada sección: antetítulo, h2 y una frase opcional.
export default function TituloSeccion({ id, antetitulo, titulo, children }: Props) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold tracking-widest text-hoja uppercase dark:text-menta">
        {antetitulo}
      </p>
      <h2 id={id} className="mt-2 text-3xl font-bold text-bosque sm:text-4xl dark:text-crema">
        {titulo}
      </h2>
      {children && <p className="mt-4 text-lg text-salvia dark:text-niebla">{children}</p>}
    </div>
  )
}
