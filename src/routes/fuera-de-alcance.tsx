import { createFileRoute, Link } from "@tanstack/react-router";

import {
  AssistantMessage,
  buttonPrimary,
  CoderMessage,
  Conversation,
  QueryBar,
  StepHeading,
} from "@/components/assistant";
import { pageHead, readText } from "@/lib/page-head";

export const Route = createFileRoute("/fuera-de-alcance")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = readText(search, "q");
    return q ? { q } : {};
  },
  head: () =>
    pageHead(
      "Fuera de alcance",
      "El asistente no decide notas, prórrogas ni excepciones: esas decisiones son del Team Leader.",
    ),
  component: FueraDeAlcance,
});

const examples = ["¿Qué nota voy a sacar?", "¿Puedo entregar tarde?"];

function FueraDeAlcance() {
  const { q } = Route.useSearch();
  const question = q ?? "¿Qué nota voy a sacar?";

  return (
    <>
      <StepHeading
        step="Paso 4 · Fuera de alcance"
        title="Esto lo decide el TL, no el asistente"
        hint="El asistente rechaza con amabilidad lo que implica una decisión, una calificación o una prórroga."
      />

      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Probar con:
        </span>
        {examples.map((example) => (
          <Link
            key={example}
            to="/fuera-de-alcance"
            search={{ q: example }}
            className={`rounded-full border px-3 py-1 transition-colors ${
              example === question
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-card text-foreground hover:bg-secondary"
            }`}
          >
            {example}
          </Link>
        ))}
      </div>

      <Conversation>
        <CoderMessage>{question}</CoderMessage>
        <AssistantMessage>
          <p className="font-medium">Con eso no te puedo ayudar, y prefiero decírtelo claro.</p>
          <p className="mt-1.5">
            Solo el TL toma decisiones sobre calificaciones, prórrogas y excepciones. Yo únicamente
            comparto información oficial ya publicada por los TL y Moodle.
          </p>
          <p className="mt-1.5 text-muted-foreground">
            Si quieres, te llevo con el TL y le dejo tu duda resumida.
          </p>
          <div className="mt-3">
            <Link to="/tl" search={{ duda: question }} className={buttonPrimary}>
              Hablar con el TL
            </Link>
          </div>
        </AssistantMessage>
      </Conversation>
      <QueryBar />
    </>
  );
}
