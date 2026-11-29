---
description: Khởi tạo quy trình SDLC 7 bước cho dự án hiện tại (tạo docs/sdlc/state.json và bộ khung tài liệu)
argument-hint: "[tên dự án] [--local]"
---

Set up the sdlc-kit workflow in the current project. Talk to the user in Vietnamese.

`--local` in `$ARGUMENTS` turns on **local-only** mode, for shared or company
repos where sdlc files must stay on this machine (see skill `sdlc`, section 5).
The rest of `$ARGUMENTS` is the project name.

1. If `docs/sdlc/state.json` already exists, say so, show `/sdlc-status`, and stop.
2. Find the project name (argument `$ARGUMENTS`, else `package.json`/folder name) and the
   source directories (look at the repo: `src/`, `app/`, `lib/`, `server/`, `web/`, … ).
   Propose `sourceGlobs` (e.g. `["src/**", "web/**"]`) and confirm with the user in one question.
   Without `--local`: if the repo has other contributors (`git shortlog -sn` shows
   more than one author) or a company remote, mention `--local` once in that same question.
3. Copy templates from `${CLAUDE_PLUGIN_ROOT}/templates/` into the project (in
   Antigravity: the plugin's `templates/` folder, next to its `skills/` folder):
   - `state.json` → `docs/sdlc/state.json` (fill `sourceGlobs`; `feature` stays `null`;
     `localOnly` = `true` with `--local`, else `false`)
   - `STATUS.md` → `docs/sdlc/STATUS.md`
   - `ROADMAP.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RELEASE.md`, `RUNBOOK.md` → `docs/`
     (with `--local`: → `docs/sdlc/`)
   - `REPORT.md` and `REVIEW-TRIAGE.md` are not copied now; skill `sdlc` uses them per feature.
   Replace `{{PROJECT}}` with the project name and `{{DATE}}` with today's date.
   **Never overwrite** an existing file: list the ones that exist and ask, per file,
   whether to skip, or append the template as a new section. With `--local`, never
   append to a file git already tracks: skip it and say so.
4. Append `${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE-snippet.md` to the project's `CLAUDE.md`
   (create it if missing; skip if it already mentions `sdlc-kit`).
   With `--local`: append to `CLAUDE.local.md` instead, and replace every `docs/X.md`
   path in the copied snippet with `docs/sdlc/X.md`.
   With `--local`, also keep the files out of git without touching the team's
   `.gitignore`: append `docs/sdlc/` and `CLAUDE.local.md` to `.git/info/exclude`
   (create the file if missing; skip lines already there; skip this step if the
   folder is not a git repo and say so). Then run `git status --short` and confirm
   none of the new files show up.
   **Antigravity (Gemini):** skip the snippet; the plugin's `rules/AGENTS.md` already
   carries these rules. With `--local`, still add `docs/sdlc/` to `.git/info/exclude`.
5. If the project already has history (existing code, a progress or roadmap file),
   pre-fill `project.*` and the docs from it instead of leaving them blank, and say
   what you inferred so the user can correct it.
6. Show the result as a short list of created files, then run the logic of `/sdlc-next`.
   Do not commit unless the user asks.
