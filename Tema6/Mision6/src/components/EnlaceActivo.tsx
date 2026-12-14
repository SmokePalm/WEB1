"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Es cliente solo porque necesita usePathname para saber en qué página estoy.
type Props = { href: string; exacto?: boolean; children: React.ReactNode };

export default function EnlaceActivo({ href, exacto = false, children }: Props) {
  const ruta = usePathname();
  // exacto: solo se marca en esa URL. Si no, también en sus hijas (/luchadores marca /luchadores/algo).
  const activo = ruta === href || (!exacto && ruta.startsWith(href + "/"));

  return (
    <Link
      href={href}
      aria-current={activo ? "page" : undefined}
      className={`rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ${
        activo ? "bg-sangre text-papel" : "text-gris hover:bg-cuerda hover:text-papel"
      }`}
    >
      {children}
    </Link>
  );
}
