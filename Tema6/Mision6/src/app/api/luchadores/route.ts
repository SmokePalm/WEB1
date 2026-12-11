import { NextResponse } from "next/server";
import { z } from "zod";
import { anadirLuchador, crearSlug, esCategoria, inscripcionSchema, listarLuchadores, obtenerLuchador } from "@/lib/torneo";

// GET /api/luchadores?categoria=medio
export async function GET(request: Request) {
  const categoria = new URL(request.url).searchParams.get("categoria");
  if (categoria && !esCategoria(categoria)) {
    return NextResponse.json({ error: `La categoría "${categoria}" no existe.` }, { status: 400 });
  }
  const luchadores = await listarLuchadores(categoria && esCategoria(categoria) ? categoria : undefined);
  return NextResponse.json({ luchadores });
}

// POST /api/luchadores  -> lo usa el formulario de inscripción
export async function POST(request: Request) {
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: "El cuerpo tiene que ser JSON." }, { status: 400 });
  }

  const resultado = inscripcionSchema.safeParse(cuerpo);
  if (!resultado.success) {
    return NextResponse.json({ errores: z.flattenError(resultado.error).fieldErrors }, { status: 422 });
  }

  if (await obtenerLuchador(crearSlug(resultado.data.nombre))) {
    return NextResponse.json({ errores: { nombre: ["Ya hay un luchador inscrito con ese nombre."] } }, { status: 409 });
  }

  const luchador = await anadirLuchador(resultado.data);
  return NextResponse.json(luchador, { status: 201 });
}
