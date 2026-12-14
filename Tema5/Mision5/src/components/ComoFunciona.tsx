const pasos = [
  { titulo: 'Crea el grupo', texto: 'Ponle nombre al piso o al viaje e invita a los demás con un enlace.' },
  { titulo: 'Apunta los gastos', texto: 'Cada uno añade lo que paga desde el móvil, en el momento.' },
  { titulo: 'Liquidad cuentas', texto: 'Mirad quién debe a quién y saldad la deuda por Bizum.' },
]

export default function ComoFunciona() {
  return (
    <section aria-labelledby="titulo-como" id="como-funciona" className="scroll-mt-16 bg-bosque py-16 text-crema lg:py-24 dark:bg-musgo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-widest text-menta uppercase">Cómo funciona</p>
          <h2 id="titulo-como" className="mt-2 text-3xl font-bold sm:text-4xl">
            Tres pasos y a otra cosa
          </h2>
        </div>

        {/* En columna en móvil y en fila desde md */}
        <ol className="mt-12 flex flex-col gap-10 md:flex-row md:gap-6">
          {pasos.map((paso, i) => (
            <li key={paso.titulo} className="flex flex-1 gap-4 md:flex-col md:items-center md:text-center">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-menta text-xl font-bold text-bosque">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold">{paso.titulo}</h3>
                <p className="mt-2 text-crema/80">{paso.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
