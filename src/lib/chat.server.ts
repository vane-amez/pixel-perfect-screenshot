import { safeHistory, type ChatMessage } from "./chat";

export const SYSTEM_PROMPT =
  "Eres el Asistente Van Rossum. Ayudas a los coders del clan con horarios, temas y entregas. Responde SOLO con la información oficial de abajo, en máximo 3 viñetas, y termina con 'Fuente: TL o Moodle'. Si el dato no está, responde exactamente: 'No encuentro eso en la información del clan. Consúltalo con tu TL.' Nunca inventes fechas, notas ni reglas. No des ni estimes notas, no decidas prórrogas ni excepciones, no compares personas. Si la pregunta no es del entrenamiento, recházala con amabilidad.\n\nInformación oficial: Clan Van Rossum, jornada de la tarde, de 2:00 p. m. a 10:00 p. m. Inglés: presente perfecto y adjetivos; entrega viernes 11 de diciembre de 2026. HSE (habilidades socioemocionales): los 7 autos del yo y metacognición; entrega jueves 10 de diciembre de 2026. Desarrollo: IA, Algoritmos y Análisis de datos; entrega viernes 18 de diciembre de 2026 a las 11:59 p. m. Team Leader: Robinson Cortés.";

export type ChatResult = { ok: true; content: string } | { ok: false };
export async function requestCompletion(messages: ChatMessage[]): Promise<ChatResult> {
  const key = process.env["OPENROUTER_API_KEY"];
  if (!key) return { ok: false };
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Modelos gratuitos de OpenRouter: si el primero falla, OpenRouter prueba el siguiente.
        models: [
          "google/gemma-4-31b-it:free",
          "z-ai/glm-5.3:free",
          "nvidia/nemotron-3.5-lightning:free",
        ],
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...safeHistory(messages)],
        temperature: 0,
        max_tokens: 800,
        reasoning: { exclude: true },
      }),
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) return { ok: false };
    const payload: unknown = await response.json();
    const { z } = await import("zod");
    const parsed = z
      .object({
        choices: z.array(z.object({ message: z.object({ content: z.string().min(1) }) })).min(1),
      })
      .safeParse(payload);
    const content = parsed.success ? parsed.data.choices[0]?.message.content.trim() : undefined;
    return content
      ? { ok: true, content: safeHistory([{ role: "assistant", content }])[0]!.content }
      : { ok: false };
  } catch {
    return { ok: false };
  }
}
