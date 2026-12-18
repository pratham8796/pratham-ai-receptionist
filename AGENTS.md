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

## Chat integration
- Mount the official n8n chat once in the root layout; dynamically import it inside an effect and unmount on cleanup to keep browser-only Vue code out of SSR.
- Keep the public chat endpoint in src/lib/chat-config.ts and disable sending for non-production webhook URLs so visitor messages are not posted to a service homepage.
- Scope n8n theme overrides to #pratham-ai-chat and reuse website color tokens to avoid affecting the page design.

## Contact form
- Validate contact submissions with the shared Zod schema on both sides and send through a server function to the fixed public webhook, preventing arbitrary destination requests and browser CORS failures.
- Show contact success only after an HTTP success from n8n; do not retry automatically because submissions can trigger real workflows.

## Voice demo
- Use the official Vapi browser SDK through a lazy import inside the start-call action so browser audio code stays out of SSR; the public key and assistant ID belong in src/lib/vapi-call.ts.
- Keep one shared call state for both demo buttons, transition to active only on Vapi's call-start event, and release the SDK and microphone on hangup and unmount.
- Keep the `events` alias in vite.config.ts: the Vapi SDK requires Node's `events`, and without the alias the browser build swaps in an empty stub and the SDK crashes on load.

## Page structure
- Home page sections live as components in src/components/site, with their rules (calculator maths, plans, UPI details, payment schema) in src/lib so they stay testable.
- Payment confirmations (UTR) reuse the lead webhook helper in src/lib/contact.server.ts so every visitor submission goes through one fixed destination.
