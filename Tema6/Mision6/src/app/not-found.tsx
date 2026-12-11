import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="py-16 text-center">
      <p className="font-titulo text-7xl text-sangre">404</p>
      <h1 className="mt-2 font-titulo text-3xl">Esta página está fuera del ring</h1>
      <Link href="/" className="mt-4 inline-block text-oro underline">
        Volver al inicio
      </Link>
    </div>
  );
}
