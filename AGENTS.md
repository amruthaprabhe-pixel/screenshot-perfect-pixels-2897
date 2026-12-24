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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- AI calls live in `src/lib/*.server.ts` and go through `runModel` in `src/lib/ai.server.ts`; server functions and API routes stay thin wrappers, so the website and the phone app share one implementation.
- Every AI feature has a non-AI fallback (rule baseline, calculators, built-in tips) and reports the failure reason to the screen: the brief requires a limited mode when AI is unavailable.
- Fraud risk shown to the user is the higher of the rule baseline (`src/lib/fraud-rules.ts`) and the AI's level: AI may raise risk, never lower it.
- All screen text comes from `src/lib/i18n.ts` (English, Hindi, Kannada); add a key in all three languages rather than hard-coding text.
- Budget numbers and learning progress are session-only by the user's choice (no sign-in); only language, level, theme and senior mode are kept in browser storage.
