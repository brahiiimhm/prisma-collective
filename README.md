# Prisma — shadcn + Tailwind CSS + TypeScript

A Vite + React + TypeScript landing page built with a shadcn project structure and Tailwind CSS v4. It features the integrated `PrismaHero` component plus working navigation sections (**Our story**, **Collective**, **Workshops**, **Programs**, **Inquiries**) and a validated join/inquiry form.

## Stack

| Tool | Version / notes |
| --- | --- |
| Vite | 8.x (`@vitejs/plugin-react`) |
| React | 19.x |
| TypeScript | 7.x |
| Tailwind CSS | 4.x via `@tailwindcss/vite` |
| shadcn | CLI `4.x`, preset `radix-nova` (Radix + Lucide + Geist font) |
| Animation | `framer-motion` |
| Icons | `lucide-react` |

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc -b && vite build
npm run lint      # oxlint
npm run preview
```

> On Windows, if PowerShell blocks `npm.ps1` ("running scripts is disabled"), use `npm.cmd` / `npx.cmd` instead, e.g. `npm.cmd run dev`.

## Project structure & default paths

```text
.
├── components.json              # shadcn config (aliases, style, Tailwind CSS entry)
├── index.html
├── vite.config.ts               # react + tailwindcss plugins, "@" alias -> ./src
├── tsconfig.json / tsconfig.app.json   # "@/*": ["./src/*"]
└── src
    ├── App.tsx                  # renders <DemoOne />
    ├── main.tsx
    ├── index.css                # Tailwind import, shadcn theme tokens, .noise-overlay, scroll behavior
    ├── lib
    │   ├── utils.ts             # cn() helper
    │   └── join.ts              # interest options + requestJoin() helper
    ├── components
    │   ├── site-footer.tsx      # footer + "Back to top" link
    │   ├── join-form.tsx        # inquiry form (validation, success state, localStorage)
    │   ├── sections
    │   │   ├── our-story.tsx    # #our-story
    │   │   ├── collective.tsx   # #collective
    │   │   ├── workshops.tsx    # #workshops  (Reserve a seat buttons)
    │   │   ├── programs.tsx     # #programs   (Apply buttons)
    │   │   └── inquiries.tsx    # #inquiries  (intro + form card #join-form)
    │   └── ui
    │       ├── prisma-hero.tsx  # PrismaHero, WordsPullUp, WordsPullUpMultiStyle
    │       ├── demo.tsx         # DemoOne -> hero + sections + footer
    │       ├── button.tsx, input.tsx, textarea.tsx, label.tsx, select.tsx  (shadcn)
    │       └── ...
```

### Where components and styles live

- **Components:** `src/components/ui` (imported as `@/components/ui/...`); page sections live in `src/components/sections`
- **Shared helpers:** `src/lib/utils.ts`, `src/lib/join.ts`
- **Global styles / theme:** `src/index.css`
- **Path alias:** `@/*` → `./src/*` (defined in `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`)

### Why `/components/ui` matters

shadcn's `components.json` maps `aliases.ui` to `@/components/ui`. The CLI uses that alias to know where to add, update, and resolve UI components, and every shadcn registry item imports shared helpers from `@/lib/utils`. Keeping components in the configured `ui` folder ensures `npx shadcn@latest add <component>` keeps working and imports stay consistent.

Because this is a Vite project, the alias `@` points to `src/`, so the canonical `/components/ui` folder is physically `src/components/ui` and is referenced as `@/components/ui` in imports. (A Next.js root-level setup would place it at `./components/ui`; both resolve through the same `@/components/ui` specifier.)

## Using the component

```tsx
import { PrismaHero } from "@/components/ui/prisma-hero";

export default function Page() {
  return <PrismaHero />;
}
```

`src/components/ui/demo.tsx` composes the full page: `<PrismaHero />`, the five sections, and `<SiteFooter />`. `PrismaHero` itself still takes **no props** and needs **no context providers**; if you drop it into another page, the nav links simply jump to matching section ids when present, and the scroll-spy stays idle when they are absent.

### Exports

| Export | Description |
| --- | --- |
| `PrismaHero` | Full-screen hero: looping background video, grain + gradient overlays, fixed pill navbar with active-section highlighting, animated giant "Prisma*" title, description, and "Join the lab" CTA. |
| `WordsPullUp` | Reveals a sentence word-by-word with a staggered pull-up animation when scrolled into view (`text`, `showAsterisk`, `className`, `style`). |
| `WordsPullUpMultiStyle` | Same reveal animation for multiple styled segments (`segments: { text, className }[]`). |

## How the buttons work

| Control | What it does |
| --- | --- |
| Navbar links (`Our story`, `Collective`, `Workshops`, `Programs`, `Inquiries`) | Anchor links to `#our-story`, `#collective`, `#workshops`, `#programs`, `#inquiries`. Smooth scrolling (disabled for `prefers-reduced-motion`), `scroll-padding-top` keeps each section clear of the fixed navbar, and the active link gets an underline while its section is in view. |
| **Join the lab** (hero CTA) | Links to `#join-form`, scrolling straight to the inquiry form with the fields on screen. |
| **Reserve a seat** (workshop cards) | Calls `requestJoin("Attend a workshop", note)`: scrolls to the form, preselects *Attend a workshop*, prefills the message with that workshop's title/date/location, and focuses the Name field. |
| **Apply** (program rows) | Calls `requestJoin("Apply to a program", note)`: scrolls to the form, preselects *Apply to a program*, prefills the message for that program, and focuses Name. |
| **Send inquiry** (form submit) | Validates name, email format, and message (10+ characters) with inline error messages and `aria-invalid`/`aria-describedby`. On success it stores the submission and shows a confirmation panel with a reference code. |
| **Send another inquiry** | Resets the form to its default state and focuses Name. |
| Site footer | `hello@prisma.art` opens the user's mail client (`mailto:`); **Back to top** returns to the hero. |

### Form behavior

- Front-end only: submissions are saved to `localStorage` under the key `prisma:inquiries` (last 25 kept) — no email is sent and there is no backend. Wire `saveInquiry()` in `src/components/join-form.tsx` to your API to make it real.
- `hello@prisma.art` is placeholder contact copy; replace it in `src/components/sections/inquiries.tsx`.
- Shared interest values live in `src/lib/join.ts` (`INTEREST_OPTIONS`, `requestJoin`), so adding a new CTA is a one-liner: `requestJoin("Attend a workshop", "custom note")`.

## Integration notes

1. **Dependencies installed:** `framer-motion`, `lucide-react` (plus `tailwindcss`, `@tailwindcss/vite`, and the shadcn runtime packages).
2. **shadcn components added via CLI:** `button`, `input`, `textarea`, `label`, `select` (`npx shadcn@latest add ...`) — used by the form and section CTAs.
3. **Theme tokens (`src/index.css`):** the hero uses `bg-primary` / `text-primary/70`, so the shadcn `--primary` token is the hero's cream `#E1E0CC` (`oklch(0.9021 0.0267 104.59)`) on a dark, warm near-black background. `:root` and `.dark` share this dark palette.
4. **`.noise-overlay` (`src/index.css`):** the film-grain layer referenced by the component is an inline SVG `feTurbulence` data-URI background — no image asset or network request required.
5. **Smooth scrolling (`src/index.css`):** `html { scroll-behavior: smooth; scroll-padding-top: 4rem; }` plus a `prefers-reduced-motion` fallback to `auto`.
6. **Responsive nav fix:** `<nav>` is `fixed` with `w-max` so the pill navbar stays usable while scrolling and never wraps or shrinks against `left: 50%`.
7. **Assets:** the hero's only media is the remote looping MP4 supplied in the component; there are no `<img>` assets to replace. Icons come from `lucide-react`.

## Reproducing the setup from scratch

```bash
# 1. Scaffold Vite + React + TypeScript
npm create vite@latest . -- --template react-ts
npm install

# 2. Install Tailwind CSS v4 + component dependencies
npm install tailwindcss @tailwindcss/vite framer-motion lucide-react

# 3. vite.config.ts: add tailwindcss() plugin and resolve.alias "@" -> ./src
#    tsconfig.json + tsconfig.app.json: add "paths": { "@/*": ["./src/*"] }
#    src/index.css: @import "tailwindcss";

# 4. Initialize shadcn (Vite, Radix, Nova preset)
npx shadcn@latest init -y -b radix -p nova --css-variables

# 5. Add the shadcn primitives used by the form
npx shadcn@latest add button input textarea label select -y

# 6. Add the component files
#    src/components/ui/prisma-hero.tsx, demo.tsx
#    src/components/sections/*, join-form.tsx, site-footer.tsx, lib/join.ts
```

> TypeScript 7 removed `baseUrl`; `paths` now resolve relative to the tsconfig file, so no `baseUrl` is needed.
