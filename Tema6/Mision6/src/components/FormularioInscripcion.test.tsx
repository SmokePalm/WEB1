import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import FormularioInscripcion from "./FormularioInscripcion";

// useRouter solo existe dentro de Next, así que lo sustituyo por uno falso.
const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, refresh: vi.fn() }) }));

afterEach(() => {
  vi.restoreAllMocks();
  push.mockClear();
});

describe("FormularioInscripcion", () => {
  it("sugiere la categoría mientras escribes el peso", async () => {
    const user = userEvent.setup();
    render(<FormularioInscripcion />);
    await user.type(screen.getByLabelText(/peso/i), "80");
    expect(screen.getByText("Con 80 kg te toca Medio.")).toBeInTheDocument();
  });

  it("enseña debajo de cada campo los errores que devuelve el servidor", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      Response.json({ errores: { peso: ["Pon tu peso en kg."], nombre: ["El nombre necesita al menos 2 letras."] } }, { status: 422 }),
    );
    const user = userEvent.setup();
    render(<FormularioInscripcion />);

    await user.click(screen.getByRole("button", { name: /inscribirme/i }));

    expect(await screen.findByText("Pon tu peso en kg.")).toBeInTheDocument();
    expect(screen.getByLabelText(/nombre/i)).toHaveAttribute("aria-invalid", "true");
    expect(push).not.toHaveBeenCalled();
  });

  it("si el peso está vacío manda null y no 0", async () => {
    const fetchFalso = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ errores: {} }, { status: 422 }));
    const user = userEvent.setup();
    render(<FormularioInscripcion />);

    await user.click(screen.getByRole("button", { name: /inscribirme/i }));

    const cuerpo = JSON.parse(fetchFalso.mock.calls[0][1]!.body as string);
    expect(cuerpo.peso).toBeNull();
  });

  it("con 201 lleva a la ficha del nuevo luchador", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ slug: "lucia-fernandez" }, { status: 201 }));
    const user = userEvent.setup();
    render(<FormularioInscripcion />);

    await user.click(screen.getByRole("button", { name: /inscribirme/i }));

    expect(push).toHaveBeenCalledWith("/luchadores/lucia-fernandez");
  });
});
