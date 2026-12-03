import { describe, expect, it } from "vitest";

import { classifyQuery } from "@/lib/classify";

describe("classifyQuery", () => {
  it("answers the next delivery question with the sourced answer", () => {
    expect(classifyQuery("¿Cuándo es la próxima entrega?")).toBe("respuesta");
  });

  it("treats grades as out of scope", () => {
    expect(classifyQuery("¿Qué nota voy a sacar?")).toBe("fuera-de-alcance");
  });

  it("treats late delivery as out of scope, not as a delivery date question", () => {
    expect(classifyQuery("¿Puedo entregar tarde?")).toBe("fuera-de-alcance");
  });

  it("simulates the system error for the schedule question", () => {
    expect(classifyQuery("No encuentro un horario")).toBe("error");
  });

  it("falls back to no information for anything else", () => {
    expect(classifyQuery("¿Dónde queda la cafetería?")).toBe("sin-dato");
  });
});
