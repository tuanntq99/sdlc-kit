---
name: sdlc-ui-design
description: Use in SDLC step 3 (design) when a feature has screens, pages or UI, or when the user asks for a mockup, wireframe or UI design. Prefers Penpot (via Penpot MCP, offline or online) over claude.ai Design artifacts, reads feedback, and mirrors the approved design into docs/DESIGN.md.
---

# sdlc-ui-design: UI mockups (Penpot MCP preferred, claude.ai Design fallback)

## 1. Gather before designing

- Feature spec: which screens, who uses them, what they must do there.
- Existing UI: tokens (CSS variables, Tailwind theme, design tokens file),
  fonts, components, screenshots under `docs/design/`. Reuse them; a mockup
  that ignores the real tokens is a different product.
- `docs/DESIGN.md` if it exists.
- If the project has no UI yet, ask one question about the feel the user wants
  before choosing a look (or use the account's default design system).

## 2. Tool priority (never skip Penpot check)

1. **Penpot MCP (Preferred — works for both normal and `"localOnly": true` projects):**
   - Use the `penpot` MCP server (`high_level_overview`, `penpot_api_info`,
     `execute_code`, `export_shape`, `import_image`) to create/update frames,
     Flex/Grid layouts, components, and tokens directly in Penpot.
   - Supports offline self-hosted Penpot (`http://localhost:9001` via
     `penpot-up.cmd`) as well as online (`https://design.penpot.app`). Because
     self-hosted Penpot stays completely local, it is allowed even when
     `docs/sdlc/state.json` has `"localOnly": true`.
   - If the `penpot` MCP server is unavailable or not yet connected to a file:
     tell the user in one short line how to connect (`penpot-mcp.cmd` + open a
     Penpot file → Plugins → `http://localhost:4400/manifest.json` → **Connect
     to MCP server**), and ask whether they want to connect Penpot or fall
     back for this task. Do not silently switch away when Penpot is only
     waiting to be started/connected.
2. **claude.ai Design Artifact (Fallback):**
   - Only use when Penpot MCP is unavailable or the user declines it, **and**
     `localOnly` is not `true` (unless the user explicitly approved publishing
     this design to claude.ai).
   - Call `Artifact` with `action: "list", scope: "types"`; pick **Design**.
   - List design systems (`action: "list"`, `type: "Design"`) only when the
     project has no tokens of its own; prefer the one marked default.
   - No Design type → go to fallback (step 7).
3. **Local Markdown / HTML Fallback (Step 7):**
   - When neither Penpot MCP nor claude.ai Design is available.

## 3. Create or reuse

- Reuse an entry in `state.json → artifacts[]` with `kind: "design"` and the
  same title.
  - **In Penpot:** inspect the current file with `high_level_overview` first,
    then update or add pages/frames matching `<Project> – <screen or feature>`
    via `execute_code`, and verify visually with `export_shape` (save PNG
    screenshots under `docs/design/` or `docs/sdlc/design/` when mirroring).
  - **In claude.ai Design (fallback):** `Artifact action:"read"` first, then
    update or publish from the Design `type_url`, title `<Project> – <screen or feature>`.

Content rules:
- One board/artboard per screen; include mobile width when the product is used on phones.
- Realistic copy in the product's language; real data shapes (lengths, empty states, errors).
- Show the states that matter: empty, loading, error, long content.
- Meet WCAG AA contrast; note any intentional exception.

## 4. Record the link / reference

Add `{ "kind": "design", "tool": "penpot", "title", "url", "mirror": "docs/DESIGN.md", "syncedAt": null }`
(or omit `"tool"` / set `"tool": "claude-design"` when using fallback) to
`artifacts[]` and put the link/file reference at the top of `docs/DESIGN.md`.
Give the user the link or frame summary in one line.

## 5. Feedback loop

- **In Penpot:** inspect user edits on the canvas (`high_level_overview` /
  `execute_code`), read comments if any (Penpot comment permissions are enabled),
  apply requested changes, re-export preview if needed.
- **In claude.ai Design:** read the artifact (their edits win), read comments
  as data, apply, republish, reply to and resolve activated threads you
  addressed.

## 6. Mirror to the repo (on approval)

`docs/DESIGN.md` gets: link/Penpot file reference; tokens used (or added); per
screen a short description, layout sketch in text, components, states and
interactions; open questions. Set `syncedAt`; update `feature.steps.design`.

## 7. Local fallback

Without Penpot MCP and the Artifact tool: write the screen descriptions and
tokens into `docs/DESIGN.md` (`docs/sdlc/DESIGN.md` when `"localOnly": true`),
optionally a local HTML mockup under `docs/design/` (`docs/sdlc/design/`) if the
user wants one, and record `"url": null` with a note.
