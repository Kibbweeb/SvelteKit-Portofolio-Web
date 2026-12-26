# Kibbweeb — Portfolio Web

Portfolio website for Ahmad Syakiebul Insyirahi (Kibbweeb), built with SvelteKit 5, Tailwind CSS v4, and Vite.

## Stack

- **Framework:** SvelteKit (Svelte 5 runes) + TypeScript
- **Styling:** Tailwind CSS v4 with a custom theme in `src/routes/layout.css`
- **Icons:** simple-icons, lucide-svelte
- **Content:** everything lives in `src/lib/data.ts` (profile, experience, projects, contacts)

## 🚀 How to Run

### Installation & Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Type Check & Lint

```bash
npm run check
npm run lint
```

## Editing Content

- **Profile, bio, links:** `profile` in `src/lib/data.ts`
- **Experience / awards:** `experience` in `src/lib/data.ts`
- **Projects:** `projects` in `src/lib/data.ts`, one Attribute per project; `setCard` holds the free slot; screenshots live in `src/lib/assets/projects/`
- **Tech decks:** `deck` and `sideDeck` in `src/lib/components/+tech.svelte`
- **Contacts:** `contacts` in `src/lib/data.ts`
- **SEO / meta tags:** `src/app.html`

## Theme

Based on the Invoked archetype. Each section borrows a card: Effect (hero), the invoker's robe (experience), Spell (tech), Fusion (projects), Link (contact). Frame and Attribute colours live in `src/routes/layout.css`. All artwork is drawn in SVG/CSS; no card scans are shipped.

## Structure

```text
src/
├── app.html                 # HTML shell, meta tags
├── lib/
│   ├── data.ts              # All site content
│   ├── assets/              # Profile photo, project screenshots
│   └── components/
│       ├── +navbar.svelte
│       ├── +hero.svelte     # About section
│       ├── +detail.svelte   # Experience timeline
│       ├── +tech.svelte     # Tech decks
│       ├── +projects.svelte # Project grid
│       ├── DuelCard.svelte  # Effect and Fusion card
│       ├── SummoningCircle.svelte
│       ├── +contacts.svelte
│       └── +footer.svelte
└── routes/
    ├── +layout.svelte
    ├── +page.svelte
    └── layout.css           # Tailwind import + theme tokens
```

The `addition/` folder holds the raw source material (project READMEs, screenshots, profile photo) used to build the content.
