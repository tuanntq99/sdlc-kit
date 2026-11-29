---
description: Cho biết dự án đang ở bước nào của SDLC, còn thiếu bằng chứng gì và việc tiếp theo
---

Use the `sdlc-kit:sdlc` skill's rules. Talk to the user in Vietnamese. Keep the answer short.

1. Read `docs/sdlc/state.json`. If missing, suggest `/sdlc-start` and stop.
2. Report in this shape (no more than ~12 lines):

   ```
   Dự án: <tên> · Tính năng: <feature.id hoặc "chưa có">
   Bước hiện tại: <n. tên bước> (<trạng thái>)
   Còn thiếu: <bằng chứng còn thiếu, theo bảng ở skill sdlc, mỗi mục một dòng>
   Việc tiếp theo: <đúng một việc> → dùng <skill>
   ```

3. Check evidence on disk, not just the state values: e.g. the spec file exists and
   contains `Trạng thái: Đã duyệt` plus the sections `Điều chưa chắc nhất` and
   `Không được hỏng`; plan tasks are ticked and the plan has a `Lát rủi ro:` verdict
   after task 1; step 5 has `docs/sdlc/evidence/<feature-id>/must-not-break-red.txt`
   and `review-triage.md`; step 6 has `docs/sdlc/reports/<feature-id>.md` and a
   RELEASE.md entry. In a `localOnly` project read the docs under `docs/sdlc/`.
   If state and disk disagree, say so and propose the correction (do not silently fix).
4. Drift: for each `artifacts[]` entry with a `url`, if `syncedAt` is null or older
   than 14 days, remind that the repo copy (`mirror`) may be stale.
5. Project loop: if `project.phase1` is not done, or no feature is active and
   `project.operate` is `todo` while a release exists in RELEASE.md, mention it as
   a second, lower-priority item.
6. Ask whether to start the next action now.
