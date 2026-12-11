"use client"; // error.tsx siempre es Client Component

import Link from "next/link";

// En Next 16.5 la prop para reintentar se llama retry (vuelve a pedir los datos al servidor).
// reset solo quitaría el error sin volver a pedir nada.
export default function ErrorLuchadores({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div role="alert" className="rounded-tarjeta border border-sangre bg-sangre/10 p-6">
      <h1 className="font-titulo text-3xl">No he podido cargar el cartel</h1>
      <p className="mt-2 text-gris">El servidor del torneo no responde. Prueba otra vez en un momento.</p>
      <div className="mt-4 flex gap-3">
        <button onClick={() => retry()} className="rounded-md bg-sangre px-4 py-2 font-bold hover:bg-sangre-oscuro">
          Reintentar
        </button>
        <Link href="/luchadores" className="rounded-md border border-cuerda px-4 py-2 hover:border-oro">
          Volver al cartel
        </Link>
      </div>
    </div>
  );
}
