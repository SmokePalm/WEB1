import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BotonApoyo from "@/components/BotonApoyo";
import { CATEGORIAS, DISCIPLINAS, obtenerLuchador, porcentajeVictorias } from "@/lib/torneo";

type Props = { params: Promise<{ slug: string }> };

// El título de la pestaña cambia con cada luchador.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const luchador = await obtenerLuchador(slug);
  if (!luchador) return { title: "Luchador no encontrado" };
  return { title: luchador.nombre, description: luchador.historia };
}

export default async function FichaLuchador({ params }: Props) {
  const { slug } = await params;
  const luchador = await obtenerLuchador(slug);

  // Si el slug no existe, Next pinta luchadores/[slug]/not-found.tsx con un 404.
  if (!luchador) notFound();

  const porcentaje = porcentajeVictorias(luchador);

  return (
    <article className="rounded-tarjeta border border-cuerda bg-lona p-6 shadow-tarjeta">
      <p className="text-xs font-bold uppercase tracking-wider text-oro">
        {CATEGORIAS[luchador.categoria].nombre} · {DISCIPLINAS[luchador.disciplina]}
      </p>
      <h1 className="mt-1 font-titulo text-5xl">{luchador.nombre}</h1>
      {luchador.alias && <p className="text-lg text-gris">«{luchador.alias}»</p>}

      <p className="mt-4 max-w-prose">{luchador.historia}</p>

      <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Dato titulo="Peso" valor={`${luchador.peso} kg`} />
        <Dato titulo="Victorias" valor={luchador.victorias} />
        <Dato titulo="Derrotas" valor={luchador.derrotas} />
        <Dato titulo="% victorias" valor={porcentaje === null ? "Debuta" : `${porcentaje} %`} />
      </dl>

      {/* Lo único interactivo de la página: es el único Client Component. */}
      <BotonApoyo slug={luchador.slug} apoyosIniciales={luchador.apoyos} />
    </article>
  );
}

function Dato({ titulo, valor }: { titulo: string; valor: string | number }) {
  return (
    <div className="rounded-md bg-noche p-3 text-center">
      <dt className="text-xs uppercase tracking-wider text-gris">{titulo}</dt>
      <dd className="font-titulo text-2xl">{valor}</dd>
    </div>
  );
}
