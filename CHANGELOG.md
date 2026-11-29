# Thay đổi

## 0.3.0 — 2026-11-29

Chạy được trên Gemini (Antigravity). Cùng một repo, cài bằng `agy plugin install https://github.com/tuanntq99/sdlc-kit`.

- Hook nhận cả payload Antigravity (camelCase, `toolCall.args`, `conversationId`) và trả đúng định dạng của nó: `injectSteps` khi mở phiên, `decision: "allow"` ở PreToolUse, `{}` ở PostToolUse. Hành vi trên Claude Code không đổi.
- Antigravity không đưa lời nhắc giữa phiên của hook tới model, nên ở đó tóm tắt đầu phiên kèm luôn điều cần tránh (sửa code khi spec chưa duyệt, viết plan khi chưa làm bước 3).
- `rules/AGENTS.md`: quy tắc quy trình cho Antigravity, kèm ghi chú lệnh thành skill, vị trí template, không có Artifact claude.ai.
- `/sdlc-start`: trên Antigravity không ghi snippet vào dự án.
- Lint kiểm `rules/AGENTS.md` (tối đa 24.000 byte). 9 test mới cho định dạng Antigravity (tổng 41).
- Đã chạy thử thật bằng `agy -p`: tóm tắt và lời nhắc đầu phiên tới được Gemini, rules được nạp.

## 0.2.0 — 2026-11-29

"Xong" phải có bằng chứng trong repo. Lấy ý từ quy trình 100x-engineer-skill, giữ vai trò điều phối vòng đời và hook vẫn chỉ nhắc.

- Rủi ro trước: spec có mục "Điều chưa chắc nhất"; task 1 của plan là lát rủi ro nhất, có kết luận giữ hướng / đổi hướng (tối đa 2 lần, sau đó quay lại spec).
- Không được hỏng: spec có một câu "Nếu X sai thì người dùng bỏ đi"; checklist test thêm bước gài lỗi thật và lưu output đỏ vào `docs/sdlc/evidence/<feature-id>/must-not-break-red.txt`.
- Triage review: template mới `REVIEW-TRIAGE.md`, mỗi finding nhận / bác / hoãn kèm lý do.
- Báo cáo tính năng: template mới `REPORT.md` → `docs/sdlc/reports/<feature-id>.md`; bước 6 chỉ `done` khi có báo cáo, RELEASE.md link sang.
- Chế độ local-only: `/sdlc-start --local` đặt tài liệu trong `docs/sdlc/`, quy tắc vào `CLAUDE.local.md`, ẩn qua `.git/info/exclude`; whiteboard/design dùng bản local trừ khi người dùng cho phép; `state.json` có `localOnly`; hook SessionStart nhắc chế độ này.
- `/sdlc-next` và `/sdlc-status` kiểm và hiện các bằng chứng mới. Lint kiểm hai template mới và `localOnly`.
- 2 test mới (tổng 32).

**Dự án đã chạy `/sdlc-start` ở bản cũ:** chép các dòng quy tắc mới từ `templates/CLAUDE-snippet.md` vào `CLAUDE.md` của dự án và thêm `"localOnly": false` vào `docs/sdlc/state.json`.

## 0.1.1 — 2026-11-20

Sửa lỗi quy trình nhảy từ spec thẳng sang plan, bỏ qua bước thiết kế.

- Hook mới `PostToolUse` (`hooks/post-spec-approved.mjs`): khi spec vừa được ghi với `Trạng thái: Đã duyệt` mà bước 3 chưa xong, nhắc Claude chuyển sang `sdlc-whiteboard` / `sdlc-ui-design` (hoặc ghi `n/a`) trước khi gọi `superpowers:writing-plans`. Chỉ nhắc, một lần mỗi session cho mỗi tính năng.
- `templates/CLAUDE-snippet.md`: thêm quy tắc "duyệt spec xong thì làm bước 3 trước khi viết plan", ghi đè chỉ dẫn mặc định của `superpowers:brainstorming`.
- Skill `sdlc`: thêm mục chuyển tiếp spec → thiết kế → plan.
- 14 test mới (tổng 30).

**Dự án đã chạy `/sdlc-start` ở bản 0.1.0:** chép lại dòng quy tắc mới từ `templates/CLAUDE-snippet.md` vào `CLAUDE.md` của dự án.

## 0.1.0 — 2026-11-19

Bản đầu tiên.

- Skill `sdlc` điều phối 7 bước SDLC với vòng dự án, vòng tính năng và đường tắt cho thay đổi nhỏ.
- Skill `sdlc-whiteboard` và `sdlc-ui-design`: tạo artifact Whiteboard và Design trên claude.ai, đọc comment, đồng bộ về `docs/ARCHITECTURE.md` và `docs/DESIGN.md`.
- Skill `sdlc-checklists` với bốn checklist chung: yêu cầu phi chức năng, kiểm thử, triển khai, vận hành.
- Lệnh `/sdlc-start`, `/sdlc-next`, `/sdlc-status`.
- Hook SessionStart (tóm tắt trạng thái) và PreToolUse (cảnh báo một lần, không chặn), viết bằng Node.
- Bộ khung tài liệu tiếng Việt và script lint cấu trúc plugin.
