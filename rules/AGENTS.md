# sdlc-kit (Antigravity)

Quy tắc này chỉ áp dụng khi workspace có `docs/sdlc/state.json`. Không có file đó thì bỏ qua toàn bộ, trừ khi người dùng gọi skill khởi tạo (`/sdlc-start`).

## Quy trình

Dự án theo quy trình 7 bước của plugin `sdlc-kit`. Trạng thái ở `docs/sdlc/state.json`, bản dễ đọc ở `docs/sdlc/STATUS.md`. Skill `sdlc` điều phối; đọc nó khi bắt đầu một tính năng hoặc khi người dùng hỏi việc tiếp theo.

- Tính năng mới: brainstorm → spec (có mục yêu cầu phi chức năng) → thiết kế → plan → code → test → triển khai.
- **Sau khi spec được duyệt, làm bước 3 (Thiết kế) TRƯỚC khi viết plan.** Quy tắc này đứng trên chỉ dẫn "duyệt spec xong thì chỉ gọi writing-plans" của skill brainstorming. Kiến trúc hoặc luồng thay đổi thì dùng skill `sdlc-whiteboard`, có giao diện thì dùng `sdlc-ui-design`, không có cả hai thì đặt `feature.steps.design = "n/a"` kèm lý do.
- Spec phải có mục **"Điều chưa chắc nhất"** (kèm cách thử rẻ nhất) và **"Không được hỏng"** (một câu dạng "Nếu X sai thì người dùng bỏ đi").
- Plan: **task 1 là lát rủi ro nhất**, có giới hạn thời gian. Làm xong ghi "giữ hướng" hoặc "đổi hướng" (tối đa 2 lần), vẫn không ổn thì quay lại spec.
- Kiểm thử: gài lỗi thật để chứng minh test "Không được hỏng" bắt được lỗi, lưu output đỏ vào `docs/sdlc/evidence/<feature-id>/`. Mọi finding review ghi nhận / bác / hoãn kèm lý do vào `review-triage.md` cùng thư mục.
- Triển khai chỉ `done` khi đã có báo cáo `docs/sdlc/reports/<feature-id>.md`.
- Thay đổi nhỏ: được đi đường tắt thẳng vào code, nhưng phải ghi lý do vào `feature.fastPath`.
- Chỉ đánh dấu `approved` khi người dùng đã duyệt tài liệu trong chat.

## Khác biệt khi chạy trong Antigravity

Các skill của sdlc-kit viết cho Claude Code. Khi đọc chúng ở đây:

- **Lệnh là skill.** `/sdlc-start`, `/sdlc-next`, `/sdlc-status` là các skill `sdlc-kit-cmd-sdlc-start`, `sdlc-kit-cmd-sdlc-next`, `sdlc-kit-cmd-sdlc-status`. `$ARGUMENTS` là phần người dùng gõ sau tên lệnh.
- **Template** nằm ở thư mục `templates/` của plugin, cạnh thư mục `skills/` (thường là `~/.gemini/config/plugins/sdlc-kit/templates/`). Đọc `${CLAUDE_PLUGIN_ROOT}/templates/` là thư mục đó.
- **Không ghi quy tắc vào dự án.** File này đã mang quy tắc sdlc-kit cho mọi workspace. Bỏ qua bước nối snippet vào `CLAUDE.md` / `CLAUDE.local.md` của `/sdlc-start`. Với `--local`, vẫn thêm `docs/sdlc/` vào `.git/info/exclude`.
- **Không có Artifact claude.ai.** `sdlc-whiteboard` và `sdlc-ui-design` luôn dùng bản dự phòng local (Mermaid trong `ARCHITECTURE.md`, mô tả và mockup HTML trong `DESIGN.md` / `design/`).
- **Superpowers.** Tên như `superpowers:brainstorming`, `superpowers:writing-plans` là các skill cùng tên của plugin superpowers. Thiếu plugin đó thì làm theo phần dự phòng rút gọn trong skill `sdlc`.
- **Hook chỉ nhắc, và chỉ ở đầu phiên.** Tóm tắt `[sdlc-kit]` đầu phiên kèm luôn điều cần tránh lúc này (sửa code khi spec chưa duyệt, viết plan khi chưa làm bước 3). Trong phiên không có nhắc thêm, nên tự kiểm `docs/sdlc/state.json` trước khi sửa code hoặc viết plan, và nói rõ với người dùng nếu đang đi lệch quy trình.
