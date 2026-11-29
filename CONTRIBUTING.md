# Đóng góp cho sdlc-kit

Cảm ơn bạn muốn góp sức. Tài liệu này dành cho người sửa chính plugin, không phải người dùng plugin.

## Chuẩn bị

```sh
git clone https://github.com/tuanntq99/sdlc-kit.git
claude plugin marketplace add ./sdlc-kit
claude plugin install sdlc-kit@sdlc-kit --scope user
cd sdlc-kit
```

Cần Node 22 trở lên. Plugin không có dependency nào.

## Trước khi mở pull request

```sh
npm test                    # test cho ba hook (node:test)
npm run lint                # manifest, frontmatter, template, đường dẫn hook
claude plugin validate .    # kiểm tra chính thức của Claude Code
```

Cả ba phải sạch.

- Sửa hook (`hooks/*.mjs`, `hooks/lib/`): viết test trong `tests/` trước, thấy test đỏ rồi mới sửa code. Hook không bao giờ được chặn tool hay làm hỏng session: lỗi thì im lặng và thoát mã 0.
- Sửa skill, lệnh hoặc template: giữ giọng văn tiếng Việt ngắn gọn của các file hiện có. Thêm template mới thì thêm tên nó vào danh sách trong `tests/lint-plugin.mjs`.
- Sau khi sửa, chạy `claude plugin marketplace update sdlc-kit` và mở session mới để thử thật.

## Phát hành bản mới

1. Tăng version ở cả `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` (hai chỗ) và `package.json`. Lint kiểm các chỗ này khớp nhau.
2. Ghi mục mới ở đầu `CHANGELOG.md`, kèm hướng dẫn nâng cấp nếu dự án đã chạy `/sdlc-start` cần sửa gì.
3. Cập nhật badge version và số test trong `README.md`.

## Tài liệu thiết kế

- Spec gốc: [`docs/specs/2026-11-19-sdlc-kit-design.md`](docs/specs/2026-11-19-sdlc-kit-design.md)
- Plan triển khai: [`docs/plans/2026-11-19-sdlc-kit.md`](docs/plans/2026-11-19-sdlc-kit.md)
