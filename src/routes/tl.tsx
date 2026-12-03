import { createFileRoute, Link } from "@tanstack/react-router";

import { buttonGhost, buttonPrimary, StepHeading } from "@/components/assistant";
import { pageHead, readText } from "@/lib/page-head";

// Provisional contact: replace with the clan's real TL channel.
const TL_CONTACT = {
  name: "Team Leader del clan Van Rossum",
  channel: "Canal #van-rossum-tl",
  href: "mailto:tl.vanrossum@example.com",
  hours: "Lunes a viernes, en horario de clase",
};

export const Route = createFileRoute("/tl")({
  validateSearch: (search: Record<string, unknown>): { duda?: string } => {
    const duda = readText(search, "duda");
    return duda ? { duda } : {};
  },
  head: () =>
    pageHead(
      "Salida al TL",
      "Derivación a una persona: resumen de la duda del coder y canal de contacto del Team Leader.",
    ),
  component: SalidaTl,
});

function SalidaTl() {
  const { duda } = Route.useSearch();

  return (
    <>
      <StepHeading
        step="Paso 5 · Salida al TL"
        title="Te paso con una persona"
        hint="El asistente se hace a un lado y deja tu duda lista para el Team Leader."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Resumen de tu duda
          </h2>
          <dl className="mt-3 space-y-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Duda del coder</dt>
              <dd className="mt-0.5 text-base font-medium text-foreground">
                {duda ?? "Aún no has hecho una consulta. Cuéntale al TL qué necesitas."}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Clan</dt>
              <dd className="mt-0.5 text-foreground">Van Rossum</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Por qué se deriva</dt>
              <dd className="mt-0.5 text-foreground">
                El asistente no tiene el dato o la decisión le corresponde al TL.
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Contacto del Team Leader
          </h2>
          <p className="mt-3 text-base font-medium text-foreground">{TL_CONTACT.name}</p>
          <p className="mt-1 text-sm text-foreground">{TL_CONTACT.channel}</p>
          <p className="mt-1 text-sm text-muted-foreground">{TL_CONTACT.hours}</p>
          <a href={TL_CONTACT.href} className={`${buttonPrimary} mt-4`}>
            Escribir al TL
          </a>
        </section>
      </div>

      <div className="mt-6">
        <Link to="/" className={buttonGhost}>
          Volver al asistente
        </Link>
      </div>
    </>
  );
}
