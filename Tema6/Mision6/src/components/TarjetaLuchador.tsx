import Link from "next/link";
import { CATEGORIAS, DISCIPLINAS, type Luchador } from "@/lib/torneo";

// Server Component: solo pinta, no tiene estado ni eventos.
export default function TarjetaLuchador({ luchador }: { luchador: Luchador }) {
  return (
    <li>
      <Link
        href={`/luchadores/${luchador.slug}`}
        className="block rounded-tarjeta border border-cuerda bg-lona p-4 shadow-tarjeta transition hover:-translate-y-0.5 hover:border-sangre"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-oro">{CATEGORIAS[luchador.categoria].nombre}</p>
        <h3 className="mt-1 font-titulo text-2xl">{luchador.nombre}</h3>
        {luchador.alias && <p className="text-sm text-gris">«{luchador.alias}»</p>}
        <p className="mt-3 flex justify-between text-sm text-gris">
          <span>{DISCIPLINAS[luchador.disciplina]}</span>
          <span>
            {luchador.victorias}-{luchador.derrotas}
          </span>
        </p>
      </Link>
    </li>
  );
}
