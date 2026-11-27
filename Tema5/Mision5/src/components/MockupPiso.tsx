const gastos = [
  { concepto: '🛒 Compra semanal', quien: 'Pagó Lucía', importe: '64,20 €' },
  { concepto: '💡 Luz de octubre', quien: 'Pagó Dani', importe: '48,00 €' },
  { concepto: '📺 Plataforma de series', quien: 'Pagaste tú', importe: '13,99 €' },
]

// Dibujo de la app hecho con divs: no es una captura, es parte del diseño.
export default function MockupPiso() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Manchas de color decorativas detrás de la tarjeta */}
      <div aria-hidden="true" className="absolute -top-8 -left-8 size-40 rounded-full bg-menta/50 blur-2xl" />
      <div aria-hidden="true" className="absolute -right-6 -bottom-6 size-32 rounded-full bg-miel/40 blur-2xl" />

      <div className="relative rotate-2 rounded-3xl bg-white p-6 shadow-xl transition hover:rotate-0 dark:bg-musgo">
        <div className="flex items-center justify-between">
          <p className="font-bold text-bosque dark:text-crema">🏠 Piso Embajadores</p>
          <span className="rounded-full bg-menta/30 px-3 py-1 text-xs font-bold text-bosque dark:bg-noche dark:text-menta">
            4 personas
          </span>
        </div>

        <ul className="mt-5 divide-y divide-arena dark:divide-noche">
          {gastos.map((gasto) => (
            <li key={gasto.concepto} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="font-medium">{gasto.concepto}</p>
                <p className="text-sm text-salvia dark:text-niebla">{gasto.quien}</p>
              </div>
              <p className="font-bold">{gasto.importe}</p>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid grid-cols-2 gap-3 text-center">
          <div className="rounded-2xl bg-crema p-3 dark:bg-noche">
            <p className="text-xs text-salvia dark:text-niebla">Te deben</p>
            <p className="text-xl font-bold text-hoja dark:text-menta">+12,00 €</p>
          </div>
          <div className="rounded-2xl bg-crema p-3 dark:bg-noche">
            <p className="text-xs text-salvia dark:text-niebla">Debes</p>
            <p className="text-xl font-bold">−4,55 €</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-sm">
            <span className="font-medium">🐷 Hucha: viaje a Lisboa</span>
            <span className="text-salvia dark:text-niebla">300 / 500 €</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-arena dark:bg-noche">
            <div className="h-2 w-3/5 rounded-full bg-hoja dark:bg-menta" />
          </div>
        </div>
      </div>
    </div>
  )
}
