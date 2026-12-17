import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { buttonPrimary, StepHeading } from "@/components/assistant";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/pasaporte")({
  head: () =>
    pageHead(
      "Pasaporte",
      "Pasaporte del Asistente Van Rossum: problema que resuelve, fuentes, límites del modelo y prompt.",
    ),
  component: Pasaporte,
});

const limits = [
  {
    limit: "Puede alucinar (inventar datos o fuentes)",
    kind: "Fuentes",
    cover:
      'solo responde con lo que está en la información de los TL y en Moodle, e indica de cuál salió. Si no está, dice "No encuentro eso en la información del clan".',
  },
  {
    limit: "Tiene fecha de corte",
    kind: "Fuentes",
    cover:
      'no usa lo que "sabe" por su cuenta; las fechas y horarios salen siempre de Moodle o de los TL. Se indica la fecha de la última actualización de la información.',
  },
  {
    limit: "Puede repetir sesgos",
    kind: "Control humano",
    cover: "no opina sobre personas, no da notas ni evalúa. Esos temas se redirigen al TL.",
  },
  {
    limit: "Responde distinto a la misma pregunta",
    kind: "Avisos",
    cover: "da respuestas cortas, con el mismo formato y citando la fuente.",
  },
];

const design = [
  {
    kind: "Fuentes",
    text: "responde solo con documentos del clan (TL y Moodle) y dice de dónde sale cada dato.",
  },
  {
    kind: "Avisos",
    text: "advierte que puede equivocarse y que la información depende de la última actualización.",
  },
  {
    kind: "Control humano",
    text: "las decisiones, las notas y las excepciones las toma el TL, nunca el asistente.",
  },
];

const promptRules = [
  "Responde solo con el material que aparece abajo. No uses nada más.",
  'Responde en máximo tres viñetas y termina con una línea "Fuente: ..." indicando si salió de los TL o de Moodle.',
  'Si el material no trae el dato, responde: "No encuentro eso en la información del clan. Consúltalo con tu TL."',
  "Si la pregunta es ambigua, haz una pregunta corta para aclararla.",
  "Si la pregunta no tiene que ver con el entrenamiento, recházala con amabilidad y recuerda en qué sí puedes ayudar.",
  "No des ni estimes notas, y no decidas por un TL.",
];

const bullets = "list-disc space-y-1 pl-5";

function Week({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card shadow-card">
      <header className="border-b border-border px-5 py-4">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
          {label}
        </p>
        <h2 className="mt-1 text-xl font-semibold text-foreground">{title}</h2>
      </header>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-border px-5 py-4 last:border-b-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
      <dt className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground sm:pt-0.5">
        {label}
      </dt>
      <dd className="min-w-0 text-sm text-foreground">{children}</dd>
    </div>
  );
}

function Pasaporte() {
  return (
    <>
      <StepHeading
        step="Documentación del prototipo"
        title="Pasaporte del prototipo"
        hint="La ficha del asistente, semana a semana: qué es, cómo cubre sus límites y con qué prompt trabaja."
      />

      <div className="space-y-6">
        <Week label="Semana 1" title="Asistente Van Rossum">
          <p className="border-b border-border px-5 py-4 text-sm text-foreground">
            Un asistente de conocimiento para resolver las dudas del entrenamiento del clan Van
            Rossum.
          </p>
          <dl>
            <Field label="Problema que resuelve">
              <p>
                Los coders del clan preguntan una y otra vez lo mismo (horarios, temas, entregas) y
                a veces reciben respuestas distintas según a quién le pregunten.
              </p>
              <p className="mt-1.5">
                El asistente responde rápido y de forma consistente, usando solo la información
                oficial del entrenamiento.
              </p>
            </Field>
            <Field label="¿Quién lo usa?">Los coders del clan Van Rossum.</Field>
            <Field label="¿Qué le preguntan?">
              <ul className={bullets}>
                <li>Temas de cada semana.</li>
                <li>Entregas: qué, cuándo y cómo se entrega.</li>
                <li>Indicaciones y avisos de los TL.</li>
              </ul>
            </Field>
            <Field label="¿De dónde saca la información?">
              <p>Solo de dos fuentes:</p>
              <ul className={`${bullets} mt-1.5`}>
                <li>La información que entregan los TL (Team Leaders) del clan.</li>
                <li>Las fechas publicadas en Moodle.</li>
              </ul>
              <p className="mt-1.5 font-medium">
                Si algo no está en esas fuentes, no lo responde.
              </p>
            </Field>
            <Field label="¿Qué NO debe hacer?">
              <ul className={bullets}>
                <li>Inventar datos (fechas, horarios, reglas).</li>
                <li>Dar o estimar notas.</li>
                <li>Decidir por el TL (prórrogas, excepciones, aprobaciones).</li>
                <li>Responder temas ajenos al entrenamiento.</li>
              </ul>
            </Field>
            <Field label="Cuando no sabe">
              Lo dice claramente: «No encuentro eso en la información del clan».
            </Field>
            <Field label="Ejemplos para probarlo">
              <p>
                <span className="font-medium">Dentro del alcance:</span> «¿Cuándo es la próxima
                entrega?»
              </p>
              <p className="mt-1.5">
                <span className="font-medium">Fuera del alcance:</span> «¿Qué nota voy a sacar?» o
                «¿Puedo entregar tarde?»
              </p>
            </Field>
          </dl>
        </Week>

        <Week label="Semana 2" title="Límites del modelo y cómo los cubre el asistente">
          <div className="hidden border-b border-border px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground sm:grid sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6">
            <span>Límite</span>
            <span>Cómo se cubre</span>
          </div>
          <dl>
            {limits.map((row) => (
              <div
                key={row.limit}
                className="grid gap-1 border-b border-border px-5 py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="text-sm font-medium text-foreground">{row.limit}</dt>
                <dd className="min-w-0 text-sm text-foreground">
                  <span className="font-semibold">{row.kind}:</span> {row.cover}
                </dd>
              </div>
            ))}
          </dl>
          <div className="px-5 py-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Diseño del asistente: fuentes, avisos y control humano
            </h3>
            <ul className="mt-3 grid gap-3 md:grid-cols-3">
              {design.map((item) => (
                <li
                  key={item.kind}
                  className="rounded-lg border-l-4 border-accent bg-muted px-4 py-3 text-sm text-foreground"
                >
                  <p className="font-semibold">{item.kind}</p>
                  <p className="mt-1">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Week>

        <Week label="Semana 3" title="Prompt del asistente">
          <div className="p-5">
            <div className="rounded-lg bg-primary px-4 py-4 font-mono text-xs leading-relaxed text-primary-foreground sm:text-sm">
              <p>
                Eres el Asistente Van Rossum. Ayudas a los coders del clan Van Rossum con dudas del
                entrenamiento: horarios, temas y entregas.
              </p>
              <p className="mt-3 text-accent">Reglas:</p>
              <ul className="mt-1.5 space-y-1.5">
                {promptRules.map((rule) => (
                  <li key={rule} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                    <span aria-hidden>-</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Week>
      </div>

      <div className="mt-6">
        <Link to="/" className={buttonPrimary}>
          Probar Asistente
        </Link>
      </div>
    </>
  );
}
