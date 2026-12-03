export type QueryKind = "respuesta" | "sin-dato" | "error" | "fuera-de-alcance";

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Decides which prototype state a typed question leads to.
// Decisions that belong to the TL (grades, extensions, exceptions) win over everything else.
export function classifyQuery(text: string): QueryKind {
  const q = normalize(text);
  if (/nota|calific|tarde|prorroga|plazo extra|excepcion/.test(q)) return "fuera-de-alcance";
  if (/horario/.test(q)) return "error";
  if (/entrega/.test(q)) return "respuesta";
  return "sin-dato";
}
