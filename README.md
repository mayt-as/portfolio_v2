# Satyam Pandey — Portfolio (Field Manual)

Personal portfolio of **Satyam Pandey, AI Forward Deployed Engineer** (Pune, India).
The site is designed as a *field manual / deployment record*: paper background, ink
rules, mono margin notes, a spec-sheet hero with an operator plate, project
**deployment dossiers** (Problem / Constraint / Shipped / Evidence), a stamped
**service log** for work history, a toolkit index, and engineering-drawing
annotations throughout (dimension lines, figure captions, revision triangles,
"Scale: NTS"). The one interactive piece is an annotated gateway request trace
(identity → budget → routing → provider → audit).

Live: https://mayt-as.github.io/portfolio_v2/

Built with **Next.js 15** (static export, App Router), **React 18**, **TypeScript**
and **Tailwind CSS 3**. Content-driven: almost everything on the page comes from
`content/`, so updating the site usually means editing data, not components.

## Local development

```bash
npm ci
npm run dev        # http://localhost:3001
```

```bash
npm run typecheck  # tsc --noEmit
npm run build      # static export -> ./out
npm run lint
```

To preview the production export exactly as GitHub Pages serves it (project page
under a sub-path):

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio_v2 npm run build
npx serve out
```

## Updating content

All content lives in **`content/`**:

| File | Controls |
|---|---|
| `content/site.ts` | Name, role, tagline, location, email, avatar/photo/resume paths, social links, SEO keywords |
| `content/index.ts` | **The page itself** — sections, their order, titles, nav labels, hero/about copy |
| `content/experience.ts` | Service log (companies → roles → highlights → index skills) |
| `content/projects.ts` | Deployment dossiers (code, problem, constraint, shipped, evidence, stack, diagram) |
| `content/skills.ts` | Toolkit index groups |
| `content/certifications.ts` | Certifications schedule |
| `content/education.ts` | Education |
| `content/writing.ts` | Writing links |

To reorder the page, reorder the `sections` array in `content/index.ts`. To hide a
section without deleting its content, add `enabled: false`. A section with an empty
list hides itself automatically. For a brand-new kind of section there is a `custom`
type (see the shape in `lib/types.ts`); anything beyond that means a new `type` in
`lib/types.ts`, a component in `components/sections/`, and one line in
`components/Section.tsx`'s switch.

Static files (resume PDF, operator-plate photo, avatar, company logos) live in
`public/` and are referenced by path from content files, e.g. `/operator-plate.svg`.
Always reference them through `asset()` from `lib/utils.ts` so the deploy base path
is applied.

## Design notes

- Palette is deliberately flat: paper (`#f3efe6`), ink (`#171512`), one signal
  orange (`#d9480f`). No gradients, glass cards, floating pills or fake terminals.
- Typography: serif display for headings, sans for body, mono for annotations,
  sheet numbers and index lines.
- Responsive by construction: single-column stacking on small screens, collapsing
  margin rail, no horizontal scrolling from 320px to desktop, ~44px tap targets,
  keyboard-operable gateway trace, `prefers-reduced-motion` respected.
- Work described on the site is generalised for public posting (e.g. the enterprise
  AI gateway is named only as "Enterprise AI Gateway & Agent Harness"); figures are
  as evidenced, nothing rounded up.

## CI and deployment — read before merging

Two workflows, two very different consequences:

| Workflow | Trigger | What it does |
|---|---|---|
| `.github/workflows/ci.yml` | Pull request to `main` | Node 20, `npm ci`, typecheck, production build with `NEXT_PUBLIC_BASE_PATH=/portfolio_v2`. **Never deploys.** |
| `.github/workflows/nextjs.yml` | Push to `main` (or manual dispatch) | Builds the static export and **deploys to GitHub Pages**. |

> ⚠️ **Merging a pull request into `main` publishes to production immediately.**
> There is no PR preview deployment. Merge only after CI is green *and* the change
> has been previewed on real devices (phone through desktop).

`NEXT_PUBLIC_BASE_PATH=/portfolio_v2` is set at build time because this is a GitHub
*project* page (`mayt-as.github.io/portfolio_v2`), not a root user page.
`next.config.js` and `lib/utils.ts#asset()` read that single env var. To move to a
custom domain or a root `mayt-as.github.io` page later: drop the env var from the
workflows, update `site.url` in `content/site.ts`, and add a `CNAME` file under
`public/` if using a custom domain. No other code changes are needed.

## Structure

```
app/                  layout, page, global styles, icon
components/
  sections/           one component per section type (Hero, About, Projects,
                      Experience, Skills, Certifications, ...)
  Section.tsx         dispatches a content entry to its component
  SectionShell.tsx    sheet-number margin rail + section frame
  GatewayTrace.tsx    the one interactive piece (annotated request trace)
  RfqDiagram.tsx      annotated RFQ-to-BOM pipeline diagram
  Nav.tsx, Footer.tsx, Reveal.tsx, Icon.tsx
content/              <- you edit this
lib/
  types.ts            section/content shape definitions
  sections.ts         visibility + nav derivation
  utils.ts            cn(), asset(), yearsSince()
public/               resume PDF, operator plate, avatar, logos
.github/workflows/    ci.yml (PR checks), nextjs.yml (deploy on main)
```

## Stack

- **Next.js 15** (static export, App Router) + **React 18**
- **TypeScript**
- **Tailwind CSS 3**
- **Framer Motion** for scroll-reveal only
- **lucide-react** for icons, referenced by name from content files
