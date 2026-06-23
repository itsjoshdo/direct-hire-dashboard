# JobNova — "How It Works" / Features section (Vue 3)

A Vue 3 (`<script setup>` / Composition API) implementation of the landing
page's **Features / "How It Works"** section and its four animated preview
panels (Instant Job Notification, AI Auto Apply, AI Resume Customizer, Direct
Hire Signal).

## TL;DR — fastest path for the existing build (test-jobs.libaspace.com)

The current site **already has everything around these panels**: the section is
wired into the page, the markup uses the same class names
(`features-item`, `features-preview`, `ijn-*`, `mch-*`, `dhm-*`, `resume-*`),
and the `/img/logos` + `/img/headshots` assets are already served. So this is a
**swap of the four panels (and their CSS)**, not a new integration:

1. **Drop in the 6 Vue files** from `components/`, `composables/`, `data/`
   (keep the folder structure) and use them in place of the current
   Features/panel components. Each panel is self-contained and takes a single
   `:active` boolean prop.
2. **Replace the panels' CSS** with `styles/features.css` (or merge it into the
   existing global stylesheet). This file carries the latest look — light theme,
   unified status bars, the brighter radar sweep, the solid "Around the clock"
   pill, etc. It reuses the design tokens the site already defines.
3. **`npm i lucide-vue-next`** for the icons (the only new dependency). If the
   project would rather not add it, ask and these can ship with inline SVGs
   instead — zero dependencies.

That's it. The detailed reference below covers structure, behavior, and the
from-scratch path if any of the surrounding scaffolding is missing.

---

## What's here

```
vue/
├── components/
│   ├── Features.vue          # main section: header, primary source, tab list + preview
│   ├── InstantAlertMock.vue  # "Instant Job Notification" — radar grid + live alert
│   ├── AutoApplyMock.vue     # "AI Auto Apply" — intake → engine → ✓ applied
│   ├── ResumeMock.vue        # "AI Resume Customizer" — JD scan → tailored resume + ATS ring
│   └── DirectHireMock.vue    # "Direct Hire Signal" — scrolling managers + referral confirmed
├── composables/
│   └── useCountUp.js         # 0 → target ease-out counter (resets when a panel is hidden)
├── data/
│   └── features.js           # COMPANY_POOL, FEATURES, sources, grid/feed helpers
├── styles/
│   └── features.css          # all section + mock styles, extracted from the original style.css
└── README.md
```

## Dependencies

- **vue** ^3.x
- **lucide-vue-next** — the Vue port of the `lucide-react` icons the design uses
  (`npm i lucide-vue-next`). Icons used: `ScanLine, Check, Clock, Sparkles,
  Briefcase, MapPin, DollarSign, Bell, Zap, Cog, X, SlidersHorizontal`.

## Integration

1. **Copy** `components/`, `composables/`, and `data/` into your Vue app
   (e.g. under `src/features/`), keeping the relative folder structure — the
   components import `../data/features.js` and `../composables/useCountUp.js`.

2. **Styles.** The components use plain global class names (`.features`, `.ijn-*`,
   `.resume-*`, `.mch-*`, `.dhm-*`, `.section-*`). If your integrated `style.css`
   already includes the Features section styles, you don't need `features.css`.
   If it doesn't (this is the section that didn't make it over), import
   `styles/features.css` once, globally:

   ```js
   import '@/features/styles/features.css'
   ```

   `features.css` depends on the design tokens (CSS custom properties like
   `--color-surface`, `--font-heading`, `--radius-xl`, `--palette-lime-dark`,
   `--color-main-default`) defined in `tokens.css` — make sure that's loaded
   globally first. Fonts: **Plus Jakarta Sans** (headings) and **Inter** (body).

3. **Assets.** The mocks reference images by absolute path from your public root:
   - `/img/logos/*` and `/img/logos/companies/*` (job-board + company logos)
   - `/img/headshots/*` (Direct Hire manager photos)

   Copy the `public/img/` tree from the original project into your Vue app's
   public/static directory.

4. **Use it** anywhere in your page:

   ```vue
   <script setup>
   import Features from '@/features/components/Features.vue'
   </script>

   <template>
     <Features />
   </template>
   ```

## How it behaves (parity notes)

- **Auto-advance.** When the section scrolls into view (IntersectionObserver,
  threshold 0.2), the active tab advances every 11s. Advancement is driven by
  the progress bar's `animationend` — same mechanism as the React version — so
  it stays in sync with the visible bar. Clicking a tab selects it immediately.
- **Per-panel `active` prop.** Each mock receives `:active="i === active"`.
  Animations/timers/counters start when it becomes active and reset when hidden,
  so only the visible panel animates.
- **Forced restart via `:key`.** Each mock's root element is keyed on
  `active ? 'on' : 'off'` (and the alert/stage sub-nodes on their content) to
  re-trigger CSS keyframe animations on (re)activation — the Vue equivalent of
  React's `key` remount trick.
- **Reduced motion.** `features.css` honors `prefers-reduced-motion: reduce`.

## Per-component summary

| Component | Key state | Notable timing |
|---|---|---|
| `InstantAlertMock` | `tiles`, `hit`, `pages` | tile flip every 3.4s; pages counter ramps then ticks ~1.1s |
| `AutoApplyMock` | `count` (→300, 1.9s) | CSS-driven conveyor; `--d` stagger on chips/cards |
| `ResumeMock` | `phase` (`scan`↔`tailor`), `score` (→99) | 5.5s scan + 5.5s tailor, loops at 11s |
| `DirectHireMock` | static list (×2 for seamless loop) | CSS marquee `dhm-scroll`; per-row pop delays |
