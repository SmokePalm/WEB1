import Link from "next/link";

export default function LuchadorNoEncontrado() {
  return (
    <div className="rounded-tarjeta border border-cuerda bg-lona p-6">
      <h1 className="font-titulo text-4xl">Ese luchador no está en el cartel</h1>
      <p className="mt-2 text-gris">Puede que se haya retirado o que el enlace esté mal escrito.</p>
      <Link href="/luchadores" className="mt-4 inline-block text-oro underline">
        Volver al cartel
      </Link>
    </div>
  );
}
