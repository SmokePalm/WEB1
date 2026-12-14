"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CATEGORIAS, categoriaParaPeso, DISCIPLINAS } from "@/lib/reglas";

type Errores = Partial<Record<"nombre" | "alias" | "peso" | "categoria" | "disciplina", string[]>>;

// Client Component: el formulario necesita estado (errores, enviando) y eventos.
// Quien valida de verdad es el Route Handler POST /api/luchadores, con Zod.
export default function FormularioInscripcion() {
  const router = useRouter();
  const [errores, setErrores] = useState<Errores>({});
  const [enviando, setEnviando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState("");
  const [peso, setPeso] = useState("");

  const sugerida = peso === "" ? null : categoriaParaPeso(Number(peso));

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formData = new FormData(evento.currentTarget);
    const datos = {
      nombre: formData.get("nombre"),
      alias: formData.get("alias"),
      // Si está vacío mando null (y no 0) para que el servidor diga «Pon tu peso».
      peso: peso === "" ? null : Number(peso),
      categoria: formData.get("categoria"),
      disciplina: formData.get("disciplina"),
    };

    setEnviando(true);
    setErrorGeneral("");
    try {
      const respuesta = await fetch("/api/luchadores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const cuerpo = await respuesta.json();

      if (respuesta.status === 201) {
        router.push(`/luchadores/${cuerpo.slug}`);
        // Sin refresh, el layout de /luchadores que ya estaba en la caché del navegador
        // no mostraba al nuevo luchador en la lista lateral.
        router.refresh();
        return;
      }
      if (cuerpo.errores) {
        setErrores(cuerpo.errores);
      } else {
        setErrorGeneral("No se ha podido completar la inscripción.");
      }
    } catch {
      setErrorGeneral("No hay conexión con el servidor del torneo.");
    }
    setEnviando(false);
  }

  const estiloCampo = "mt-1 w-full rounded-md border border-cuerda bg-noche px-3 py-2 focus:border-oro focus:outline-none";

  return (
    <form onSubmit={enviar} noValidate className="mt-6 grid max-w-xl gap-5">
      <Campo id="nombre" etiqueta="Nombre y apellido" error={errores.nombre?.[0]}>
        <input id="nombre" name="nombre" autoComplete="name" className={estiloCampo} aria-invalid={!!errores.nombre} aria-describedby="nombre-error" />
      </Campo>

      <Campo id="alias" etiqueta="Alias de guerra (opcional)" error={errores.alias?.[0]}>
        <input id="alias" name="alias" className={estiloCampo} aria-invalid={!!errores.alias} aria-describedby="alias-error" />
      </Campo>

      <Campo id="peso" etiqueta="Peso (kg)" error={errores.peso?.[0]}>
        <input
          id="peso"
          name="peso"
          type="number"
          inputMode="decimal"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          className={estiloCampo}
          aria-invalid={!!errores.peso}
          aria-describedby="peso-error"
        />
      </Campo>

      <Campo id="categoria" etiqueta="Categoría" error={errores.categoria?.[0]}>
        <select id="categoria" name="categoria" defaultValue="" className={estiloCampo} aria-invalid={!!errores.categoria} aria-describedby="categoria-error">
          <option value="" disabled>
            Elige una
          </option>
          {Object.entries(CATEGORIAS).map(([clave, c]) => (
            <option key={clave} value={clave}>
              {c.nombre} ({c.min}-{c.max} kg)
            </option>
          ))}
        </select>
        {sugerida && <p className="mt-1 text-sm text-oro">Con {peso} kg te toca {CATEGORIAS[sugerida].nombre}.</p>}
      </Campo>

      <Campo id="disciplina" etiqueta="Disciplina" error={errores.disciplina?.[0]}>
        <select id="disciplina" name="disciplina" defaultValue="" className={estiloCampo} aria-invalid={!!errores.disciplina} aria-describedby="disciplina-error">
          <option value="" disabled>
            Elige una
          </option>
          {Object.entries(DISCIPLINAS).map(([clave, nombre]) => (
            <option key={clave} value={clave}>
              {nombre}
            </option>
          ))}
        </select>
      </Campo>

      {errorGeneral && (
        <p role="alert" className="text-sangre">
          {errorGeneral}
        </p>
      )}

      <button type="submit" disabled={enviando} className="justify-self-start rounded-md bg-sangre px-6 py-2.5 font-bold hover:bg-sangre-oscuro disabled:opacity-60">
        {enviando ? "Inscribiendo…" : "Inscribirme"}
      </button>
    </form>
  );
}

function Campo({ id, etiqueta, error, children }: { id: string; etiqueta: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {etiqueta}
      </label>
      {children}
      <p id={`${id}-error`} className="mt-1 min-h-5 text-sm text-sangre">
        {error}
      </p>
    </div>
  );
}
