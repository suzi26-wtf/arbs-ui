# ARBS UI

Unified UI Kit merging **Glass HUD Kit** (vanilla HTML/CSS/JS), **Untitled UI React**, and **shadcn/ui** into one cohesive component system.

## Structure

- `index.html`, `css/kit.css`, `js/kit.js`, `assets/` — Vanilla Glass HUD Kit + mounted React showcase.
- `src/components/ui/` — Merged React 19 + Tailwind CSS v4 components (`Button`, `Card`, `Badge`, `Input`, `Textarea`, `Switch`, `Checkbox`, `RadioGroup`, `Progress`, `Slider`, `Spinner`, `Skeleton`, `Tabs`, `Dialog`, `Select`, `DropdownMenu`, `Tooltip`, `Avatar`, `ToastProvider`/`useToast`, `Table`, `Pagination`).
- `src/styles/arbs-ui.css` — Unified CSS tokens and utility classes.
- `src/index.ts` — Library barrel export.

Every merged component supports `kit="hud" | "untitled" | "shadcn"` so you can switch visual styles seamlessly.

## Scripts

```bash
npm install
npm run dev        # Start interactive showcase (Vanilla HUD + React)
npm run build      # Typecheck + build showcase app
npm run build:lib  # Build ESM + UMD React library bundle (dist/arbs-ui.*.js)
npm run build:all  # Build both app and library bundle
```
