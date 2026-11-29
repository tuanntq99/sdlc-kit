# Checklist yêu cầu phi chức năng (bước 2)

Trả lời cho **tính năng đang làm**. Mục nào không áp dụng thì ghi N/A kèm lý do.

## Hiệu năng và giới hạn
1. Thời gian phản hồi chấp nhận được là bao nhiêu (trang, API, job)?
2. Khối lượng dữ liệu dự kiến (số bản ghi, kích thước file, số người dùng đồng thời)?
3. Nền tảng có giới hạn cứng nào (CPU/request, bộ nhớ, quota free tier, rate limit API ngoài)?

## Bảo mật và quyền riêng tư
4. Ai được truy cập tính năng này, xác thực bằng gì?
5. Có dữ liệu nhạy cảm (token, mật khẩu, dữ liệu cá nhân) không? Lưu ở đâu, mã hóa ra sao, có bao giờ trả về client không?
6. Đầu vào từ người dùng hoặc từ dịch vụ ngoài được kiểm tra thế nào (injection, XSS, SSRF)?

## Độ tin cậy
7. Khi dịch vụ ngoài lỗi hoặc chậm thì tính năng làm gì (retry, timeout, báo lỗi)?
8. Thao tác có cần idempotent không (chạy lại job, gửi lại request)?
9. Mất dữ liệu ở đâu thì không chấp nhận được?

## Dữ liệu
10. Có thay đổi schema hoặc migration không? Có phá cấu trúc cũ không, có cần sao lưu trước không?
11. Dữ liệu giữ bao lâu, xóa thế nào?

## Trải nghiệm
12. Ngôn ngữ giao diện, múi giờ, định dạng ngày và số?
13. Dùng trên thiết bị nào (desktop, điện thoại), có cần hỗ trợ bàn phím và trình đọc màn hình không?
14. Các trạng thái rỗng, đang tải và lỗi hiển thị ra sao?

## Vận hành
15. Khi tính năng hỏng thì biết bằng cách nào (log, cảnh báo, người dùng báo)?
16. Có cần cờ bật/tắt hoặc cách rollback riêng không?
