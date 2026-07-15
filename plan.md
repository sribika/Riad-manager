Here's your updated PRD with the design section inserted right after the intro — before Phase 1. It keeps everything minimal, warm, and card-free where possible.

---

## Design System — Warm Minimal

A clean, airy interface that feels like a riad courtyard: open space, soft light, and restrained warmth.

### Palette
| Token | Hex | Usage |
|-------|-----|-------|
| **Background** | `#FAF6F1` | Page canvas — warm off-white, never stark |
| **Surface** | `#FFFFFF` | Form inputs, dropdowns, modals |
| **Primary** | `#D4A373` | CTAs, active states, accent borders — terracotta warmth |
| **Primary Hover** | `#C08A5A` | Button hover, link hover |
| **Text Primary** | `#3E3A36` | Headings, body — warm charcoal |
| **Text Secondary** | `#8C857E` | Labels, captions, metadata |
| **Success** | `#A8C5A2` | Soft sage for confirmations, available badges |
| **Danger** | `#D88A8A` | Muted rose for errors, delete actions |
| **Border** | `#EBE5DE` | Subtle dividers, input outlines |

### Cards (Minimal Use)
- **Avoid card containers** for simple lists or grids — use generous whitespace and thin bottom borders (`border-b border-[#EBE5DE]`) instead.
- **When cards are necessary** (e.g., admin tables, modals): no shadow, `1px solid #EBE5DE`, `border-radius: 12px`, `background: #FFFFFF`.
- **Hover state**: `background: #F5F0EA` transition, no lift/shadow.

### Typography
- **Font**: System sans-serif stack (`font-sans`) — clean, fast, no custom fonts to install.
- **Headings**: `font-semibold`, `tracking-tight`, `text-[#3E3A36]`.
- **Body**: `text-[#3E3A36]/90`, `leading-relaxed`.
- **Scale**: `text-sm` for metadata, `text-base` for body, `text-2xl` for page titles.

### Spacing
- **Generous breathing room**: `py-16` section padding, `gap-8` grid gaps.
- **Input padding**: `px-4 py-3` — touch-friendly, airy.
- **No cramped tables**: admin rows get `py-4` minimum.

### Components
| Element | Style |
|---------|-------|
| **Buttons (Primary)** | `bg-[#D4A373] text-white px-5 py-2.5 rounded-lg hover:bg-[#C08A5A] transition-colors` |
| **Buttons (Secondary)** | `bg-transparent border border-[#EBE5DE] text-[#3E3A36] hover:bg-[#F5F0EA]` |
| **Inputs** | `bg-white border border-[#EBE5DE] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#D4A373]/30 focus:border-[#D4A373]` |
| **Badges (Available)** | `bg-[#A8C5A2]/20 text-[#5A7A54] px-2.5 py-1 rounded-full text-xs font-medium` |
| **Badges (Booked)** | `bg-[#D88A8A]/20 text-[#8B4545] px-2.5 py-1 rounded-full text-xs font-medium` |
| **Sidebar (Admin)** | `bg-[#FAF6F1] border-r border-[#EBE5DE] w-64` — no shadow, flat |

### Dark Mode
- **Background**: `#2A2724` (warm dark, not pure black)
- **Surface**: `#35312D`
- **Text**: `#E8E2DB`
- **Primary**: `#E8C39E` (lighter terracotta for contrast)
- **Borders**: `#4A4540`

### Principles
1. **Whitespace > borders**: Separate content with padding, not lines.
2. **Flat over elevated**: No drop shadows, no z-index stacking. Depth comes from color, not shadow.
3. **Warm over cold**: Every neutral has a touch of ochre or sand.
4. **Restrained color**: Primary accent used sparingly — CTAs and active states only.

---

## Phase 1: Foundation & Database (Day 1 — ~4h)

**Goal:** Working database with seeded data.

> Use a locally installed PostgreSQL server on port `5432` and configure `backend/.env` with `DATABASE_URL="postgresql://riad_user:riad_pass@localhost:5432/riad_db?schema=public"`. Docker is not required.

| Task | Details |
|------|---------|
| **1.1 Project scaffolding** | Create monorepo: `riad-manager/backend` (Express/Node) + `riad-manager/frontend` (Next.js App Router). Initialize both with `npm init`, install dependencies. |
| **1.2 PostgreSQL setup** | Create local DB `riad_db`. Write `schema.sql` with all 4 tables, constraints (PK, FK, NOT NULL, UNIQUE, CHECK), and `seed.sql` with 3 riads, 6 chambres, 2 clients. |
| **1.3 Prisma setup** | Since you already use Prisma, initialize it in backend. Run `npx prisma init`, write `schema.prisma`, migrate with `npx prisma migrate dev`, then seed via `prisma/seed.ts`. |
| **1.4 Verify** | Run seed, confirm data with `psql` or Prisma Studio. |

**Deliverable:** `schema.sql`, `seed.sql`, Prisma schema, seeded local DB.

---

## Phase 2: Backend API (Day 1–2 — ~6h)

**Goal:** Fully working REST API.

| Task | Details |
|------|---------|
| **2.1 Express server setup** | `server.js`, `dotenv`, `cors`, JSON parsing, error handling middleware. |
| **2.2 Prisma client** | Singleton pattern in `lib/prisma.js`. |
| **2.3 Riads CRUD** | `GET /riads`, `GET /riads/:id`, `POST /riads`, `PUT /riads/:id`, `DELETE /riads/:id` with validation (required fields, positive prices). |
| **2.4 Chambres endpoints** | `GET /riads/:id/chambres` (list by riad), `POST /chambres` (create room). |
| **2.5 Reservations endpoint** | `POST /reservations` with **overlap check** (critical): query existing reservations for same `chambre_id` where `(date_debut, date_fin)` intersects requested range. Return `409` if conflict. Validate `date_fin > date_debut`. |
| **2.6 Validation & HTTP codes** | 200 (OK), 201 (Created), 400 (Bad Request), 404 (Not Found), 409 (Conflict). Centralized error handler. |
| **2.7 Test with curl/Postman** | Verify all endpoints manually. |

**Deliverable:** Working API, tested endpoints.

---

## Phase 3: Frontend — Public Vitrine (Day 2 — ~5h)

**Goal:** Public-facing pages functional.

| Task | Details |
|------|---------|
| **3.1 Layout & Tailwind config** | Root layout, global styles, theme setup (light/dark toggle — reuse your existing theme system). Language context (EN/FR/AR). |
| **3.2 Home page** | Server Component (`page.tsx`): fetch `/api/riads`, display grid of riads (image, nom, ville, prix_nuit). |
| **3.3 Riad detail page** | Dynamic route `riads/[id]/page.tsx` (Server Component): fetch riad + chambres, display description, room list with availability badges. |
| **3.4 Reservation form** | Client Component: date pickers, client info fields. On submit → `POST /reservations`. Show success/error toast. Validate dates client-side. |

**Deliverable:** Browsable public site with reservation flow.

---

## Phase 4: Frontend — Admin Dashboard (Day 3 — ~5h)

**Goal:** Full CRUD for riads and chambres.

| Task | Details |
|------|---------|
| **4.1 Admin layout** | Route group `(admin)` with sidebar/nav. |
| **4.2 Riads admin list** | Table with edit/delete buttons, "Add Riad" button. |
| **4.3 Riad create/edit form** | Modal or separate page. Reuse form logic. |
| **4.4 Delete with confirmation** | Alert dialog before `DELETE /riads/:id`. |
| **4.5 Chambres management** | Inline or linked: add/edit rooms per riad. |

**Deliverable:** Functional admin panel.

---

## Phase 5: Polish & Bonus (Day 3–4 — ~4h)

| Task | Details |
|------|---------|
| **5.1 Error handling** | Global error boundary, user-friendly messages. |
| **5.2 `.env.example`** | Both frontend and backend. |
| **5.3 README.md** | Tech choices, install steps (`npm install`, `npx prisma migrate dev`, `npm run dev`). |
| **5.4 Bonus: Auth** | Simple JWT login for `/admin`. Protect admin routes. (~1.5h if time permits) |
| **5.5 Bonus: Search/filter** | Query params on `GET /riads` (ville, prix min/max). (~1h) |

---

## Suggested Tech Stack (Aligned with Your Existing Project)

| Layer | Choice | Why |
|-------|--------|-----|
| **Backend** | Express + Prisma + PostgreSQL | You already know Prisma. Fast to scaffold. |
| **Frontend** | Next.js 14+ App Router | Your assignment requires it. Server Components for listing pages. |
| **Styling** | Tailwind CSS | You already use it. |
| **i18n** | `next-intl` | EN/FR/AR support (RTL for Arabic). |
| **Forms** | React Hook Form + Zod | Validation on both client and server. |
| **Icons** | Lucide React | Clean, consistent. |

---

## Critical Path Tips (Speed)

1. **Skip TypeScript strictness** if time is tight — use `.js` or loose `.ts` config to avoid type wrestling.
2. **Use Prisma for everything DB** — no raw SQL in app code, only in `schema.sql`/`seed.sql` deliverables.
3. **Server Components by default** — only use Client Components for forms and interactivity.
4. **Hardcode the overlap check** in `POST /reservations` — it's the trickiest part:
   ```sql
   -- In Prisma:
   const conflict = await prisma.reservation.findFirst({
     where: {
       chambre_id,
       statut: { not: 'annulee' },
       AND: [
         { date_debut: { lt: newDate_fin } },
         { date_fin: { gt: newDate_debut } }
       ]
     }
   });
   ```
5. **Deploy last** — only if you have time. Vercel (frontend) + Railway (DB + backend) is fastest.

---

## Day-by-Day Breakdown

| Day | Focus | Hours | Deliverables |
|-----|-------|-------|--------------|
| **Day 1** | DB + Backend API | 4–5h | `schema.sql`, `seed.sql`, working API |
| **Day 2** | Frontend public pages | 5–6h | Home, detail, reservation form |
| **Day 3** | Admin + polish | 5–6h | Admin CRUD, README, `.env.example` |
| **Day 4** | Bonus + deploy | 3–4h | Auth, filters, optional deploy |

**Total realistic timeline: 3–4 days of focused work.**
