import { createFileRoute } from "@tanstack/react-router";

import { AssistantMessage, Conversation, QueryBar, StepHeading } from "@/components/assistant";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Probar Asistente",
      "Haz una consulta al asistente de conocimiento del clan Van Rossum y recorre el flujo de prueba.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <StepHeading
        step="Paso 1 · Vacío / Consulta"
        title="¿Qué necesitas saber del clan?"
        hint="Escribe tu pregunta o usa una consulta rápida. Cada una lleva a un estado distinto del prototipo."
        notice="Estás hablando con un asistente de inteligencia artificial. Puede equivocarse."
      />
      <Conversation>
        <AssistantMessage>
          <p>
            Hola, coder. Puedo ayudarte con temas, entregas y avisos del clan Van Rossum usando lo
            que publican los TL y Moodle.
          </p>
        </AssistantMessage>
      </Conversation>
      <QueryBar />
    </>
  );
}
