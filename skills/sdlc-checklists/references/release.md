# Checklist triển khai (bước 6)

## Trước khi phát hành
1. Có CI chạy test và typecheck khi mở PR hoặc trước khi merge không? Nếu chưa, đề xuất cách tối thiểu cho nền tảng của dự án.
2. Nhánh đã được review và người dùng đã duyệt merge chưa?
3. Version mới là gì (semver hoặc quy ước của dự án)? Đã cập nhật CHANGELOG hoặc `docs/RELEASE.md` chưa? Có gắn git tag không?
4. Có môi trường thử (staging, preview, bản dev riêng) để chạy trước bản thật không? Nếu không, rủi ro là gì?
5. Biến môi trường và secret mới đã được đặt trên môi trường đích chưa (không commit vào repo)?

## Dữ liệu
6. Có migration không? Đã sao lưu hoặc bookmark trước khi chạy chưa? Thứ tự migrate và deploy là gì?
7. Migration có đảo ngược được không? Nếu không, ghi cách khôi phục từ bản sao lưu.

## Phát hành
8. Lệnh hoặc quy trình deploy chính xác là gì? Ai hoặc cái gì chạy nó (tay hay tự động)?
9. Sau deploy kiểm tra gì để biết bản mới chạy đúng (smoke test, health check, một luồng chính)?

## Rollback
10. Quay về bản trước bằng cách nào, mất bao lâu? Đã từng thử chưa?
11. Nếu rollback code mà dữ liệu đã migrate thì sao?

## Sau phát hành
12. Ghi vào `docs/RELEASE.md`: ngày, version, tóm tắt thay đổi, migration, kết quả smoke test, việc còn mở.
13. Tài liệu (README, PROGRESS, ROADMAP) đã cập nhật trạng thái "đã phát hành" chưa?
