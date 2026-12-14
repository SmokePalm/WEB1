import EnlaceActivo from "@/components/EnlaceActivo";
import { listarLuchadores } from "@/lib/torneo";

// Layout anidado: la lista lateral se queda fija y solo cambia la parte derecha
// cuando paso de un luchador a otro (no se vuelve a montar).
export default async function LayoutLuchadores({ children }: { children: React.ReactNode }) {
  const luchadores = await listarLuchadores();

  return (
    <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
      <aside className="md:sticky md:top-4 md:self-start">
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-gris">En el cartel</h2>
        <nav className="flex flex-wrap gap-1 md:flex-col">
          <EnlaceActivo href="/luchadores" exacto>Todos</EnlaceActivo>
          {luchadores.map((l) => (
            <EnlaceActivo key={l.slug} href={`/luchadores/${l.slug}`}>
              {l.nombre}
            </EnlaceActivo>
          ))}
        </nav>
      </aside>

      <section>{children}</section>
    </div>
  );
}
