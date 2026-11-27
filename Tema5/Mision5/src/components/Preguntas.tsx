import TituloSeccion from './TituloSeccion.tsx'

const preguntas = [
  {
    pregunta: '¿Cuánto cuesta?',
    respuesta: 'Crear grupos y apuntar gastos es gratis y sin límite de personas ni de gastos.',
  },
  {
    pregunta: '¿Tengo que conectar mi cuenta del banco?',
    respuesta: 'No. CashMates solo hace las cuentas; el dinero lo movéis vosotros por Bizum o como queráis.',
  },
  {
    pregunta: '¿Mis compañeros ven todos mis gastos?',
    respuesta: 'Solo ven los gastos que apuntas en el grupo. Tu lista personal es privada.',
  },
  {
    pregunta: '¿Sirve para un viaje y no solo para el piso?',
    respuesta: 'Sí, puedes tener varios grupos a la vez: el piso, el viaje, la cena de Navidad…',
  },
]

export default function Preguntas() {
  return (
    <section aria-labelledby="titulo-preguntas" id="preguntas" className="mx-auto max-w-3xl scroll-mt-16 px-4 py-16 sm:px-6 lg:py-24">
      <TituloSeccion id="titulo-preguntas" antetitulo="Preguntas" titulo="Lo que nos suelen preguntar" />

      <div className="mt-12 flex flex-col gap-4">
        {preguntas.map((item) => (
          <details key={item.pregunta} className="group rounded-2xl border border-arena bg-white px-6 dark:border-musgo dark:bg-musgo">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-bold">
              {item.pregunta}
              <span aria-hidden="true" className="text-2xl text-hoja transition group-open:rotate-45 dark:text-menta">
                +
              </span>
            </summary>
            <p className="pb-5 text-salvia dark:text-niebla">{item.respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
