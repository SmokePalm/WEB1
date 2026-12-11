"use client";

import { useState } from "react";

type Props = { slug: string; apoyosIniciales: number };

// Client Component: tiene estado y un onClick. Llama a mi Route Handler POST /api/luchadores/[slug]/apoyos.
export default function BotonApoyo({ slug, apoyosIniciales }: Props) {
  const [apoyos, setApoyos] = useState(apoyosIniciales);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  async function apoyar() {
    setEnviando(true);
    setError("");
    try {
      const respuesta = await fetch(`/api/luchadores/${slug}/apoyos`, { method: "POST" });
      // fetch no falla con un 404 o un 500, así que miro ok a mano.
      if (!respuesta.ok) throw new Error();
      const datos: { apoyos: number } = await respuesta.json();
      setApoyos(datos.apoyos);
    } catch {
      setError("No se ha podido registrar tu apoyo. Inténtalo otra vez.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <button
        onClick={apoyar}
        disabled={enviando}
        className="rounded-md bg-sangre px-5 py-2.5 font-bold hover:bg-sangre-oscuro disabled:cursor-wait disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "👊 Apoyar"}
      </button>
      <p aria-live="polite" className="text-gris">
        <span className="font-titulo text-2xl text-oro">{apoyos}</span> {apoyos === 1 ? "apoyo" : "apoyos"}
      </p>
      {error && <p className="w-full text-sm text-sangre">{error}</p>}
    </div>
  );
}
