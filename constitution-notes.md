# ABRC interactive spec suite — project constitution

## source of truth
- design rules: see abrc-design-dna.md (copied into this folder). It is LAW.
  Palette is exhaustive (cream #F5EFE0, yellow #F5D547, terracotta #D94F3D,
  lime #B8D96E, plum #2D1B33, sky #8BBEE8). No new colors, no gradients,
  no drop shadows — depth = 2px plum border + 4px offset block.
- feature contract: ABRC-mockup-idea.txt (the 3-tab spec). Build exactly
  those interactions; flag anything ambiguous instead of improvising.

## corrections to the feature contract (override where they conflict)
1. No emoji as functional icons anywhere. Lab 1's action button is a
   yellow CTA with offset-border, not 🔥.
2. Lab 3: rename "cortical spike" → "visual arousal (simulated)". Every
   lab carries a one-line disclaimer: "interactive demonstration —
   illustrative, not a measurement" + its citation:
   Lab 1: Von Restorff (1933) · Lab 2: Miller (1956) ·
   Lab 3: Elliot & Maier (2014) / luminance-arousal literature.
3. All UI microcopy lowercase (brand voice). Citations sentence case.
4. Every interactive element keyboard-accessible; quiz timer has a
   reduced-motion/extended-time option (we are a brain-friendly brand —
   the accessibility IS the brand).

## engineering rules
- tokens as CSS variables in one tokens.css; components consume vars only
- state: plain React (useState/useReducer), no external state lib
- clipboard: navigator.clipboard with visible "copied ✓" confirmation
- perf: labs render ≤ 600 DOM nodes (lab 3's dot grid: canvas or CSS grid
  with pointermove math, NOT hundreds of listeners)
- must run perfectly inside an iframe at widths ≥ 820px; no fixed
  viewport assumptions; no external font CDNs (self-host)