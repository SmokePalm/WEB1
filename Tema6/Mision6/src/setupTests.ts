import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Sin globals: true, Testing Library no desmonta solo entre tests y se acumulaban los componentes.
afterEach(() => cleanup());
