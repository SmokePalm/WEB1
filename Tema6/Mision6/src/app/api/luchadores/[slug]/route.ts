import { NextResponse } from "next/server";
import { obtenerLuchador } from "@/lib/torneo";

// GET /api/luchadores/carmen-topuria
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const luchador = await obtenerLuchador(slug);
  if (!luchador) {
    return NextResponse.json({ error: "Ese luchador no está inscrito." }, { status: 404 });
  }
  return NextResponse.json(luchador);
}
