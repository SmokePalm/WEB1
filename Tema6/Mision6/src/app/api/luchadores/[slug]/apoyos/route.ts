import { NextResponse } from "next/server";
import { sumarApoyo } from "@/lib/torneo";

// POST /api/luchadores/carmen-topuria/apoyos  -> lo usa el botón «Apoyar» de la ficha
export async function POST(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const luchador = await sumarApoyo(slug);
  if (!luchador) {
    return NextResponse.json({ error: "Ese luchador no está inscrito." }, { status: 404 });
  }
  return NextResponse.json({ apoyos: luchador.apoyos });
}
