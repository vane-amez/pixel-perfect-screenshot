import { createFileRoute, Link } from "@tanstack/react-router";

import {
  AssistantMessage,
  CoderMessage,
  Conversation,
  QueryBar,
  StepHeading,
} from "@/components/assistant";
import { answers } from "@/lib/answers";
import { TOPIC_IDS, type TopicId } from "@/lib/classify";
import { pageHead, readText } from "@/lib/page-head";

type RespuestaSearch = { tema?: TopicId; q?: string };

export const Route = createFileRoute("/respuesta")({
  validateSearch: (search: Record<string, unknown>): RespuestaSearch => {
    const tema = TOPIC_IDS.find((id) => id === search["tema"]);
    const q = readText(search, "q");
    return { ...(tema ? { tema } : {}), ...(q ? { q } : {}) };
  },
  head: () =>
    pageHead(
      "Respuesta y fuente",
      "Ejemplos de respuestas cortas del asistente sobre entregas y temas, con fechas y fuente oficial.",
    ),
  component: Respuesta,
});

function Respuesta() {
  const { tema, q } = Route.useSearch();
  const current = tema ?? "entrega";
  const answer = answers[current];

  return (
    <>
      <StepHeading
        step="Paso 2 · Respuesta y fuente"
        title="Respuesta corta, con su fuente"
        hint="Máximo tres viñetas y una línea final que dice de dónde sale la información."
      />

      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Probar con:
        </span>
        {TOPIC_IDS.map((id) => (
          <Link
            key={id}
            to="/respuesta"
            search={id === "entrega" ? {} : { tema: id }}
            aria-current={id === current ? "true" : undefined}
            className={`rounded-full border px-3 py-1 transition-colors ${
              id === current
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-card text-foreground hover:bg-secondary"
            }`}
          >
            {answers[id].question}
          </Link>
        ))}
      </div>

      <Conversation>
        <CoderMessage>{q ?? answer.question}</CoderMessage>
        <AssistantMessage>
          <ul className="list-disc space-y-1.5 pl-5">
            {answer.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <p className="mt-3 rounded-md border-l-4 border-accent bg-card px-3 py-2 font-mono text-xs font-medium text-foreground">
            {answer.source}
          </p>
        </AssistantMessage>
      </Conversation>
      <QueryBar />
    </>
  );
}
