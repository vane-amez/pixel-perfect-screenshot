import { createFileRoute } from "@tanstack/react-router";

import {
  AssistantMessage,
  CoderMessage,
  Conversation,
  QueryBar,
  StepHeading,
} from "@/components/assistant";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/respuesta")({
  head: () =>
    pageHead(
      "Respuesta y fuente",
      "Ejemplo de respuesta corta del asistente con la fuente oficial de donde sale el dato.",
    ),
  component: Respuesta,
});

function Respuesta() {
  return (
    <>
      <StepHeading
        step="Paso 2 · Respuesta y fuente"
        title="Respuesta corta, con su fuente"
        hint="Máximo tres viñetas y una línea final que dice de dónde sale la información."
      />
      <Conversation>
        <CoderMessage>¿Cuándo es la próxima entrega?</CoderMessage>
        <AssistantMessage>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>La próxima entrega es el viernes 11 de diciembre a las 6:00 p. m.</li>
            <li>Es el proyecto integrador del módulo de Python.</li>
            <li>Se sube por Moodle, en la tarea "Entrega semana 4".</li>
          </ul>
          <p className="mt-3 rounded-md border-l-4 border-accent bg-card px-3 py-2 font-mono text-xs font-medium text-foreground">
            Fuente: Calendario Moodle · Actualizado por TL
          </p>
        </AssistantMessage>
      </Conversation>
      <QueryBar />
    </>
  );
}
