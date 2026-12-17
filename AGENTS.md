<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Each state of the prototype flow is its own route file, linked with `<Link>`; the header, test-flow bar and limits banner live in `src/components/app-shell.tsx`, rendered from `__root.tsx`. Why: other teams must reach every state by URL and the banner and TL button must show everywhere.
- Live chat uses `ChatSession` with browser-only history and a server function calling OpenRouter with the user-owned secret; redaction runs before RPC and again server-side. Why: conversations remain isolated and credentials never reach the browser.
- `src/lib/classify.ts` remains the classifier for prototype examples, not the real model chat. Why: demo states stay reachable independently of the live conversation.
- Sourced answers live in `src/lib/answers.ts`, keyed by the `TopicId` that `matchTopic` in `src/lib/classify.ts` returns; `/respuesta` picks one through the `tema` search param. Why: adding a topic is one pattern plus one entry, and every answer stays reachable by URL.
