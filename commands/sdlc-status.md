---
description: Hiện bảng trạng thái 7 bước SDLC và sinh lại docs/sdlc/STATUS.md
---

Talk to the user in Vietnamese.

1. Read `docs/sdlc/state.json`. If missing, suggest `/sdlc-start` and stop.
2. Regenerate `docs/sdlc/STATUS.md` with exactly these sections (overwrite the file; it is generated):

   ```markdown
   # Trạng thái SDLC: <project name>

   _Sinh từ docs/sdlc/state.json bởi /sdlc-status, ngày <today>. Không sửa tay._

   ## Vòng dự án
   | Bước | Trạng thái |
   |---|---|
   | 1. Kế hoạch | <project.phase1> |
   | 3. Kiến trúc tổng | <project.architecture> |
   | 7. Vận hành | <project.operate> |

   ## Tính năng đang làm: <feature.id or "chưa có">
   | Bước | Trạng thái |
   |---|---|
   | 2. Yêu cầu | … |
   | 3. Thiết kế | … |
   | 4. Phát triển | … |
   | 5. Kiểm thử | … |
   | 6. Triển khai | … |

   Spec: <path or —> · Plan: <path or —> · Đường tắt: <fastPath or —>

   Bằng chứng: lát rủi ro <verdict in plan or —> · gài lỗi <✅ if docs/sdlc/evidence/<id>/must-not-break-red.txt exists, else —> · triage <"n nhận · n bác · n hoãn" from review-triage.md, or —> · báo cáo <docs/sdlc/reports/<id>.md or —>
   Chế độ: <"local-only (không commit, không đẩy claude.ai)" if localOnly, else omit this line>

   ## Artifact trên claude.ai
   | Loại | Tiêu đề | Link | Bản trong repo | Đồng bộ lần cuối |
   ```

   Use ✅ done, 🟢 approved, 🟡 in-progress, ⬜ todo, ➖ n/a in front of the values.
3. Print the two tables to the user (not the whole file).
