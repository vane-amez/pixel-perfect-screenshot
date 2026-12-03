export type QueryKind = "respuesta" | "sin-dato" | "error" | "fuera-de-alcance";

export const TOPIC_IDS = [
  "entrega",
  "python",
  "javascript",
  "bootstrap",
  "tailwind",
  "node",
  "postman",
  "api",
] as const;
export type TopicId = (typeof TOPIC_IDS)[number];

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Specific training topics win over the generic delivery question.
const topicPatterns: ReadonlyArray<readonly [TopicId, RegExp]> = [
  ["python", /python/],
  ["bootstrap", /bootstrap/],
  ["tailwind", /tailwind/],
  ["postman", /postman/],
  ["node", /\bnode(\.?js)?\b/],
  ["javascript", /javascript|\bjs\b/],
  ["api", /\bapis?\b/],
  ["bootstrap", /\bcss\b/],
  ["entrega", /entrega/],
];

// Which sourced answer a question gets, if the clan's information covers it.
export function matchTopic(text: string): TopicId | undefined {
  const q = normalize(text);
  return topicPatterns.find(([, pattern]) => pattern.test(q))?.[0];
}

// Decides which prototype state a typed question leads to.
// Decisions that belong to the TL (grades, extensions, exceptions) win over everything else.
export function classifyQuery(text: string): QueryKind {
  const q = normalize(text);
  if (/nota|calific|tarde|prorroga|plazo extra|excepcion/.test(q)) return "fuera-de-alcance";
  if (/horario/.test(q)) return "error";
  if (matchTopic(q)) return "respuesta";
  return "sin-dato";
}
