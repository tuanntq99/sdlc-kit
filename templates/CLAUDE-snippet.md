
## Quy trình SDLC (sdlc-kit)

Dự án này theo quy trình 7 bước của plugin `sdlc-kit`. Trạng thái nằm ở `docs/sdlc/state.json`, bản dễ đọc ở `docs/sdlc/STATUS.md`.

- Bắt đầu session: gõ `/sdlc-next` để biết đang ở bước nào và việc tiếp theo.
- Tính năng mới: brainstorm → spec (có mục yêu cầu phi chức năng) → thiết kế (ưu tiên **Penpot MCP** cho giao diện; dùng whiteboard/design trên `claude.ai` làm dự phòng) → plan → code → test → triển khai.
- **Sau khi spec được duyệt, làm bước 3 (Thiết kế) TRƯỚC khi gọi `superpowers:writing-plans`.** Quy tắc này ghi đè chỉ dẫn "duyệt spec xong thì chỉ gọi writing-plans" của skill brainstorming. Kiến trúc hoặc luồng thay đổi thì dùng `sdlc-kit:sdlc-whiteboard`, có giao diện thì dùng `sdlc-kit:sdlc-ui-design`, không có cả hai thì đặt `feature.steps.design = "n/a"` kèm lý do. Chỉ chuyển sang plan khi bước 3 là `done`, `approved` hoặc `n/a`.
- Spec phải có mục **"Điều chưa chắc nhất"** (kèm cách thử rẻ nhất) và **"Không được hỏng"** (một câu dạng "Nếu X sai thì người dùng bỏ đi").
- Plan: **task 1 là lát rủi ro nhất**, có giới hạn thời gian. Làm xong ghi kết luận "giữ hướng" hoặc "đổi hướng" (tối đa 2 lần), vẫn không ổn thì quay lại spec.
- Kiểm thử: gài lỗi thật để chứng minh test "Không được hỏng" bắt được lỗi, lưu output đỏ vào `docs/sdlc/evidence/<feature-id>/`. Mọi finding review ghi nhận / bác / hoãn kèm lý do vào `review-triage.md` cùng thư mục.
- Triển khai chỉ `done` khi đã có báo cáo `docs/sdlc/reports/<feature-id>.md`.
- Thay đổi nhỏ: được đi đường tắt thẳng vào code, nhưng phải ghi lý do vào `feature.fastPath`.
- Chỉ đánh dấu `approved` khi người dùng đã duyệt tài liệu trong chat.
- Kiến trúc: `docs/ARCHITECTURE.md` · Giao diện: `docs/DESIGN.md` · Phát hành: `docs/RELEASE.md` · Vận hành: `docs/RUNBOOK.md`.
