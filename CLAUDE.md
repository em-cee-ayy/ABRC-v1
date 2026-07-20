# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

ABRC (anti brain rot club) is a neuro-informed design system and portfolio case study.
This folder holds the **interactive spec suite** for it: a set of React section
components (`.tsx`) plus the spec/rulebook documents that govern them. The thesis of
the whole project is that *every design decision ships with a citation* — so the "why"
docs are first-class, not afterthoughts.

**Target = standalone React, fully off Framer** (ruling 2026-07-17). This is now a
**Vite + React + TypeScript app** (`npm run dev` / `build` / `preview`; `vite.config.ts`
has `base: "/"` — it deploys standalone at a domain root). Layout:

```
index.html              vite entry (inline data-URI favicon; no external requests)
src/main.tsx            createRoot + minimal body reset
src/App.tsx             single-scroll composition of the 8 sections (phase-0
                        verification harness; the 3-tab app replaces it later)
src/tokens.css          ALL design tokens, @font-face, keyframes, hover/utility classes
src/mascots.ts          mascot manifest — named exports + MASCOT_EXPRESSIONS map
src/components/ABRC*.tsx  the 8 section components
src/assets/fonts/       self-hosted woff2 (imported via url() in tokens.css)
src/assets/mascots/     brain mascot SVGs (imported via mascots.ts)
ABRCPage.tsx            RETIRED reference at repo root — intentionally outside
                        tsconfig's include:["src"] so its dead framer import
                        never breaks the build; delete after the 3-tab port
```

Assets go through **Vite's import pipeline under `src/assets/`, not `public/`** — hashed
URLs, build-time path validation, dead-asset pruning. Don't add a `public/` dir for brand
assets; only use it for files that must keep stable URLs. There is still **no test suite**;
don't add one unless asked. The 3-tab spec build (see below) has **not** started; phase-0
foundations + this scaffold are done.

## Source-of-truth hierarchy (read before changing any component)

1. **`abrc-design-dna.md`** — the design LAW. Palette, typography, spacing, component
   contracts, layout principles. AI tools "stop reinterpreting it" — treat it as fixed.
2. **`constitution-notes.md`** — project constitution. Points at the two docs above and,
   critically, lists **corrections that OVERRIDE the feature contract where they conflict**
   (e.g. no emoji as functional icons, lowercase microcopy, per-lab disclaimers +
   citations, keyboard access, reduced-motion). When code and constitution disagree,
   constitution wins.
3. **`ABRC-mockup-idea.txt`** — the feature contract: a detailed 3-tab spec (component
   library / cross-platform templates / cerebral neuro-lab). Build exactly those
   interactions; flag ambiguity instead of improvising.

The `.tsx` section files still implement the earlier single-page portfolio, not the 3-tab
spec — but the Phase-0 constitution corrections (off-Framer, tokens, lowercase, no emoji,
self-hosted fonts, depth law) are now applied (see Known discrepancies for what remains).

## The palette is LAW — these six colors are exhaustive

Tokens live as CSS variables in **one `tokens.css`**; components consume `var(--…)` only —
there is no longer a per-file `C` object.

```
cream #F5EFE0 · yellow #F5D547 · terracotta #D94F3D · lime #B8D96E · plum #2D1B33 · sky #8BBEE8
(offwhite #FDFAF3 is used as a near-cream surface)
--color-cream/-yellow/-terracotta/-lime/-plum/-sky/-offwhite are the variable names.
```

Non-negotiable rules from the design DNA:
- **No new colors, no gradients, no soft/blur drop shadows.** Depth = **2px solid plum
  border + 4px offset shadow block** — `--border-plum` (`2px solid var(--color-plum)`) +
  `--shadow-offset` (`boxShadow: "4px 4px 0 #2D1B33"`), never blur shadows. (This is the
  design-DNA law; it overrides any older `1.5px / 3px` value.)
- **Yellow means clickable.** Only CTAs/primary actions are yellow — never decoration.
- **Buttons/CTAs use `--radius-button` (4px)** — squarer, print-like. Pills/tags keep
  `--radius-tag` (999px); cards `--radius-card`, feature blocks `--radius-block`.
- Pairings: plum-on-cream (body), plum-on-yellow (CTAs), cream-on-plum (dark sections).
- Terracotta = alerts / brain-rot indicators only. Lime = growth / success only.

## Component conventions (standalone React — match these exactly)

Every component file follows the same shape — replicate it for new components:
- `import "../tokens.css";` at the top (components live in `src/components/`).
  **No `framer` import, no `addPropertyControls`.** Shared design values come from
  `tokens.css` (CSS variables), not per-file constants; `@keyframes`, `:hover`, and the
  `.abrc-anim-*` utility classes also live in `tokens.css`, not in per-component injected
  `<style>` blocks. Images come from the `src/mascots.ts` manifest (e.g. the hero does
  `import { main as MASCOT_SRC } from "../mascots";`) — never hardcoded URLs.
- `export default function ComponentName(props: any)` and spread `...props.style` onto the
  root element (harmless carry-over; lets a parent pass layout styles).
- **Styling is inline `style={{}}` objects that reference `var(--…)` tokens** (e.g.
  `color: "var(--color-plum)"`, `border: "var(--border-plum)"`,
  `boxShadow: "var(--shadow-offset)"`). Semi-transparent tints (e.g. `rgba(45,27,51,0.12)`
  plum hairlines) may stay as literals.
- **All UI copy is lowercase** (brand voice); citations stay sentence case. **No emoji as
  functional icons** (typographic `✦` / `↑` / arrows are fine).
- **Fonts are self-hosted** from `assets/fonts/*.woff2` via `@font-face` in `tokens.css` —
  Fraunces (`--font-display`), Poppins (`--font-accent`), Syne (`--font-accent-alt`),
  Instrument Sans (`--font-body`). **No Google Fonts / external CDN `@import`.**
- State is plain React (`useState`/`useReducer`) — no external state library.

## Fixed in Phase-0 (2026-07-17)

These earlier discrepancies are now resolved in the section components:
- **Off Framer** — `framer` imports and `addPropertyControls` calls removed everywhere.
- **`ABRCBrainLab.tsx` deleted** — it was a byte-for-byte duplicate of `ABRCPillars.tsx`;
  there is still no brain-lab component (it belongs to Tab 03, not yet built).
- **`ABRCPage.tsx` retired** — kept unrefactored as a visual reference only (banner comment
  at its top). The section components are the **single source of truth**; do not sync edits
  back into `ABRCPage.tsx`. Delete it once the 3-tab port completes.
- **Tokens extracted** to `tokens.css`; the eight duplicated `C` objects are gone.
- **Lowercase everywhere** + **emoji icons removed** (pillar/hero/tool emoji stripped).
- **Fonts self-hosted** (`assets/fonts/`); Google Fonts `@import` removed.
- **Depth law applied** (2px border / 4px offset) and **button radius 100 → 4**.
- **Mascot drop-shadow blur removed** from the hero.

## Known discrepancies still open (fix toward the docs, not away)

- **The 3-tab spec is not built.** `src/App.tsx` composes the old single-page portfolio
  (nav → hero → ticker → about → color → decisions → pillars → footer), not the
  01/02/03 tab app in `ABRC-mockup-idea.txt`. It exists to visually verify phase-0.
- Body type scale drifts slightly from the DNA's 22/17/14/12.
- Mascot expression variants (`MASCOT_EXPRESSIONS` in `src/mascots.ts`) are wired but
  unused — they're for Tab 01's mascot row (ROW-5) when it's built.

## When building the 3-tab spec (per ABRC-mockup-idea.txt + constitution)

- Labs render **≤ 600 DOM nodes**; the Lab-3 dot grid must use canvas or a CSS grid with
  `pointermove` math — **not** hundreds of event listeners.
- Every lab carries a one-line disclaimer ("interactive demonstration — illustrative, not
  a measurement") **plus its citation** (Von Restorff 1933 · Miller 1956 · Elliot & Maier
  2014). Rename "cortical spike" → "visual arousal (simulated)".
- Every interactive element is keyboard-accessible; the memory-quiz timer needs a
  reduced-motion / extended-time option. **Accessibility is part of the brand.**
- Clipboard actions use `navigator.clipboard` with a visible "copied ✓" confirmation.
- Must render correctly inside an iframe at widths **≥ 820px**; no fixed-viewport
  assumptions.
