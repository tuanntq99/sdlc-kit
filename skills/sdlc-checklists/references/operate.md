# Checklist vận hành (bước 7)

## Quan sát
1. Log được ghi ở đâu, giữ bao lâu, xem bằng cách nào khi **không** đang có sự cố?
2. Lỗi quan trọng (job thất bại, webhook lỗi, xác thực lỗi) có được ghi lại ở chỗ xem lại được không, hay chỉ in ra console?
3. Có chỉ số hoặc trang trạng thái nào cho biết hệ thống khỏe không?

## Cảnh báo
4. Khi có lỗi lặp lại hoặc job chết, ai được báo và báo qua kênh nào?
5. Có cảnh báo khi gần chạm quota hoặc giới hạn của nền tảng không?

## Sao lưu và khôi phục
6. Dữ liệu được sao lưu ở đâu, bao lâu một lần, tự động hay tay?
7. Đã thử khôi phục từ bản sao lưu ít nhất một lần chưa? Mất bao lâu?

## Bảo mật
8. Secret và token được xoay vòng thế nào, khi nào?
9. Dependency được cập nhật và kiểm lỗ hổng thế nào (Dependabot, `npm audit` hoặc tương đương)?
10. Ai có quyền truy cập bản thật và dữ liệu?

## Chi phí và giới hạn
11. Chi phí hoặc quota đang dùng bao nhiêu so với giới hạn? Xem ở đâu?

## Sự cố
12. Khi có sự cố, các bước đầu tiên là gì (xem log ở đâu, tắt tính năng thế nào, rollback thế nào)? Ghi vào `docs/RUNBOOK.md`.
13. Sau sự cố, ghi lại nguyên nhân và việc phòng tránh ở đâu?

## Tài liệu
14. `docs/RUNBOOK.md` có đủ để một người khác (hoặc một session Claude mới) vận hành hệ thống không?
