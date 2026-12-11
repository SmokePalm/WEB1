// @vitest-environment node
import { beforeEach, describe, expect, it } from "vitest";
import { reiniciarTorneo } from "@/lib/torneo";
import { GET as getFicha } from "./[slug]/route";
import { POST as postApoyo } from "./[slug]/apoyos/route";
import { GET, POST } from "./route";

// Llamo a las funciones del Route Handler directamente con un Request, como haría Next.
const url = "http://localhost/api/luchadores";
const conSlug = (slug: string) => ({ params: Promise.resolve({ slug }) });
const inscribir = (cuerpo: unknown) =>
  POST(new Request(url, { method: "POST", body: JSON.stringify(cuerpo), headers: { "Content-Type": "application/json" } }));

const lucia = { nombre: "Lucía Fernández", alias: "", peso: 66, categoria: "ligero", disciplina: "boxeo" };

beforeEach(() => reiniciarTorneo());

describe("GET /api/luchadores", () => {
  it("devuelve todos los luchadores", async () => {
    const respuesta = await GET(new Request(url));
    const { luchadores } = await respuesta.json();
    expect(respuesta.status).toBe(200);
    expect(luchadores).toHaveLength(6);
  });

  it("filtra por categoría", async () => {
    const { luchadores } = await (await GET(new Request(`${url}?categoria=ligero`))).json();
    expect(luchadores.length).toBeGreaterThan(0);
    expect(luchadores.every((l: { categoria: string }) => l.categoria === "ligero")).toBe(true);
  });

  it("responde 400 si la categoría no existe", async () => {
    const respuesta = await GET(new Request(`${url}?categoria=superpesado`));
    expect(respuesta.status).toBe(400);
  });
});

describe("POST /api/luchadores", () => {
  it("inscribe con 201 y después la ficha existe con su slug", async () => {
    const respuesta = await inscribir(lucia);
    expect(respuesta.status).toBe(201);
    expect((await respuesta.json()).slug).toBe("lucia-fernandez");

    const ficha = await getFicha(new Request(`${url}/lucia-fernandez`), conSlug("lucia-fernandez"));
    expect(ficha.status).toBe(200);
  });

  it("responde 409 si el nombre ya está inscrito, aunque cambien tildes y mayúsculas", async () => {
    await inscribir(lucia);
    const respuesta = await inscribir({ ...lucia, nombre: "LUCIA fernandez" });
    expect(respuesta.status).toBe(409);
    expect((await respuesta.json()).errores.nombre).toBeDefined();
  });

  it("responde 422 con el error en el campo que falla", async () => {
    const respuesta = await inscribir({ ...lucia, peso: 120 });
    expect(respuesta.status).toBe(422);
    expect((await respuesta.json()).errores).toEqual({ categoria: ["Tu peso no entra en esa categoría."] });
  });

  it("responde 400 si el cuerpo no es JSON", async () => {
    const respuesta = await POST(new Request(url, { method: "POST", body: "esto no es json" }));
    expect(respuesta.status).toBe(400);
  });
});

describe("ficha y apoyos", () => {
  it("la ficha de un slug inexistente da 404", async () => {
    const respuesta = await getFicha(new Request(`${url}/nadie`), conSlug("nadie"));
    expect(respuesta.status).toBe(404);
  });

  it("cada apoyo suma uno y se guarda", async () => {
    await postApoyo(new Request(url, { method: "POST" }), conSlug("aitana-nunes"));
    const respuesta = await postApoyo(new Request(url, { method: "POST" }), conSlug("aitana-nunes"));
    expect(await respuesta.json()).toEqual({ apoyos: 10 }); // empieza con 8
  });

  it("apoyar a alguien que no existe da 404", async () => {
    const respuesta = await postApoyo(new Request(url, { method: "POST" }), conSlug("nadie"));
    expect(respuesta.status).toBe(404);
  });
});
