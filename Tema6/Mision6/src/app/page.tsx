import Link from "next/link";
import TarjetaLuchador from "@/components/TarjetaLuchador";
import { listarLuchadores } from "@/lib/torneo";

// Sin esto la portada se genera una vez en el build y los apoyos nunca cambiarían.
export const dynamic = "force-dynamic";

export default async function Inicio() {
  const luchadores = await listarLuchadores();
  const favoritos = [...luchadores].sort((a, b) => b.apoyos - a.apoyos).slice(0, 3);

  return (
    <>
      <section className="rounded-tarjeta border border-cuerda bg-gradient-to-br from-sangre-oscuro to-noche px-6 py-12 text-center shadow-tarjeta">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-oro">Sábado 19 · Pabellón U-tad</p>
        <h1 className="mt-2 font-titulo text-5xl sm:text-6xl">Noche de campeones</h1>
        <p className="mx-auto mt-3 max-w-xl text-papel/80">
          {luchadores.length} luchadores, 4 categorías de peso y un solo cinturón por categoría. Consulta el cartel, apoya a
          tu favorito o apúntate tú.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/luchadores" className="rounded-md bg-sangre px-5 py-2.5 font-bold hover:bg-sangre-oscuro">
            Ver el cartel
          </Link>
          <Link href="/inscripcion" className="rounded-md border border-oro px-5 py-2.5 font-bold text-oro hover:bg-oro hover:text-noche">
            Inscribirme
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-titulo text-3xl">Favoritos del público</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {favoritos.map((luchador) => (
            <TarjetaLuchador key={luchador.slug} luchador={luchador} />
          ))}
        </ul>
      </section>
    </>
  );
}
