import TituloSeccion from './TituloSeccion.tsx'

const opiniones = [
  {
    texto: 'Antes teníamos un Excel que nadie actualizaba. Ahora apuntamos la compra en la cola del súper.',
    nombre: 'Lucía',
    detalle: 'Piso de 4 en Madrid',
  },
  {
    texto: 'Lo mejor es que no tengo que pedirle el dinero a nadie: la app ya dice quién debe qué.',
    nombre: 'Dani',
    detalle: 'Piso de estudiantes',
  },
  {
    texto: 'Lo usamos para el viaje de fin de curso y la hucha común nos salvó el último día.',
    nombre: 'Marta',
    detalle: 'Grupo de 9 amigos',
  },
]

export default function Opiniones() {
  return (
    <section aria-labelledby="titulo-opiniones" id="opiniones" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 lg:py-24">
      <TituloSeccion id="titulo-opiniones" antetitulo="Opiniones" titulo="Pisos que ya no discuten" />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {opiniones.map((opinion) => (
          <figure
            key={opinion.nombre}
            className="flex flex-col justify-between gap-6 rounded-3xl bg-white p-6 shadow-sm dark:bg-musgo"
          >
            <blockquote className="text-lg">«{opinion.texto}»</blockquote>
            <figcaption className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-full bg-miel font-bold text-bosque"
              >
                {opinion.nombre[0]}
              </span>
              <span>
                <span className="block font-bold">{opinion.nombre}</span>
                <span className="block text-sm text-salvia dark:text-niebla">{opinion.detalle}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
