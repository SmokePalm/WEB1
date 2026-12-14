import TituloSeccion from './TituloSeccion.tsx'

const funciones = [
  {
    icono: '🧾',
    titulo: 'Apunta un gasto en segundos',
    texto: 'Quién paga, cuánto y entre quiénes. A partes iguales, por porcentajes o con importes exactos.',
  },
  {
    icono: '⚖️',
    titulo: 'Saldos siempre al día',
    texto: 'CashMates simplifica las deudas del grupo para que hagáis el mínimo de pagos posible.',
  },
  {
    icono: '📲',
    titulo: 'Pagáis como siempre',
    texto: 'Liquidad por Bizum o en efectivo y marcadlo como pagado. No pedimos los datos de tu banco.',
  },
  {
    icono: '🔒',
    titulo: 'Tus gastos son tuyos',
    texto: 'Tus gastos personales se quedan en tu lista privada; el grupo solo ve lo compartido.',
  },
  {
    icono: '🐷',
    titulo: 'Huchas comunes',
    texto: 'Ahorrad juntos para el viaje de fin de curso o para la tele nueva del salón.',
  },
  {
    icono: '🔔',
    titulo: 'Recordatorios sin dramas',
    texto: 'CashMates avisa de lo pendiente, así nadie tiene que hacer de cobrador.',
  },
]

export default function Funciones() {
  return (
    <section aria-labelledby="titulo-funciones" id="funciones" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 lg:py-24">
      <TituloSeccion id="titulo-funciones" antetitulo="Funciones" titulo="Todo lo que el piso necesita">
        Pensada para la vida real: la compra, las facturas y esa cena que pagó uno y nadie
        recuerda.
      </TituloSeccion>

      {/* 1 columna en móvil, 2 desde sm y 3 desde lg */}
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {funciones.map((funcion) => (
          <li
            key={funcion.titulo}
            className="group rounded-3xl border border-arena bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg dark:border-musgo dark:bg-musgo"
          >
            <span
              aria-hidden="true"
              className="grid size-12 place-items-center rounded-2xl bg-menta/30 text-2xl transition group-hover:scale-110 group-hover:bg-miel/40"
            >
              {funcion.icono}
            </span>
            <h3 className="mt-4 text-xl font-bold text-bosque dark:text-crema">{funcion.titulo}</h3>
            <p className="mt-2 text-salvia dark:text-niebla">{funcion.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
