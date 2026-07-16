# ABRC (anti brain rot club) — design DNA v1
*paste/attach with every generation. ABRC is the one project where the brand system already exists — this spec formalizes it so AI tools stop reinterpreting it. the palette is LAW; the twist is that every design decision ships with a citation.*

---

## 1 · aesthetic direction: "retro science club"

1970s educational-poster energy run through a modern design system: chunky friendly type, flat saturated color blocks, the walking-brain mascot, generous air. it should feel like the coolest classroom you ever walked into — playful on the surface, rigorously cited underneath. that tension (groovy ↔ evidence-based) IS the brand.

hard NOs:
- NO gradients (flat color blocks only — this is a poster world)
- NO neon/cyber "brain" clichés: circuit brains, glowing synapses, matrix vibes
- NO soft drop shadows; depth comes from offset borders (2px solid plum, offset 4px — the retro print look)
- NO palette drift: the six brand colors below are exhaustive. AI tools may not introduce colors.
- NO clinical/medical visual language — we're pro-brain, not brain-scan

## 2 · color tokens (fixed — the existing brand palette)

- cream #F5EFE0 — base surface (reduces visual cortex strain vs pure white; cite it)
- yellow #F5D547 — CTAs ONLY (dopamine-associated approach motivation; cite it)
- terracotta #D94F3D — alerts + brain-rot indicators (threat-detection pathway without anxiety spiral)
- lime #B8D96E — brain-growth indicators + success states
- plum #2D1B33 — primary text, borders, dark surfaces
- sky #8BBEE8 — info surfaces, links, rest-log accents

pairing rules: plum-on-cream (body) · plum-on-yellow (CTAs) · cream-on-plum (dark sections). yellow NEVER used for non-interactive elements — if it's yellow, it's clickable (consistency = learned affordance).

## 3 · typography

- display: chunky rounded serif/slab (Cooper-class) — headlines, poster moments, mascot lockups. lowercase.
- body: clean geometric sans, 4 sizes: 22/17/14/12
- citation micro-type: 11px, ink-60, always paired with its marker (see components)
- voice: lowercase everywhere; hype + nurturing ("stop rotting, start living")

## 4 · radius + spacing

- radius: 4 (buttons — squarer = more print-like) · 12 (cards) · 20 (feature blocks) · 999 (tags)
- offset-border depth system: 2px plum border + 4px offset shadow-block in a brand color (replaces all drop shadows)
- buttons 48px height; 4pt grid; poster sections breathe: 48/64 rhythm (this brand gets MORE air than the products)

## 5 · component contracts

- **cited-decision marker** — THE signature component: a small numbered chip ①②③ anchored to any design element, opening a citation card: decision → principle → source ("cream base · lower arousal baseline · vs. pure white — visual cortex strain"). every ABRC surface carries at least 3. this is the component that makes the site a live case study.
- **brain-rot / brain-growth gauges** — paired horizontal meters, terracotta vs lime, 0px radius fill on cream track, tabular score /100. matches the live cognitive-load-scorer API shape exactly.
- **rot-swap card** — before (terracotta tag) → after (lime tag) + the mechanism in one line ("swap doomscroll → walk: attention residue clears in ~23 min").
- **content pillar tags** — 999px, plum border, cream fill: rot swaps · brainy tech · brain rest logs · learning in public · signal boost.
- **mascot usage** — walking brain appears at ONE scale per screen, never as background texture, never duplicated.
- **brain lab tool frames** — the live Claude tools (scorer, check-in) render inside a labeled "live tool" frame with the model + what-happens-to-your-data note (governed AI, visibly).

## 6 · layout principles (annotate on final boards)

1. spacing rhythm chunks content into 5±2 groups per viewport (Miller's Law — and cite it on the board)
2. one yellow element per viewport maximum — CTA scarcity preserves approach-motivation signal (Von Restorff)
3. reading measure 60–75 characters on all longform (comprehension load)
4. section pacing maps to scan behavior: hook → evidence → action, repeating (peak-end aware: end every page on a lime/growth note)
5. animation: biological easing curves only, 200–400ms, and animation is documented like color — every motion has a citation or it doesn't ship
6. the site must pass its own cognitive load scorer with a brain-growth score ≥ 80 (yes, really — eat your own dog food and SHOW the score in the footer)

## 7 · screens/pages for the interactive spec suite

1. landing hero — mission, mascot, one yellow CTA
2. content hub — pillar-tagged feed
3. rot-swap card gallery
4. brain lab — cognitive load scorer (live)
5. brain lab — brain state check-in (live)
6. design decisions doc — the cited-decision markers as a browsable index (the portfolio artifact)
7. brain rest log template
8. theme generator ("describe a mental state → get a brain environment pack")
9. components sheet — palette law, offset-border system, gauges, markers, tags

*success test: screenshot any page, strip the logo — is it still unmistakably ABRC? (palette law + offset borders + citation markers should make the answer yes.) and does every visible design choice have a marker? if a decision is unexplained, it's not done.*
