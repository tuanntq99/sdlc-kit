# Checklist kiểm thử (bước 5)

## Tự động
1. Toàn bộ test chạy sạch? Ghi lệnh và số test pass/fail.
2. Typecheck và lint sạch (nếu dự án có)?
3. Mỗi yêu cầu trong spec có ít nhất một test chứng minh không? Liệt kê yêu cầu chưa có test.
4. Các trường hợp biên trong mục "Review Focus" của plan đã có test chưa?
5. Test có gọi dịch vụ thật không? Nếu có, đã mock hoặc tách thành bộ test riêng chưa?

## Thủ công
6. Những gì test tự động **không** kiểm được (giao diện, kéo thả, thiết bị thật, tích hợp thật) đã liệt kê thành bước thử tay chưa?
7. Đã thử tay trên môi trường gần thật nhất có thể (staging hoặc bản dev với dữ liệu giống thật) chưa? Ghi kết quả từng bước.
8. Đã thử trên các thiết bị và trình duyệt mục tiêu chưa?
9. Đã thử luồng lỗi chưa (mất mạng, dịch vụ ngoài trả lỗi, dữ liệu rỗng hoặc quá dài)?

## Hồi quy
10. Tính năng cũ liên quan còn chạy đúng không (thử nhanh các luồng chính)?
11. Migration chạy được trên bản sao dữ liệu thật chưa?

## Không được hỏng (chứng minh test bắt được lỗi)
12. Câu "Không được hỏng" trong spec đã có test riêng chưa? Ghi tên test.
13. Đã gài lỗi thật cho câu đó chưa? Cách làm: sửa tạm đúng chỗ code mà câu đó phụ thuộc (đổi phép tính, bỏ một điều kiện, xóa một bước), chạy test, thấy test **đỏ và báo đúng lỗi**, rồi hoàn tác bằng git. Lưu output đỏ vào `docs/sdlc/evidence/<feature-id>/must-not-break-red.txt` (kèm dòng ghi đã gài lỗi gì). Test vẫn xanh khi đã gài lỗi nghĩa là test không kiểm điều đó: sửa test, không sửa cách gài.
14. Sau khi hoàn tác, toàn bộ test xanh trở lại chưa? `git status` sạch phần code đã gài chưa?

## Triage review
15. Mọi finding của review đã nằm trong `docs/sdlc/evidence/<feature-id>/review-triage.md` (theo `templates/REVIEW-TRIAGE.md`) với quyết định nhận / bác / hoãn kèm lý do chưa?
16. Finding "nhận" đã sửa và có commit hoặc test chứng minh chưa? Finding "hoãn" đã ghi vào ROADMAP hoặc plan sau chưa? Không còn finding chặn phát hành nào bị hoãn?

## Tồn đọng
17. Còn đợt thử tay nào của các version trước chưa chạy không? Nếu còn, ghi rõ và cân nhắc dừng thêm tính năng mới cho đến khi chạy xong.
