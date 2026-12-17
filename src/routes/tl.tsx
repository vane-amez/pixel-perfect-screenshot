import { createFileRoute, Link } from "@tanstack/react-router";

import { buttonGhost, StepHeading } from "@/components/assistant";
import { pageHead, readText } from "@/lib/page-head";

const TL_CONTACT = {
  name: "Robinson Cortés · Team Leader del clan Van Rossum",
  channels: [
    { name: "Discord", detail: "Escríbele por el Discord del clan." },
    {
      name: "Correo",
      detail: "Escríbele a su correo.",
      email: "robinson.cortes@riwi.io",
    },
    { name: "En persona", detail: "Háblale directamente durante el entrenamiento." },
  ],
};

export const Route = createFileRoute("/tl")({
  validateSearch: (search: Record<string, unknown>): { duda?: string } => {
    const duda = readText(search, "duda");
    return duda ? { duda } : {};
  },
  head: () =>
    pageHead(
      "Salida al TL",
      "Derivación a una persona: resumen de la duda del coder y canales para contactar al Team Leader.",
    ),
  component: SalidaTl,
});

function SalidaTl() {
  const { duda } = Route.useSearch();

  return (
    <>
      <StepHeading
        step="Paso 6 · Salida al TL"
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
          <ul className="mt-3 space-y-2">
            {TL_CONTACT.channels.map((channel) => (
              <li
                key={channel.name}
                className="rounded-lg border-l-4 border-accent bg-muted px-4 py-2.5 text-sm"
              >
                <p className="font-semibold text-foreground">{channel.name}</p>
                <p className="text-muted-foreground">{channel.detail}</p>
                {channel.email ? (
                  <a
                    href={`mailto:${channel.email}`}
                    className="mt-0.5 inline-block font-medium break-all text-primary underline underline-offset-2 hover:no-underline"
                  >
                    {channel.email}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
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
