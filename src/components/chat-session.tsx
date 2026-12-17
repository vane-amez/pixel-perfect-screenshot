import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { completeChat } from "@/lib/chat.functions";
import {
  messageSchema,
  redactSensitive,
  safeHistory,
  STORAGE_KEY,
  type ChatMessage,
} from "@/lib/chat";

const ChatContext = createContext<{
  messages: ChatMessage[];
  pending: boolean;
  error: boolean;
  ready: boolean;
  send: (text: string) => void;
  retry: () => void;
} | null>(null);

export function ChatSession({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const busy = useRef(false);
  const complete = useServerFn(completeChat);
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      const parsed = messageSchema.array().safeParse(stored);
      if (parsed.success) setMessages(safeHistory(parsed.data));
    } catch {
      /* Storage can be unavailable; the current tab still works. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* Keep history in memory if storage is blocked. */
    }
  }, [messages, ready]);

  async function run(history: ChatMessage[]) {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setError(false);
    try {
      const result = await complete({ data: { messages: history.slice(-39) } });
      if (result.ok) setMessages([...history, { role: "assistant", content: result.content }]);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      busy.current = false;
      setPending(false);
    }
  }
  function send(text: string) {
    if (!ready || busy.current || !text.trim()) return;
    const history = [...messages, { role: "user" as const, content: redactSensitive(text.trim()) }];
    setMessages(history);
    void run(history);
  }
  function retry() {
    if (messages.at(-1)?.role === "user") void run(messages);
  }
  return (
    <ChatContext value={{ messages, pending, error, ready, send, retry }}>{children}</ChatContext>
  );
}

export function useChatSession() {
  const value = useContext(ChatContext);
  if (!value) throw new Error("ChatSession missing");
  return value;
}
