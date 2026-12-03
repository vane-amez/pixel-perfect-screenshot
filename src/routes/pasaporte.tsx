import { createFileRoute, Link } from "@tanstack/react-router";

import { buttonPrimary, StepHeading } from "@/components/assistant";
import { LIMITS_NOTICE } from "@/components/app-shell";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/pasaporte")({
  head: () =>
    pageHead(
      "Pasaporte",
      "Pasaporte del prototipo Asistente Van Rossum: para quién es, qué resuelve, fuentes y límites.",
    ),
  component: Pasaporte,
});

const fields = [
  { label: "Nombre", value: "Asistente Van Rossum" },
  { label: "Para quién", value: "Coders del clan Van Rossum." },
  {
    label: "Qué resuelve",
    value: "Dudas sobre temas, entregas y avisos del clan, con respuestas cortas y su fuente.",
  },
  { label: "Fuentes", value: "Información oficial de los TL y Moodle." },
  { label: "Límites", value: LIMITS_NOTICE },
  {
    label: "Fuera de alcance",
    value: "Calificaciones, prórrogas, excepciones y cualquier decisión que tome el TL.",
  },
  {
    label: "Salida a una persona",
    value: "Botón \"Hablar con el TL\" siempre visible, con el resumen de la duda del coder.",
  },
];

function Pasaporte() {
  return (
    <>
      <StepHeading
        step="Paso 6 · Pasaporte"
        title="Pasaporte del prototipo"
        hint="La ficha del asistente: qué es, a quién sirve y hasta dónde llega."
      />

      <dl className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
        {fields.map((field) => (
          <div
            key={field.label}
            className="grid gap-1 border-b border-border px-5 py-4 last:border-b-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground sm:pt-0.5">
              {field.label}
            </dt>
            <dd className="text-sm text-foreground">{field.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <Link to="/" className={buttonPrimary}>
          Probar Asistente
        </Link>
      </div>
    </>
  );
}
