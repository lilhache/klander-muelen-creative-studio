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

## Website import
- Pages not yet redesigned keep imported markup and interactive state in their route and retain the captured CSS; this preserves source structure and selector compatibility.
- Load the original Guestplan booking service once in the shared root; captured reservation markup cannot perform live reservations.
- Keep repaired parallax panels in normal source order; captured fixed coordinates otherwise cover unrelated page sections.
- Contact's opening photo uses ParallaxImage without captured image-layer classes so import repairs do not suppress its scroll transform.
- Phone, WhatsApp and map links come from `src/lib/contact-links.ts`; one source keeps every contact action on the same number.
- Open the booking popup only through `openBooking()` in `src/lib/booking.ts`; Guestplan loads with `open: false` so it never appears uninvited.
- Scope historical design adoption to header/footer selectors in the global stylesheet; keep captured content styles and import tokens intact so untouched pages retain their appearance.

## Redesigned pages
- A redesigned page loads no captured CSS: its route only assembles `SiteHeader`/`SiteFooter` from `src/components/site` and section components from `src/components/<page>/`, styled with Tailwind and `--heritage-*` tokens; captured selectors would fight the new design.
- Buttons and small uppercase subtitles use the `heritage-btn-primary`, `heritage-btn-secondary` and `heritage-eyebrow` utilities from `src/styles.css`; one definition keeps hover and focus states identical.
- Scroll-driven photos use `ParallaxImage` with the limits in `src/lib/parallax.ts`; it stays still on phones and with reduced motion. Section photos get their frame, hover zoom and reveal scale from `Photo` (`data-photo-frame`); one frame keeps every photo effect identical.
- Scroll-in fades use `useReveal` from `src/hooks/useReveal.ts` with the `[data-reveal]` styles in `src/styles.css`; content stays visible without script, on first screen and with reduced motion.
- Small photo frames call `useReveal(true)` for independent mobile entrances at 20% above the viewport bottom; mobile CSS reveals the frame and settles inner zoom without hover or shadows, preserving desktop effects.
- Home sections live in `src/components/home` and are styled by the scoped `src/styles/pages/home.css` (`#page .home-*`); Home loads no captured CSS, only `import-repairs.css` for the shared `LocationContact` markup.
- Every page uses `SiteHeader`; pass `overlay` only where the page opens with a full-screen photo. Pages that still load captured CSS depend on the `#page > header[data-clear]` block in `import-repairs.css`, which restores what captured element rules override.
- Home's side dots read their sections from `homeContent.sectionNav`; a new home section gets its dot by adding its id there.
- Home and reservations share `LocationContact` for the map and contact actions; preserve its reservation markup and scope home styling to `.home-location` so reservations keep their appearance.
- Menu anchors (`/menu#<category id>`, group aliases such as `#hoofdgerechten`) resolve through `src/lib/menu-anchors.ts`; the accordion, the category row and deep links share one rule.
- All site photos and logos live in `src/data/images.ts`; each entry owns its path, Dutch alt text and placeholder status so replacing a photo is a one-line data edit. Shared link targets live in `src/lib/site-links.ts`.
- Home's provisional gallery reads `placeholderImages` and its caption from home data; keep temporary image labeling separate from image alt text for translation.
- Put `leading-*` after an arbitrary `text-[...]` size inside `cn()`; tailwind-merge drops a line height that precedes a font size.

## Content and translation
- Every visitor-facing string (copy, button labels, alt, aria-label, head metadata, error and status messages) lives in `src/data/<section>.ts` with an English mirror `<section>.en.ts`; `src/data/content.ts` types the mirror against the Dutch file so a missing key fails the typecheck.
- Components read texts, navigation links and images only through `useContent()` (`src/hooks/useContent.ts`), never by importing a data file; the language comes from the address, so server and browser render the same text.
- English pages live under `/en` with the same page names (`src/lib/locale.ts` holds every address); each route file only sets head tags and renders a page component from `src/components/pages`, so both languages share one page body.
- Menu dishes and image alt texts are translated through Dutch-to-English tables (`menu.en.ts`, `images.en.ts`); prices, order and paths exist once, and `src/test/translations.test.ts` fails on an untranslated entry.
- Shared texts come from `src/data/site.ts`, navigation labels from `src/data/navigation.ts`, opening hours from `src/data/opening-hours.ts`; one source avoids translating the same text per page.
- Language-independent values (phone, e-mail, address, coordinates) stay in `src/lib/contact-links.ts`; dishes, prices, category notes and the official PDF references live in `src/data/menu.ts` (`menuCards`, `menuDocuments`); the PDF files sit in `public/menukaarten` at the owner's request, and the combined reader PDF there is rebuilt when either card changes; `src/lib/menu-data.ts` is only a two-column compatibility export kept for its test.
- Route head tags are built with `pageMeta()` from the page's data file; `src/test/content-files.test.ts` fails when text is written directly in markup.
