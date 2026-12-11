import { z } from "zod";

// Reglas del torneo: categorías, disciplinas, el esquema de la inscripción y funciones puras.
// Lo separo de torneo.ts porque esto también lo usa el formulario (cliente) y así
// los datos en memoria no viajan al navegador.

export const CATEGORIAS = {
  pluma: { nombre: "Pluma", min: 45, max: 60 },
  ligero: { nombre: "Ligero", min: 60, max: 70 },
  medio: { nombre: "Medio", min: 70, max: 85 },
  pesado: { nombre: "Pesado", min: 85, max: 150 },
} as const;

export const DISCIPLINAS = {
  kickboxing: "Kickboxing",
  "muay-thai": "Muay thai",
  boxeo: "Boxeo",
  karate: "Karate kyokushin",
} as const;

export type Categoria = keyof typeof CATEGORIAS;
export type Disciplina = keyof typeof DISCIPLINAS;

export type Luchador = {
  slug: string;
  nombre: string;
  alias: string;
  peso: number;
  categoria: Categoria;
  disciplina: Disciplina;
  victorias: number;
  derrotas: number;
  apoyos: number;
  historia: string;
};

export function esCategoria(valor: string): valor is Categoria {
  return Object.keys(CATEGORIAS).includes(valor);
}

/** "Íker Ngannou" -> "iker-ngannou". Quita tildes y todo lo que no sea letra o número. */
export function crearSlug(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** La categoría que corresponde a un peso (la más ligera en la que cabe), o null si no cabe en ninguna. */
export function categoriaParaPeso(peso: number): Categoria | null {
  for (const [clave, c] of Object.entries(CATEGORIAS)) {
    if (peso >= c.min && peso <= c.max) return clave as Categoria;
  }
  return null;
}

/** Porcentaje de victorias redondeado, o null si todavía no ha peleado. */
export function porcentajeVictorias(luchador: Pick<Luchador, "victorias" | "derrotas">): number | null {
  const combates = luchador.victorias + luchador.derrotas;
  if (combates === 0) return null;
  return Math.round((luchador.victorias / combates) * 100);
}

// Lo que tiene que mandar el formulario de inscripción. El Route Handler lo comprueba con safeParse.
export const inscripcionSchema = z
  .object({
    nombre: z
      .string({ error: "Pon tu nombre." })
      .trim()
      .min(2, { error: "El nombre necesita al menos 2 letras." })
      .max(40, { error: "Máximo 40 caracteres." })
      .refine((nombre) => crearSlug(nombre) !== "", { error: "El nombre tiene que llevar letras o números." }),
    alias: z.string().trim().max(20, { error: "El alias admite 20 caracteres como mucho." }),
    // Llega como número o como null si el campo está vacío (así no se cuela un 0).
    peso: z
      .number({ error: "Pon tu peso en kg." })
      .min(45, { error: "El peso mínimo es 45 kg." })
      .max(150, { error: "El peso máximo es 150 kg." }),
    categoria: z.enum(["pluma", "ligero", "medio", "pesado"], { error: "Elige una categoría." }),
    disciplina: z.enum(["kickboxing", "muay-thai", "boxeo", "karate"], { error: "Elige una disciplina." }),
  })
  .refine((datos) => datos.peso >= CATEGORIAS[datos.categoria].min && datos.peso <= CATEGORIAS[datos.categoria].max, {
    error: "Tu peso no entra en esa categoría.",
    path: ["categoria"],
  });

export type Inscripcion = z.infer<typeof inscripcionSchema>;
