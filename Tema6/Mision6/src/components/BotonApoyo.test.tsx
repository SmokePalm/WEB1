import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import BotonApoyo from "./BotonApoyo";

afterEach(() => vi.restoreAllMocks());

describe("BotonApoyo", () => {
  it("al pulsar, llama a la API y enseña el número que devuelve el servidor", async () => {
    const fetchFalso = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ apoyos: 13 }));
    const user = userEvent.setup();
    render(<BotonApoyo slug="diego-volkanovski" apoyosIniciales={12} />);

    await user.click(screen.getByRole("button", { name: /apoyar/i }));

    expect(fetchFalso).toHaveBeenCalledWith("/api/luchadores/diego-volkanovski/apoyos", { method: "POST" });
    expect(await screen.findByText("13")).toBeInTheDocument();
  });

  it("si el servidor responde con error, avisa y no cambia el contador", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ error: "x" }, { status: 500 }));
    const user = userEvent.setup();
    render(<BotonApoyo slug="diego-volkanovski" apoyosIniciales={12} />);

    await user.click(screen.getByRole("button", { name: /apoyar/i }));

    expect(await screen.findByText(/no se ha podido registrar tu apoyo/i)).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
  });

  it("usa singular con un solo apoyo", () => {
    render(<BotonApoyo slug="x" apoyosIniciales={1} />);
    expect(screen.getByText("apoyo", { exact: false })).toHaveTextContent("1 apoyo");
    expect(screen.queryByText(/apoyos/)).not.toBeInTheDocument();
  });
});
