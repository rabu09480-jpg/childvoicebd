# ChildVoice interface

The visual refinements use the existing React components, public routes, CMS records, and IndexedDB schema. No data migration or reset is needed.

## Brand and typography

- `src/index.css` defines the shared Tailwind theme. The logo cyan is `#0aa5df` and the navy is `#073d70`. The darker cyan `#007bad` gives small white button labels sufficient contrast.
- The existing Manrope typeface is self-hosted. Lora italic is reserved for the hero's voice emphasis and editorial quotations. Font licenses are in `public/fonts/`.
- Uploaded organisation logos take precedence over the built-in vector wordmark.

## Shared presentation

- `src/styles/editorial.css` contains responsive editorial layouts, navigation, surfaces, and interaction states.
- `src/components/ui.tsx`, `cards.tsx`, and `forms.tsx` provide reusable public and CMS components.
- `src/pages/Home.tsx` centers the hero as a single group. Both headline lines, the supporting copy, and the photograph still use Website Settings. Edited headlines work without the default typographic emphasis.
- The introduction tabs expose the existing story, mission, vision, and values. Arrow keys, Home, and End navigate between them.

## Photography

Optimized copies of the existing demonstration photographs are in `public/images/`. Original sources are listed in `public/images/credits.txt`. Only the exact bundled stock URLs use these local copies; custom URLs and CMS uploads continue to render normally.