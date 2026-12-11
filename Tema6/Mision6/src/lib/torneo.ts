import { z } from "zod";

// ---------------------------------------------------------------------------
// Datos del torneo. Es mi "base de datos": un array en memoria.
// Solo se usa desde el servidor (Server Components y Route Handlers).
// ---------------------------------------------------------------------------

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

const SEMILLA: Luchador[] = [
  { slug: "carmen-topuria", nombre: "Carmen Topuria", alias: "La Tormenta", peso: 57, categoria: "pluma", disciplina: "muay-thai", victorias: 12, derrotas: 2, apoyos: 31, historia: "Aprendió muay thai en Bangkok y volvió para ganar el campeonato regional dos años seguidos." },
  { slug: "diego-volkanovski", nombre: "Diego Volkanovski", alias: "", peso: 68, categoria: "ligero", disciplina: "kickboxing", victorias: 5, derrotas: 3, apoyos: 12, historia: "Entrena por las mañanas antes de abrir su panadería. Pega como si amasara." },
  { slug: "nerea-adesanya", nombre: "Nerea Adesanya", alias: "Martillo", peso: 79, categoria: "medio", disciplina: "boxeo", victorias: 15, derrotas: 1, apoyos: 44, historia: "Su única derrota fue por un corte en la ceja. Viene a por la revancha." },
  { slug: "iker-ngannou", nombre: "Íker Ngannou", alias: "El Muro", peso: 102, categoria: "pesado", disciplina: "karate", victorias: 7, derrotas: 4, apoyos: 19, historia: "Cinturón negro de kyokushin. Nadie le ha tirado al suelo todavía." },
  { slug: "aitana-nunes", nombre: "Aitana Nunes", alias: "Relámpago", peso: 63, categoria: "ligero", disciplina: "muay-thai", victorias: 0, derrotas: 0, apoyos: 8, historia: "Debuta en este torneo después de ganar el campeonato juvenil." },
  { slug: "sergio-pereira", nombre: "Sergio Pereira", alias: "Piedra", peso: 84, categoria: "medio", disciplina: "kickboxing", victorias: 9, derrotas: 5, apoyos: 15, historia: "Excampeón de kickboxing que vuelve tras una lesión de rodilla." },
];

// Guardo el array en globalThis y no en una constante del módulo: las páginas y los Route Handlers
// se empaquetan por separado y, si no, cada uno tendría su propia copia de los datos.
const almacen = globalThis as unknown as { __luchadores?: Luchador[] };

function datos(): Luchador[] {
  almacen.__luchadores ??= SEMILLA.map((l) => ({ ...l }));
  return almacen.__luchadores;
}

/** Vuelve a los luchadores de ejemplo (lo uso en los tests). */
export function reiniciarTorneo() {
  almacen.__luchadores = SEMILLA.map((l) => ({ ...l }));
}

// Retardo de mentira para que se vean los loading. En los tests no espero.
const RETARDO_MS = process.env.NODE_ENV === "test" ? 0 : 600;
const esperar = () => new Promise((resolver) => setTimeout(resolver, RETARDO_MS));

export async function listarLuchadores(categoria?: Categoria, simularCaida = false): Promise<Luchador[]> {
  await esperar();
  if (simularCaida) throw new Error("El servidor del torneo no responde (caída simulada).");
  const lista = categoria ? datos().filter((l) => l.categoria === categoria) : datos();
  return [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}

export async function obtenerLuchador(slug: string): Promise<Luchador | undefined> {
  await esperar();
  return datos().find((l) => l.slug === slug);
}

export async function anadirLuchador(inscripcion: Inscripcion): Promise<Luchador> {
  await esperar();
  const nuevo: Luchador = {
    ...inscripcion,
    slug: crearSlug(inscripcion.nombre),
    victorias: 0,
    derrotas: 0,
    apoyos: 0,
    historia: "Recién inscrito. Todavía no ha pisado el tatami del torneo.",
  };
  datos().push(nuevo);
  return nuevo;
}

export async function sumarApoyo(slug: string): Promise<Luchador | undefined> {
  await esperar();
  const luchador = datos().find((l) => l.slug === slug);
  if (luchador) luchador.apoyos += 1;
  return luchador;
}
