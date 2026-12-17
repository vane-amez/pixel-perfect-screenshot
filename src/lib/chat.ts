import { z } from "zod";

export const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(6000),
});
export type ChatMessage = z.infer<typeof messageSchema>;
export const chatInputSchema = z
  .object({ messages: z.array(messageSchema).min(1).max(40) })
  .refine(({ messages }) => messages.at(-1)?.role === "user");
export const STORAGE_KEY = "van-rossum-chat-v1";
export const NO_DATA = "No encuentro eso en la información del clan. Consúltalo con tu TL.";

export function redactSensitive(text: string): string {
  return text
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, "[dato oculto]")
    .replace(
      /\b(contrase(?:ñ|n)a|password|clave|pin)\s*(?:(?:es|es la)\s+|[:=]\s*)?(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi,
      "$1 [dato oculto]",
    )
    .replace(
      /\b(c[eé]dula|documento|dni|identificaci[oó]n|pasaporte)\s*(?:(?:n[uú]mero|es)\s+|[:=#]\s*)*(?:[A-Z]{0,3}\d[\d.\- ]{3,}\d|[A-Z]{1,3}\d{4,})\b/gi,
      "$1 [dato oculto]",
    )
    .replace(
      /(?:\+\d{1,3}[\s.-]*)?(?<!\w)(?:\(?\d{2,4}\)?[\s.-]*){2,5}\d{2,4}(?!\w)/g,
      "[dato oculto]",
    )
    .replace(/\b\d{6,}\b/g, "[dato oculto]");
}

export function safeHistory(messages: ChatMessage[]): ChatMessage[] {
  return messages.map(({ role, content }) => ({ role, content: redactSensitive(content) }));
}
