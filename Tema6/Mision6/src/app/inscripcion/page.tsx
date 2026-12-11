import type { Metadata } from "next";
import FormularioInscripcion from "@/components/FormularioInscripcion";

export const metadata: Metadata = { title: "Inscripción" };

// La página es Server Component; solo el formulario va en cliente.
export default function Inscripcion() {
  return (
    <>
      <h1 className="font-titulo text-4xl">Inscríbete en el torneo</h1>
      <p className="mt-2 text-gris">Al enviarlo te llevo directamente a tu ficha en el cartel.</p>
      <FormularioInscripcion />
    </>
  );
}
