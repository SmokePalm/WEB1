import Boton from './Boton.tsx'

export default function Llamada() {
  return (
    <section aria-labelledby="titulo-empezar" id="empezar" className="scroll-mt-16 px-4 pb-16 sm:px-6 lg:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-3xl bg-menta px-6 py-12 text-center text-bosque md:flex-row md:justify-between md:px-12 md:text-left">
        <div>
          <h2 id="titulo-empezar" className="text-3xl font-bold">
            ¿Empezamos?
          </h2>
          <p className="mt-2 text-lg">Crea el grupo de tu piso en un minuto. Split bills, not friendships.</p>
        </div>
        <div className="shrink-0">
          <Boton href="#inicio" variante="oscuro">
            Crear mi grupo gratis
          </Boton>
        </div>
      </div>
    </section>
  )
}
