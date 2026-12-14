import type { Metadata } from "next";
import Link from "next/link";
import EnlaceActivo from "@/components/EnlaceActivo";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Full Contact · Noche de campeones", template: "%s · Full Contact" },
  description: "Cartel, fichas e inscripciones del torneo de artes marciales Full Contact.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-cuerda bg-lona">
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
            <Link href="/" className="w-full font-titulo text-2xl tracking-wide text-papel sm:mr-auto sm:w-auto">
              🥊 FULL <span className="text-sangre">CONTACT</span>
            </Link>
            <EnlaceActivo href="/" exacto>Inicio</EnlaceActivo>
            <EnlaceActivo href="/luchadores">Cartel</EnlaceActivo>
            <EnlaceActivo href="/inscripcion">Inscribirse</EnlaceActivo>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>

        <footer className="border-t border-cuerda py-4 text-center text-xs text-gris">
          Misión 6 · Boss Final · Miguel Aragonés Muñoz
        </footer>
      </body>
    </html>
  );
}
