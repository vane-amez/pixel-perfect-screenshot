import { Link, useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";

const steps = [
  { to: "/", label: "1. Vacío / Consulta" },
  { to: "/cargando", label: "2. Cargando" },
  { to: "/respuesta", label: "3. Respuesta y fuente" },
  { to: "/sin-dato", label: "4. Sin dato / Error" },
  { to: "/fuera-de-alcance", label: "5. Fuera de alcance" },
  { to: "/tl", label: "6. Salida al TL" },
] as const;

export const LIMITS_NOTICE =
  "Respondo solo con información oficial de los TL y Moodle. Puedo equivocarme y no reemplazo al TL en notas, prórrogas ni excepciones.";

export function AppShell({ children }: { children: ReactNode }) {
  const onPassport = useLocation({ select: (location) => location.pathname === "/pasaporte" });
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-md bg-primary font-mono text-sm font-medium text-accent"
            >
              {">_"}
            </span>
            <span className="truncate font-display text-lg font-semibold text-foreground">
              Asistente Van Rossum
            </span>
          </Link>

          <nav aria-label="Vistas" className="flex items-center gap-1 text-sm font-medium">
            <Link
              to="/"
              aria-current={onPassport ? undefined : "true"}
              className={`rounded-md px-3 py-1.5 transition-colors hover:text-foreground ${
                onPassport ? "text-muted-foreground" : "bg-secondary text-foreground"
              }`}
            >
              Probar Asistente
            </Link>
            <Link
              to="/pasaporte"
              className="rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              Pasaporte
            </Link>
          </nav>

          <Link
            to="/tl"
            className="ml-auto inline-flex shrink-0 items-center rounded-md bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground shadow-card transition-transform hover:-translate-y-px focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            Hablar con el TL
          </Link>
        </div>

        <div className="border-t border-border bg-primary text-primary-foreground">
          <nav
            aria-label="Flujo de prueba"
            className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-4 py-2 font-mono text-xs"
          >
            <span className="shrink-0 pr-2 uppercase tracking-wider opacity-70">
              Flujo de prueba:
            </span>
            {steps.map((step) => (
              <Link
                key={step.to}
                to={step.to}
                activeOptions={{ exact: true, includeSearch: false }}
                className="shrink-0 rounded px-2.5 py-1.5 whitespace-nowrap transition-colors hover:bg-primary-foreground/15"
                activeProps={{
                  className: "bg-accent text-accent-foreground hover:bg-accent",
                }}
              >
                {step.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div role="note" className="border-b border-warning-border bg-warning text-warning-foreground">
        <p className="mx-auto max-w-5xl px-4 py-2.5 text-sm">
          <span className="mr-2 font-mono text-xs font-medium uppercase tracking-wider">
            Límites
          </span>
          {LIMITS_NOTICE}
        </p>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:py-10">{children}</main>
    </div>
  );
}
