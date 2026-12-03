import { describe, expect, it } from "vitest";

import { classifyQuery, matchTopic } from "@/lib/classify";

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

  it.each([
    ["¿Cuándo vimos Python?", "python"],
    ["¿Qué temas de JavaScript vemos y cuándo?", "javascript"],
    ["¿Cuándo vemos CSS con Bootstrap?", "bootstrap"],
    ["¿Cuándo empieza Tailwind?", "tailwind"],
    ["¿Cuándo empezamos Node?", "node"],
    ["¿Cuándo es la clase de Postman?", "postman"],
    ["¿Cuándo vemos APIs?", "api"],
  ])("answers the training topic question %s", (question, topic) => {
    expect(classifyQuery(question)).toBe("respuesta");
    expect(matchTopic(question)).toBe(topic);
  });

  it("keeps grades out of scope even when the question names a topic", () => {
    expect(classifyQuery("¿Qué nota saco en JavaScript?")).toBe("fuera-de-alcance");
  });

  it("does not read a topic into unrelated words", () => {
    expect(classifyQuery("¿Qué tan rápido responde el TL?")).toBe("sin-dato");
  });
});
