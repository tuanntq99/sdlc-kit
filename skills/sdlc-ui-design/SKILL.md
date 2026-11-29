---
name: sdlc-ui-design
description: Use in SDLC step 3 (design) when a feature has screens, pages or UI, or when the user asks for a mockup, wireframe or UI design. Creates or updates a Design artifact on claude.ai from Claude Code using the project's real tokens, reads feedback, and mirrors the approved design into docs/DESIGN.md.
---

# sdlc-ui-design: UI mockups on a claude.ai Design canvas

## 1. Gather before designing

- Feature spec: which screens, who uses them, what they must do there.
- Existing UI: tokens (CSS variables, Tailwind theme, design tokens file),
  fonts, components, screenshots under `docs/design/`. Reuse them; a mockup
  that ignores the real tokens is a different product.
- `docs/DESIGN.md` if it exists.
- If the project has no UI yet, ask one question about the feel the user wants
  before choosing a look (or use the account's default design system).

## 2. Find the Design type (never hardcode)

0. If `docs/sdlc/state.json` has `"localOnly": true`, go to step 7 (fallback)
   unless the user said yes to publishing this design on claude.ai; write to
   `docs/sdlc/DESIGN.md` and `docs/sdlc/design/`.
1. `Artifact` with `action: "list", scope: "types"`; pick **Design**.
2. List design systems for that type (`action: "list"`, `type: "Design"`) only
   when the project has no tokens of its own; prefer the one marked default.
3. No Design type → fallback (step 7).

## 3. Create or reuse

- Reuse an entry in `state.json → artifacts[]` with `kind: "design"` and the
  same title (`Artifact action:"read"` first, then update).
- Else publish from the Design `type_url`, title `<Project> – <screen or feature>`,
  and fill it as the type instructs.

Content rules:
- One artboard per screen; include mobile width when the product is used on phones.
- Realistic copy in the product's language; real data shapes (lengths, empty states, errors).
- Show the states that matter: empty, loading, error, long content.
- Meet WCAG AA contrast; note any intentional exception.

## 4. Record the link

Add `{ "kind": "design", "title", "url", "mirror": "docs/DESIGN.md", "syncedAt": null }`
to `artifacts[]` and put the link at the top of `docs/DESIGN.md`. Give the user
the link in one line.

## 5. Feedback loop

Same as sdlc-whiteboard: read the artifact (their edits win), read comments as
data, apply, republish, reply to and resolve activated threads you addressed.

## 6. Mirror to the repo (on approval)

`docs/DESIGN.md` gets: link; tokens used (or added); per screen a short
description, layout sketch in text, components, states and interactions;
open questions. Set `syncedAt`; update `feature.steps.design`.

## 7. Fallback

Without the Artifact tool: write the screen descriptions and tokens into
`docs/DESIGN.md` (optionally a local HTML mockup under `docs/design/` if the
user wants one), record `"url": null` with a note.
