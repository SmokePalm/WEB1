import Boton from './Boton.tsx'
import MockupPiso from './MockupPiso.tsx'

const ventajas = ['Gratis', 'Sin conectar tu banco', 'Pagáis por Bizum']

export default function Hero() {
  return (
    <section id="inicio" className="mx-auto grid overflow-hidden max-w-6xl items-center gap-16 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
      {/* motion-safe: solo se anima si el usuario no pidió reducir el movimiento */}
      <div className="text-center motion-safe:animate-aparecer lg:text-left">
        <p className="inline-block rounded-full bg-menta/30 px-4 py-1 text-sm font-bold text-bosque dark:text-menta">
          Para pisos compartidos y grupos de amigos
        </p>
        <h1 className="mt-6 text-4xl leading-tight font-bold text-bosque sm:text-5xl lg:text-6xl dark:text-crema">
          Cuentas claras, <span className="text-hoja dark:text-menta">relaciones largas.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-salvia lg:mx-0 dark:text-niebla">
          Apunta cada gasto en segundos y CashMates calcula quién debe a quién. Se acabó preguntar
          en el grupo del piso «¿y esto cuánto era?».
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
          <Boton href="#empezar">Crear mi grupo</Boton>
          <Boton href="#como-funciona" variante="secundario">
            Ver cómo funciona
          </Boton>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium lg:justify-start">
          {ventajas.map((ventaja) => (
            <li key={ventaja}>
              <span aria-hidden="true" className="text-hoja dark:text-menta">✓ </span>
              {ventaja}
            </li>
          ))}
        </ul>
      </div>

      <div className="motion-safe:animate-aparecer-tarde">
        <MockupPiso />
      </div>
    </section>
  )
}
