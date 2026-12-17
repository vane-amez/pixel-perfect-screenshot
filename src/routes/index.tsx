import { createFileRoute, Link } from "@tanstack/react-router";

import {
  AssistantMessage,
  CoderMessage,
  Conversation,
  QueryBar,
  StepHeading,
  buttonPrimary,
  buttonGhost,
} from "@/components/assistant";
import { useChatSession } from "@/components/chat-session";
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
  const { messages, pending, error, retry } = useChatSession();
  return (
    <>
      <StepHeading
        step={
          pending
            ? "Paso 2 · Cargando"
            : error
              ? "Paso 4 · Sin dato / Error"
              : messages.length
                ? "Paso 3 · Respuesta y fuente"
                : "Paso 1 · Vacío / Consulta"
        }
        title="¿Qué necesitas saber del clan?"
        hint="Escribe tu pregunta o usa una consulta rápida. Tu conversación se guarda solo en este navegador."
        notice="Estás hablando con un asistente de inteligencia artificial. Puede equivocarse."
      />
      <Conversation>
        <AssistantMessage>
          <p>
            Hola, coder. Puedo ayudarte con temas, entregas y avisos del clan Van Rossum usando lo
            que publican los TL y Moodle.
          </p>
        </AssistantMessage>
        {messages.map((message, index) =>
          message.role === "user" ? (
            <CoderMessage key={index}>
              <p className="whitespace-pre-wrap break-words">{message.content}</p>
            </CoderMessage>
          ) : (
            <AssistantMessage key={index}>
              <p className="whitespace-pre-wrap break-words">{message.content}</p>
            </AssistantMessage>
          ),
        )}
        {pending ? (
          <AssistantMessage>
            <div role="status" className="flex flex-wrap items-center gap-3">
              <span>Buscando en la información del clan…</span>
              <span aria-hidden className="flex gap-1.5">
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    className="size-2 rounded-full bg-primary motion-safe:animate-bounce"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </span>
            </div>
          </AssistantMessage>
        ) : null}
        {error ? (
          <div role="alert" className="rounded-xl border border-destructive/40 bg-danger-soft p-4">
            <h2 className="font-semibold">No pude responder ahora. Intenta de nuevo.</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={retry} className={buttonPrimary}>
                Reintentar
              </button>
              <Link
                to="/tl"
                search={{ duda: messages.at(-1)?.content ?? "" }}
                className={buttonGhost}
              >
                Hablar con el TL
              </Link>
            </div>
          </div>
        ) : null}
      </Conversation>
      <QueryBar />
    </>
  );
}
