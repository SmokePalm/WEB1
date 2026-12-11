import { describe, expect, it } from "vitest";
import { categoriaParaPeso, crearSlug, inscripcionSchema, porcentajeVictorias } from "./reglas";

describe("crearSlug", () => {
  it("quita tildes, eñes y mayúsculas", () => {
    expect(crearSlug("Íker Ngannou")).toBe("iker-ngannou");
    expect(crearSlug("Begoña Peña")).toBe("begona-pena");
  });

  it("junta espacios repetidos y símbolos en un solo guion", () => {
    expect(crearSlug("  Diego   «El Toro»  Ruiz! ")).toBe("diego-el-toro-ruiz");
  });

  it("devuelve cadena vacía si no hay ni letras ni números", () => {
    expect(crearSlug("¡¿?!")).toBe("");
  });
});

describe("categoriaParaPeso", () => {
  it("en el límite entre dos categorías elige la más ligera", () => {
    expect(categoriaParaPeso(60)).toBe("pluma");
    expect(categoriaParaPeso(60.5)).toBe("ligero");
  });

  it("devuelve null fuera de los pesos del torneo", () => {
    expect(categoriaParaPeso(44.9)).toBeNull();
    expect(categoriaParaPeso(151)).toBeNull();
  });
});

describe("porcentajeVictorias", () => {
  it("redondea el porcentaje", () => {
    expect(porcentajeVictorias({ victorias: 2, derrotas: 1 })).toBe(67);
  });

  it("devuelve null si todavía no ha peleado (y no divide entre 0)", () => {
    expect(porcentajeVictorias({ victorias: 0, derrotas: 0 })).toBeNull();
  });
});

describe("inscripcionSchema", () => {
  const valida = { nombre: "Lucía Fernández", alias: "", peso: 66, categoria: "ligero", disciplina: "boxeo" };

  it("acepta una inscripción correcta", () => {
    expect(inscripcionSchema.safeParse(valida).success).toBe(true);
  });

  it("rechaza un peso que no entra en la categoría elegida, y marca la categoría", () => {
    const resultado = inscripcionSchema.safeParse({ ...valida, peso: 95 });
    expect(resultado.success).toBe(false);
    expect(resultado.error?.issues[0].path).toEqual(["categoria"]);
  });

  it("un peso vacío (null) no se convierte en 0: pide el peso", () => {
    const resultado = inscripcionSchema.safeParse({ ...valida, peso: null });
    expect(resultado.error?.issues[0].message).toBe("Pon tu peso en kg.");
  });

  it("rechaza un nombre hecho solo de símbolos", () => {
    const resultado = inscripcionSchema.safeParse({ ...valida, nombre: "!!!" });
    expect(resultado.error?.issues[0].message).toBe("El nombre tiene que llevar letras o números.");
  });
});
