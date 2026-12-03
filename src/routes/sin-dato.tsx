import { createFileRoute, Link } from "@tanstack/react-router";

import {
  AssistantMessage,
  buttonGhost,
  buttonPrimary,
  CoderMessage,
  Conversation,
  QueryBar,
  StepHeading,
} from "@/components/assistant";
import { pageHead, readText } from "@/lib/page-head";

type SinDatoSearch = { q?: string; estado?: "error" };

export const Route = createFileRoute("/sin-dato")({
  validateSearch: (search: Record<string, unknown>): SinDatoSearch => {
    const q = readText(search, "q");
    return {
      ...(q ? { q } : {}),
      ...(search["estado"] === "error" ? { estado: "error" as const } : {}),
    };
  },
  head: () =>
    pageHead(
      "Sin dato / Error",
      "Cómo responde el asistente cuando no tiene el dato o cuando fallan las fuentes del clan.",
    ),
  component: SinDato,
});

const tab =
  "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
const tabActive = "bg-card text-foreground shadow-card";

function SinDato() {
  const { q, estado } = Route.useSearch();
  const isError = estado === "error";
  const question = q ?? (isError ? "No encuentro un horario" : "¿Quién dicta la charla del jueves?");

  return (
    <>
      <StepHeading
        step="Paso 3 · Sin dato / Error"
        title="Cuando no hay respuesta"
        hint="Dos estados distintos: el asistente no tiene el dato, o no logró consultar las fuentes."
      />

      <div className="mb-4 inline-flex gap-1 rounded-lg bg-secondary p-1">
        <Link
          to="/sin-dato"
          search={q ? { q } : {}}
          className={`${tab} ${isError ? "" : tabActive}`}
          aria-current={isError ? undefined : "true"}
        >
          Sin dato
        </Link>
        <Link
          to="/sin-dato"
          search={q ? { q, estado: "error" } : { estado: "error" }}
          className={`${tab} ${isError ? tabActive : ""}`}
          aria-current={isError ? "true" : undefined}
        >
          Error del sistema
        </Link>
      </div>

      <Conversation>
        <CoderMessage>{question}</CoderMessage>

        {isError ? (
          <div
            role="alert"
            className="rounded-xl border border-destructive/40 bg-danger-soft p-4 sm:p-5"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-destructive">
              Error de conexión
            </p>
            <h2 className="mt-1 text-lg font-semibold text-foreground">
              No pudimos conectar con las fuentes del clan
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              No es tu culpa ni la de tu pregunta. Intenta de nuevo en un momento o escríbele al TL.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/sin-dato" search={q ? { q } : {}} className={buttonPrimary}>
                Reintentar
              </Link>
              <Link to="/tl" search={{ duda: question }} className={buttonGhost}>
                Consultar con el TL
              </Link>
            </div>
          </div>
        ) : (
          <AssistantMessage>
            <p className="font-medium">No encuentro eso en la información del clan.</p>
            <p className="mt-1 text-muted-foreground">
              Prefiero no inventar. El TL puede darte el dato correcto.
            </p>
            <div className="mt-3">
              <Link to="/tl" search={{ duda: question }} className={buttonPrimary}>
                Consultar con el TL
              </Link>
            </div>
          </AssistantMessage>
        )}
      </Conversation>
      <QueryBar />
    </>
  );
}
