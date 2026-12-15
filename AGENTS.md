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

- Scroll animations use the data-reveal / data-clip / data-parallax attributes handled by src/components/site/useReveal.ts (GSAP); keeps sections declarative.
- WhatsApp enquiry links come from whatsappLink() in src/lib/site.ts so product names are always included.

- Keep furniture images in public/images for portable external hosting; Lovable-only asset paths are not served by Vercel. Retain CDN pointers as recovery references.

- Keep homepage hero entrance zoom and scroll parallax on separate wrappers, scoped to the hero and gated by prefers-reduced-motion; avoids competing transforms and leaves other sections unchanged.
- Photo hover zoom uses a separate CSS wrapper while scroll zoom uses GSAP on the image with a single reversible timeline and the frame as trigger; prevents competing transforms and unstable scroll measurements.
