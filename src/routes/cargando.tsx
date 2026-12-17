import { createFileRoute } from "@tanstack/react-router";

import {
  AssistantMessage,
  CoderMessage,
  Conversation,
  QueryBar,
  StepHeading,
} from "@/components/assistant";
import { pageHead, readText } from "@/lib/page-head";

export const Route = createFileRoute("/cargando")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = readText(search, "q");
    return q ? { q } : {};
  },
  head: () =>
    pageHead(
      "Cargando",
      "Estado de carga del asistente mientras busca en la información del clan Van Rossum.",
    ),
  component: Cargando,
});

function Cargando() {
  const { q } = Route.useSearch();
  const question = q ?? "¿Cuándo es la próxima entrega?";

  return (
    <>
      <StepHeading
        step="Paso 2 · Cargando"
        title="Buscando la respuesta"
        hint="El asistente consulta la información disponible antes de responder."
      />

      <Conversation>
        <CoderMessage>{question}</CoderMessage>
        <AssistantMessage>
          <div role="status" aria-live="polite" className="flex flex-wrap items-center gap-3">
            <span>Buscando en la información del clan…</span>
            <span aria-hidden data-testid="puntos-cargando" className="flex items-center gap-1.5">
              <span className="size-2 motion-safe:animate-bounce rounded-full bg-primary" />
              <span
                className="size-2 motion-safe:animate-bounce rounded-full bg-primary"
                style={{ animationDelay: "150ms" }}
              />
              <span
                className="size-2 motion-safe:animate-bounce rounded-full bg-primary"
                style={{ animationDelay: "300ms" }}
              />
            </span>
          </div>
        </AssistantMessage>
      </Conversation>
      <QueryBar />
    </>
  );
}
