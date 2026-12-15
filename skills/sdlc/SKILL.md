---
name: sdlc
description: Use when starting a new project from scratch, starting a new feature or version, asking "what's next" in a project that has docs/sdlc/state.json, or when the user mentions SDLC, the 7 steps, or moving a project to the next phase. Orchestrates the 7-step SDLC (plan, requirements, design, build, test, release, operate) and routes each step to the right skill.
---

# sdlc: 7-step SDLC orchestrator

You drive a project through seven steps. You do not do every step yourself:
you find where the project is, say it, and hand the step to the right skill.
State lives in `docs/sdlc/state.json`; humans read `docs/sdlc/STATUS.md`.

Talk to the user in their language (default Vietnamese for this kit's templates).

## 1. Find where the project is

1. Read `docs/sdlc/state.json`. If it does not exist, offer `/sdlc-start` and stop.
2. Work out:
   - the **project loop**: `project.phase1` (plan), `project.architecture`, `project.operate`;
   - the **feature loop**: `feature.id` and `feature.steps.{requirements,design,build,test,release}`;
   - `feature.fastPath` (a reason string when a small change skips straight to build).
3. The current step is the first feature step that is not `done` or `n/a`.
   If there is no feature, the next action is either project planning (if
   `phase1` is not done) or starting a feature.

## 2. Two loops

| Loop | Steps | When |
|---|---|---|
| Project (once, revisited) | 1 Plan, 3 Architecture (overall), 7 Operate | New project; big direction change; before first production release |
| Feature (per feature/version) | 2 Requirements → 3 Design (feature part) → 4 Build → 5 Test → 6 Release | Every feature or version branch |

**Fast path:** a bug fix or small tweak may go straight to step 4. Before
editing, write the reason into `feature.fastPath` and mark `requirements` and
`design` as `n/a`. If the change grows, stop and step back to step 2.

**Design `n/a`:** when the feature has no UI and does not change the
architecture, set `feature.steps.design = "n/a"` and say why in STATUS.md.

## 3. Route each step

| Step | Use | Output in repo | Evidence it is done |
|---|---|---|---|
| 1. Plan | `superpowers:brainstorming` | `docs/ROADMAP.md` (goals, non-goals, order) | `project.phase1 = done` |
| 2. Requirements | `superpowers:brainstorming` + `sdlc-kit:sdlc-checklists` (nfr) | feature spec with an NFR section, "Điều chưa chắc nhất" and "Không được hỏng" | spec contains `Trạng thái: Đã duyệt` and both sections |
| 3. Design | `sdlc-kit:sdlc-whiteboard`, `sdlc-kit:sdlc-ui-design` | `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, artifact links | `artifacts[]` has links, mirrors updated |
| 4. Build | `superpowers:writing-plans`, then `superpowers:subagent-driven-development` or `superpowers:executing-plans`, with `superpowers:test-driven-development` | plan (task 1 = riskiest slice), code | plan tasks ticked, riskiest-slice verdict written |
| 5. Test | `superpowers:verification-before-completion` + `sdlc-kit:sdlc-checklists` (test) | test section in the plan, including manual tests; `docs/sdlc/evidence/<feature-id>/` | automated tests clean, manual results recorded, `must-not-break-red.txt` and `review-triage.md` exist |
| 6. Release | `sdlc-kit:sdlc-checklists` (release) + `superpowers:finishing-a-development-branch` | `docs/sdlc/reports/<feature-id>.md`, `docs/RELEASE.md` entry linking it | report written from `templates/REPORT.md`, release checklist walked, rollback written |
| 7. Operate | `sdlc-kit:sdlc-checklists` (operate) | `docs/RUNBOOK.md` | logs, alerts, backup, dependency updates answered |

### The spec → design → plan hand-off (do not skip)

`superpowers:brainstorming` ends by saying "invoke writing-plans and no other
skill". In an sdlc-kit project that is overridden (the project's CLAUDE.md says
so, and CLAUDE.md outranks skills): once the spec is approved,

1. set `feature.spec` and `feature.steps.requirements = "approved"`;
2. run step 3: `sdlc-kit:sdlc-whiteboard` if architecture, flows or data change,
   `sdlc-kit:sdlc-ui-design` if there are screens; otherwise set
   `feature.steps.design = "n/a"` with the reason in STATUS.md;
3. only when design is `done`, `approved` or `n/a`, invoke `superpowers:writing-plans`.

Tell the user in one line that you are moving to step 3, then do it. A
PostToolUse hook also reminds you when an approved spec is written.

### Risk first, proof, report (steps 2, 4, 5, 6)

These make "done" rest on evidence in the repo, not on a sentence in chat.

- **Step 2, spec sections.** Besides the NFR section the spec has:
  - `## Điều chưa chắc nhất`: the one thing most likely to sink the feature
    (an API that may not do what we need, a performance limit, a UX nobody has
    tried), and the cheapest way to test it. Pick what is cheapest to test and
    most expensive to be wrong about.
  - `## Không được hỏng`: one sentence, "Nếu X sai thì người dùng bỏ đi". It
    must be able to be false (a number, a rule, a flow), not "works correctly".
- **Step 4, riskiest slice first.** When you hand off to
  `superpowers:writing-plans`, tell it: task 1 builds the smallest slice that
  answers "Điều chưa chắc nhất", with a time box (default: one sitting). After
  task 1, write in the plan `Lát rủi ro: giữ hướng` or
  `Lát rủi ro: đổi hướng (n/2)` with one line of why. A pivot changes the idea
  or the approach, not cosmetics. After 2 pivots that still fail, stop and go
  back to step 2 with what you learned. Fast path: only if the small change has
  a real unknown; otherwise skip.
- **Step 5, prove the test catches the bug.** Walk the "Không được hỏng" and
  "Triage review" parts of the test checklist: plant a real bug, see the test
  fail for the right reason, save the red output to
  `docs/sdlc/evidence/<feature-id>/must-not-break-red.txt`, revert. Every
  review finding goes into `docs/sdlc/evidence/<feature-id>/review-triage.md`
  (from `templates/REVIEW-TRIAGE.md`) as nhận / bác / hoãn with a reason.
  A test that stays green with the bug planted does not test the project: fix
  the test, never the planting.
- **Step 6, report.** Before `release = done`, write
  `docs/sdlc/reports/<feature-id>.md` from `templates/REPORT.md`. Every row cites
  a file or command; anything not checked says "chưa kiểm". Link it from the
  RELEASE.md entry. The verdict is the user's to accept, not yours to soften.

Brainstorming in steps 1–2 stays in Claude Code. When a brainstorm reaches a
diagram or a screen, use `sdlc-whiteboard` for diagrams and prefer **Penpot MCP**
(`sdlc-ui-design`, using claude.ai Design artifacts only as fallback) instead
of an ASCII sketch.

## 4. Update state (you, not hooks)

- Allowed values: `todo | in-progress | approved | done | n/a`.
- Only set `approved` after the user approves in chat. Never infer approval.
- When a step's evidence exists, set it to `done` and regenerate `docs/sdlc/STATUS.md`
  (same content as `/sdlc-status`).
- Starting a new feature: replace `feature` with a new object
  (`id`, all steps `todo`, `spec: null`, `plan: null`, `fastPath: null`). Keep
  the finished feature's summary as one line in `docs/RELEASE.md`, not in state.
- Keep `state.json` small. History belongs in git and RELEASE.md, never in state.

## 5. Local-only projects

When `state.json` has `"localOnly": true` (set by `/sdlc-start --local`, for
shared or company repos where sdlc files must not reach git or claude.ai):

- All kit documents live under `docs/sdlc/`: `docs/ROADMAP.md` becomes
  `docs/sdlc/ROADMAP.md`, and the same for ARCHITECTURE, DESIGN, RELEASE,
  RUNBOOK. Specs and plans written by superpowers go under `docs/sdlc/specs/`
  and `docs/sdlc/plans/`. Read every `docs/X.md` path in this kit that way.
- The project rules are in `CLAUDE.local.md`, not `CLAUDE.md`.
- Never commit kit files and never edit tracked team files to add kit content.
- `sdlc-whiteboard` uses its local fallback; `sdlc-ui-design` may use
  self-hosted offline Penpot (`http://localhost:9001`, since design data stays
  local) or its local fallback. Publish to claude.ai only if the user says yes
  for that artifact; record the yes in `artifacts[]` (`"allowedBy": "user"`).

## 6. Dependency check

Before routing to a `superpowers:*` skill, check it is in your available skills.
If not, tell the user: "Thiếu plugin superpowers (`/plugin install superpowers`)".
Then continue with this minimal fallback:
- brainstorming: ask one open question at a time, lay out 2–3 approaches, write the spec, get approval;
- writing-plans: small tasks, each with its test, exact files;
- verification: run the tests and show the output before claiming done.

## 7. Hooks you will see

- SessionStart injects a short `[sdlc-kit]` summary. Trust `state.json` over it if they disagree.
- PostToolUse may say `[sdlc-kit] Spec … đã được duyệt, nhưng bước 3…`: do step 3 before writing-plans (see the hand-off above).
- PreToolUse may warn `[sdlc-kit] Cảnh báo: đang sửa mã nguồn…`. It never blocks.
  When you see it, tell the user plainly and ask: go back to the spec, or take
  the fast path (write the reason into `feature.fastPath`).

## Red flags

| Thought | Reality |
|---|---|
| "Small change, skip the state file" | Fast path still needs `fastPath` written. One line. |
| "User said looks good, mark approved" | Approved means they approved the written doc. |
| "I'll draw the architecture in ASCII" | Use sdlc-whiteboard; ASCII only as fallback. |
| "Release/operate don't apply to this project" | Write `n/a` with the reason, item by item. |
| "Plan order doesn't matter, start with the easy part" | Task 1 is the riskiest slice. Easy parts first hide the failure until the end. |
| "The test is green, so it catches the bug" | Not until you planted the bug and saw it red. Save that output. |
| "Minor finding, I'll just skip it" | Write it down as bác or hoãn with a reason. Silent skips are not allowed. |
| "Everything passed, I'll summarise in chat" | Write the report file; chat scrolls away. |
| "Company repo, but a quick commit of docs/sdlc is fine" | `localOnly` means never. Ask the user first. |
