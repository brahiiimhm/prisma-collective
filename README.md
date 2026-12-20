# Prisma — shadcn + Tailwind CSS + TypeScript

A Vite + React + TypeScript landing page built with a shadcn project structure and Tailwind CSS v4. It features the integrated `PrismaHero` component plus working navigation sections (**Our story**, **Collective**, **Workshops**, **Programs**, **FAQ**, **Inquiries**) and a validated join/inquiry form backed by a Supabase (Postgres) database, with a localStorage demo fallback.

## Stack

| Tool | Version / notes |
| --- | --- |
| Vite | 8.x (`@vitejs/plugin-react`) |
| React | 19.x |
| TypeScript | 7.x |
| Tailwind CSS | 4.x via `@tailwindcss/vite` |
| shadcn | CLI `4.x`, preset `radix-nova` (Radix + Lucide + Geist font) |
| Animation | `framer-motion`, `tw-animate-css` |
| Icons | `lucide-react` |
| Database | Supabase Postgres 17 (Data API + Row Level Security) via `@supabase/supabase-js` 2.120.1 (pinned) |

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
├── .env.example                 # VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY template
├── supabase
│   └── migrations
│       └── 20261219000000_create_inquiries.sql   # public.inquiries table + grants + RLS
└── src
    ├── App.tsx                  # renders <DemoOne />
    ├── main.tsx
    ├── index.css                # Tailwind import, shadcn theme tokens, .noise-overlay, scroll behavior
    ├── vite-env.d.ts            # types for the VITE_SUPABASE_* env vars
    ├── lib
    │   ├── utils.ts             # cn() helper
    │   ├── join.ts              # interest options + requestJoin() helper
    │   ├── supabase.ts          # browser Supabase client (null when env vars are missing)
    │   └── inquiries.ts         # saveInquiry(): insert into public.inquiries / localStorage demo fallback
    ├── components
    │   ├── site-footer.tsx      # 4-column footer (brand, Explore, Programs, Studios) + "Back to top"
    │   ├── join-form.tsx        # inquiry form (validation, submitting state, confirmation, retry on error)
    │   ├── sections
    │   │   ├── our-story.tsx    # #our-story  (principles + milestones timeline)
    │   │   ├── collective.tsx   # #collective (6 member cards + profile dialogs)
    │   │   ├── workshops.tsx    # #workshops  (cards + syllabus dialogs, Reserve a seat)
    │   │   ├── programs.tsx     # #programs   (rows + details dialogs, Apply / Apply for …)
    │   │   ├── faq.tsx          # #faq        (8-question accordion)
    │   │   └── inquiries.tsx    # #inquiries  (intro, next steps + form card #join-form)
    │   └── ui
    │       ├── prisma-hero.tsx  # PrismaHero, WordsPullUp, WordsPullUpMultiStyle
    │       ├── demo.tsx         # DemoOne -> hero + 6 sections + footer
    │       ├── dialog.tsx       # shadcn Dialog (profile / syllabus / program details)
    │       ├── accordion.tsx    # shadcn Accordion (FAQ)
    │       ├── button.tsx, input.tsx, textarea.tsx, label.tsx, select.tsx  (shadcn)
    │       └── ...
```

### Where components and styles live

- **Components:** `src/components/ui` (imported as `@/components/ui/...`); page sections live in `src/components/sections`
- **Shared helpers:** `src/lib/utils.ts`, `src/lib/join.ts`, `src/lib/supabase.ts`, `src/lib/inquiries.ts`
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

`src/components/ui/demo.tsx` composes the full page: `<PrismaHero />`, the six sections (`OurStory`, `Collective`, `Workshops`, `Programs`, `Faq`, `Inquiries`), and `<SiteFooter />`. `PrismaHero` itself still takes **no props** and needs **no context providers**; if you drop it into another page, the nav links simply jump to matching section ids when present, and the scroll-spy stays idle when they are absent.

### Exports

| Export | Description |
| --- | --- |
| `PrismaHero` | Full-screen hero: looping background video, grain + gradient overlays, fixed pill navbar with active-section highlighting, animated giant "Prisma*" title, description, and "Join the lab" CTA. |
| `WordsPullUp` | Reveals a sentence word-by-word with a staggered pull-up animation when scrolled into view (`text`, `showAsterisk`, `className`, `style`). |
| `WordsPullUpMultiStyle` | Same reveal animation for multiple styled segments (`segments: { text, className }[]`). |

## Database (Supabase)

Inquiry submissions are stored in the Postgres table `public.inquiries`, reached through the Supabase Data API with `@supabase/supabase-js`. The browser uses only the **publishable** key; Row Level Security allows **insert only**, so the public site can submit an inquiry but cannot read, edit, or delete stored inquiries.

### 1. Create the table (once per Supabase project)

Run [`supabase/migrations/20261219000000_create_inquiries.sql`](supabase/migrations/20261219000000_create_inquiries.sql) in the Supabase Dashboard → **SQL Editor** → **New query** → **Run** (or apply it with the Supabase CLI / MCP `apply_migration`). It is re-runnable and sets up:

- `public.inquiries` (`id`, `reference`, `name`, `email`, `interest`, `message`, `created_at`) with `CHECK` constraints that mirror the form validation.
- `ENABLE ROW LEVEL SECURITY` plus a single `INSERT` policy for `anon, authenticated`.
- Explicit grants: `INSERT` on the table only (no `SELECT` / `UPDATE` / `DELETE` for public roles).
- A schema reload notification so the Data API sees the new table right away.

### 2. Configure the browser credentials

Copy `.env.example` to `.env.local` (git-ignored) and fill in the values from Supabase Studio → **Connect** (React tab) or **Project Settings → API Keys**:

```dotenv
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Both values are sent to the browser by design; access control lives in the database grants and RLS. Never put a secret / `service_role` key in a `VITE_*` variable. Restart the dev server after changing `.env.local`.

### 3. Demo fallback

If either env var is missing, `src/lib/supabase.ts` exports `null` and the form stays in demo mode: submissions go to `localStorage` (`prisma:inquiries`, last 25 kept) and the UI says so. Once both values are set, the form inserts into `public.inquiries` instead. If an insert fails (network error, RLS/permission error, constraint violation), the form shows an inline alert pointing to `hello@prisma.art` and keeps the typed values so the visitor can retry.

## Section content

- **Our story** — three working principles (*Perspective over polish*, *Craft in public*, *Access, not gatekeeping*) and a four-step milestone timeline (2021 → 2026).
- **Collective** — six member cards with a short bio, focus-area chips, city and member-since year. **View profile** opens a dialog with a tinted header (initials), full bio, focus areas, *Selected work*, and *Currently*; **Connect with …** closes it and prefills the inquiry form.
- **Workshops** — each workshop card has date, format, seats left and fee, plus **Syllabus & details** opening a dialog with overview, *What you'll do* schedule, *What's included*, who it's for, what to bring, and times. Workshop data lives in the `WORKSHOPS` array in `src/components/sections/workshops.tsx`.
- **Programs** — each program row shows its deadline, **Details** (dialog with deadline callout, facts grid, *How it unfolds* timeline, *What's included*, audience, fee & funding, how to apply) and **Apply**. Program data lives in the `PROGRAMS` array in `src/components/sections/programs.tsx`.
- **FAQ** — eight questions (education, cost, sliding scale, remote participation, what happens after the form, dates/prices, proposing a workshop, accessibility/language) in a single-open, collapsible accordion; the first item is open by default. Questions live in `src/components/sections/faq.tsx`.
- **Inquiries** — "What happens next" three-step list, a link to the FAQ, response-time note, and the form card (`#join-form`).
- **Footer** — brand blurb and `mailto:` link, Explore anchors, Programs list, and the three studio addresses (placeholder copy) with a visit note.

## How the buttons work

| Control | What it does |
| --- | --- |
| Navbar links (`Our story`, `Collective`, `Workshops`, `Programs`, `Inquiries`) | Anchor links to `#our-story`, `#collective`, `#workshops`, `#programs`, `#inquiries`. Smooth scrolling (disabled for `prefers-reduced-motion`), `scroll-padding-top` keeps each section clear of the fixed navbar, and the active link gets an underline while its section is in view. |
| **Join the lab** (hero CTA) | Links to `#join-form`, scrolling straight to the inquiry form with the fields on screen. |
| **View profile** (collective cards) | Opens that member's profile dialog. Escape or the close button dismisses it and returns focus to the card button. |
| **Connect with {firstName}** (profile dialog) | Closes the dialog, then calls `requestJoin("Join the collective", note)` — scrolls to the form, preselects *Join the collective*, prefills the message with the member's name, craft and city, and focuses Name. |
| **Syllabus & details** (workshop cards) | Opens the workshop dialog (overview, schedule, inclusions, audience, what to bring, times, fee and sliding-scale note). |
| **Reserve a seat** (workshop card or dialog) | Calls `requestJoin("Attend a workshop", note)`: scrolls to the form, preselects *Attend a workshop*, prefills the message with that workshop's title/date/location, and focuses the Name field. The dialog's button closes the dialog first, then opens the form. |
| **Details** (program rows) | Opens the program dialog (deadline callout, facts, timeline, inclusions, audience, fee & funding, how to apply). |
| **Apply** / **Apply for {title}** (program row or dialog) | Calls `requestJoin("Apply to a program", note)`: scrolls to the form, preselects *Apply to a program*, prefills the message for that program, and focuses Name. |
| FAQ items | Accordion triggers: clicking an open question closes it, opening another closes the previous one. Keyboard accessible (Enter/Space, arrow keys). |
| **Ask us directly** (FAQ) | Anchor to `#join-form`. |
| Footer links | Explore links jump to each section; program names jump to `#programs`; `hello@prisma.art` opens the user's mail client (`mailto:`); **Back to top** returns to the hero. |
| **Send inquiry** (form submit) | Validates name (≤ 120 chars), email format (≤ 254 chars) and message (10–5,000 chars) with inline errors and `aria-invalid`/`aria-describedby`. While the request runs the button is disabled and reads "Sending…". On success it shows the confirmation panel with reference code and next steps; if the database insert fails it shows an inline `role="alert"` error and keeps the form values for a retry. In demo mode (no Supabase env vars) the submission is saved to `localStorage`. |
| **Send another inquiry** | Resets the form to its default state and focuses Name. |

### Dialogs and accessibility

All three dialog types use the shadcn `Dialog` (`src/components/ui/dialog.tsx`, Radix-based): focus is trapped while open, Escape and the overlay click close them, body scrolling is locked, and the trigger regains focus on close. When a dialog's primary action jumps to the form, it closes the dialog first and suppresses focus restoration (`onCloseAutoFocus` + a local ref) so focus lands on the form's Name field instead of the trigger.

### Form behavior

- **Backend:** inserts into Supabase `public.inquiries` through the Data API (`src/lib/inquiries.ts` → `saveInquiry()`), insert-only for the browser. `reference` (`PR-XXXXXX`) is generated client-side and unique; `created_at` defaults to `now()` in the database (the client never sends a timestamp).
- **Demo mode:** when `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` are absent, submissions are saved to `localStorage` under `prisma:inquiries` (last 25 kept) and the UI labels itself as demo mode. No email is sent in either mode.
- **Validation:** name required (max 120), email required + pattern (max 254), message 10–5,000 characters; the same limits are enforced by the table `CHECK` constraints, and the allowed `interest` values by an `IN` check.
- `hello@prisma.art` and the studio addresses (Lisbon, Berlin, Amman) are placeholder copy — replace them in `src/components/sections/inquiries.tsx`, `src/components/join-form.tsx`, `src/components/site-footer.tsx`, and the error messages in `src/lib/inquiries.ts`.
- Shared interest values live in `src/lib/join.ts` (`INTEREST_OPTIONS`, `requestJoin`), so adding a new CTA is a one-liner: `requestJoin("Attend a workshop", "custom note")`. If you add or rename an interest, update the `interest in (...)` check in the migration as well.

## Integration notes

1. **Dependencies installed:** `framer-motion`, `lucide-react`, `tw-animate-css` (plus `tailwindcss`, `@tailwindcss/vite`, and the shadcn runtime packages).
2. **shadcn components added via CLI:** `button`, `input`, `textarea`, `label`, `select`, `dialog`, `accordion` (`npx shadcn@latest add ...`) — used by the form, dialogs, FAQ, and section CTAs.
3. **Accordion (`src/components/ui/accordion.tsx`):** the generated `AccordionContent` wrapper's `h-(--radix-accordion-content-height)` class was removed. Radix measures the content element to animate; a fixed height on the inner wrapper made the measurement circular (panels collapsed to just their padding), so the inner wrapper now sizes naturally and the outer `AccordionContent` animates to the measured height. `tw-animate-css` supplies the `accordion-down` / `accordion-up` keyframes.
4. **Theme tokens (`src/index.css`):** the hero uses `bg-primary` / `text-primary/70`, so the shadcn `--primary` token is the hero's cream `#E1E0CC` (`oklch(0.9021 0.0267 104.59)`) on a dark, warm near-black background. `:root` and `.dark` share this dark palette.
5. **`.noise-overlay` (`src/index.css`):** the film-grain layer referenced by the component is an inline SVG `feTurbulence` data-URI background — no image asset or network request required.
6. **Smooth scrolling (`src/index.css`):** `html { scroll-behavior: smooth; scroll-padding-top: 4rem; }` plus a `prefers-reduced-motion` fallback to `auto`.
7. **Responsive nav fix:** `<nav>` is `fixed` with `w-max` so the pill navbar stays usable while scrolling and never wraps or shrinks against `left: 50%`.
8. **Assets:** the hero's only media is the remote looping MP4 supplied in the component; there are no `<img>` assets to replace. Icons come from `lucide-react`.
9. **Supabase:** `@supabase/supabase-js` 2.120.1 is pinned exactly in `package.json` (lockfile committed). The schema lives in `supabase/migrations/20261219000000_create_inquiries.sql`, the env template in `.env.example`, and `.env*` files are git-ignored except `.env.example`. Keep grants + RLS in the same migration whenever you add tables.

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

# 5. Add the shadcn primitives used by the form, dialogs, and FAQ
npx shadcn@latest add button input textarea label select dialog accordion -y

# 6. Add the component files
#    src/components/ui/prisma-hero.tsx, demo.tsx
#    src/components/sections/*, join-form.tsx, site-footer.tsx, lib/join.ts

# 7. Add the Supabase database
npm install --save-exact @supabase/supabase-js
#    Run supabase/migrations/20261219000000_create_inquiries.sql in the Supabase SQL Editor
#    Copy .env.example -> .env.local and fill in VITE_SUPABASE_URL + VITE_SUPABASE_PUBLISHABLE_KEY
```

> TypeScript 7 removed `baseUrl`; `paths` now resolve relative to the tsconfig file, so no `baseUrl` is needed.
