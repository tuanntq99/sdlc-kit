---
name: sdlc-checklists
description: Use in SDLC step 2 (non-functional requirements), step 5 (testing), step 6 (release/deploy) or step 7 (operations/monitoring/backup), or when the user asks whether a project is ready to ship or to run in production. Walks generic, platform-agnostic checklists and records answers in the repo.
---

# sdlc-checklists: generic NFR, test, release and operate checklists

Projects differ a lot, so these are **questions**, not templates. You answer
them for this project, item by item, from the code and the user.

| Checklist | Step | File | Where answers go |
|---|---|---|---|
| NFR | 2 | `references/nfr.md` | the feature spec, section "Yêu cầu phi chức năng" |
| Test | 5 | `references/test.md` | the plan, section "Kiểm thử"; red output and review triage in `docs/sdlc/evidence/<feature-id>/` |
| Release | 6 | `references/release.md` | `docs/RELEASE.md`, one entry per release, linking `docs/sdlc/reports/<feature-id>.md` |
| Operate | 7 | `references/operate.md` | `docs/RUNBOOK.md` |

## How to walk a checklist

1. Read the reference file for the step.
2. Answer what you can from the repo first (configs, CI files, scripts, docs). Cite the file.
3. Ask the user only what the repo cannot answer, one question at a time, most
   important first. Batch trivial yes/no items into one message.
4. Every item ends as one of:
   - ✅ done — with where/how (file, command, link);
   - ❌ missing — with a one-line proposed fix;
   - N/A — **with a reason**. N/A without a reason is not allowed.
5. Write results into the target file. Missing items with real risk become
   tasks in the next feature's plan, not silent notes.
6. Update `docs/sdlc/state.json` (step `done` only when no blocking ❌ remains,
   or the user explicitly accepts the risk — record that sentence).

Keep answers short: one line per item. The checklist is a gate, not an essay.
