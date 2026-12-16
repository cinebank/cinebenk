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

- Sign-up forms validate with the shared zod schemas in `src/lib/signups.ts` on both client and server. Why: one source of truth for field rules, covered by `src/test/signups.test.ts`.
- Form submissions are inserted server-side with the admin client in `src/lib/signups.server.ts`; the tables have no anon/authenticated grants. Why: visitors must never read submissions.
- The site is dark-only: brand tokens live in `:root` of `src/styles.css`; use `primary` for filled surfaces and large red headline words, `primary-glow` for small red text. Why: small text needs the lighter red for contrast.
- The landing page is one scrolling page: each section is a `.cb-slide` in `src/routes/index.tsx`, styled by the `cb-*` classes in the `@layer components` block of `src/styles.css`; no page-level scroll snapping or slide controls (the filmmaker dashboard section, sign-in plus workspace screens, is the one horizontal `.cb-slider`). Why: the owner replaced the slide-deck layout with a scrolling landing layout but kept its content and brand tokens.
- The curated-collection films live in `src/data/films.ts`; poster pointers go in `src/assets/posters/`, and a film without a poster renders the placeholder card. Why: the owner adds posters over time without touching the page layout.
