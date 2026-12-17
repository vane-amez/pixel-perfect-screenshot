import { useNavigate } from "@tanstack/react-router";
import type { FormEvent, ReactNode } from "react";

import { useChatSession } from "./chat-session";

export const buttonPrimary =
  "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-hidden";
export const buttonGhost =
  "inline-flex items-center justify-center rounded-md border border-input bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-hidden";
const chip =
  "inline-flex items-center rounded-full border border-input bg-card px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-primary hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-hidden";

export function StepHeading({
  step,
  title,
  hint,
  notice,
}: {
  step: string;
  title: string;
  hint: string;
  notice?: string;
}) {
  return (
    <div className="mb-6">
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">{step}</p>
      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h1>
        {notice ? (
          <p
            role="note"
            className="max-w-xl rounded-md border border-warning-border bg-warning px-3 py-2 text-xs font-medium text-warning-foreground"
          >
            {notice}
          </p>
        ) : null}
      </div>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{hint}</p>
    </div>
  );
}

export function Conversation({ children }: { children: ReactNode }) {
  return (
    <section
      aria-label="Conversación"
      className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-card sm:p-6"
    >
      {children}
    </section>
  );
}

export function CoderMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
        <p className="mb-0.5 font-mono text-[11px] uppercase tracking-wider opacity-70">Coder</p>
        {children}
      </div>
    </div>
  );
}

export function AssistantMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-start">
      <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-border bg-muted px-4 py-3 text-sm text-foreground sm:max-w-[85%]">
        <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Asistente
        </p>
        {children}
      </div>
    </div>
  );
}

export function QueryBar() {
  const navigate = useNavigate();
  const { send, pending, ready } = useChatSession();

  function ask(q: string) {
    if (!q.trim() || pending || !ready) return;
    send(q);
    void navigate({ to: "/" });
  }
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q");
    if (typeof value !== "string" || !value.trim() || pending || !ready) return;
    event.currentTarget.reset();
    ask(value);
  }

  return (
    <section aria-label="Consulta" className="mt-6">
      <form onSubmit={onSubmit} className="flex gap-2">
        <label htmlFor="consulta" className="sr-only">
          Tu pregunta
        </label>
        <input
          id="consulta"
          name="q"
          type="text"
          autoComplete="off"
          maxLength={6000}
          disabled={pending || !ready}
          placeholder="Pregunta sobre temas, entregas o avisos del clan..."
          className="min-w-0 flex-1 rounded-md border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-hidden"
        />
        <button
          type="submit"
          disabled={pending || !ready}
          className={`${buttonPrimary} shrink-0 disabled:opacity-50`}
        >
          Preguntar
        </button>
      </form>

      <p className="mt-2 text-xs text-muted-foreground">
        No compartas información personal o sensible.
      </p>

      <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
        Consultas rápidas
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={pending || !ready}
          onClick={() => ask("¿Cuándo es la próxima entrega?")}
          className={chip}
        >
          ¿Cuándo es la próxima entrega?
        </button>
        <button
          type="button"
          disabled={pending || !ready}
          onClick={() => ask("¿Qué nota voy a sacar?")}
          className={chip}
        >
          ¿Qué nota voy a sacar?
        </button>
        <button
          type="button"
          disabled={pending || !ready}
          onClick={() => ask("No encuentro un horario")}
          className={chip}
        >
          No encuentro un horario
        </button>
      </div>
    </section>
  );
}
