import type { Metadata } from "next";
import Link from "next/link";
import TarjetaLuchador from "@/components/TarjetaLuchador";
import { CATEGORIAS, esCategoria, listarLuchadores } from "@/lib/torneo";

export const metadata: Metadata = { title: "Cartel" };

type Props = { searchParams: Promise<{ categoria?: string; caida?: string }> };

export default async function Cartel({ searchParams }: Props) {
  const { categoria, caida } = await searchParams;
  const filtro = categoria && esCategoria(categoria) ? categoria : undefined;

  // Si caida=1 la función lanza un error a propósito y lo recoge luchadores/error.tsx.
  const luchadores = await listarLuchadores(filtro, caida === "1");

  return (
    <>
      <h1 className="font-titulo text-4xl">El cartel</h1>

      <nav aria-label="Filtrar por categoría" className="mt-4 flex flex-wrap gap-2">
        <Filtro href="/luchadores" activo={!filtro}>
          Todas
        </Filtro>
        {Object.entries(CATEGORIAS).map(([clave, c]) => (
          <Filtro key={clave} href={`/luchadores?categoria=${clave}`} activo={filtro === clave}>
            {c.nombre} ({c.min}-{c.max} kg)
          </Filtro>
        ))}
      </nav>

      {categoria && !filtro && <p className="mt-4 text-oro">La categoría «{categoria}» no existe, te enseño todas.</p>}

      {luchadores.length === 0 ? (
        <p className="mt-6 text-gris">Todavía no hay nadie en esta categoría.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {luchadores.map((luchador) => (
            <TarjetaLuchador key={luchador.slug} luchador={luchador} />
          ))}
        </ul>
      )}

      <p className="mt-10 border-t border-cuerda pt-4 text-sm text-gris">
        🧪 Para probar el error:{" "}
        <Link href="/luchadores?caida=1" className="text-oro underline">
          simular que el servidor se cae
        </Link>
      </p>
    </>
  );
}

function Filtro({ href, activo, children }: { href: string; activo: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={activo ? "page" : undefined}
      className={`rounded-full border px-3 py-1 text-sm ${
        activo ? "border-oro bg-oro text-noche" : "border-cuerda text-gris hover:border-oro hover:text-papel"
      }`}
    >
      {children}
    </Link>
  );
}
