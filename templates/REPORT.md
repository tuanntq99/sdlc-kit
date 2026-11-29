# Báo cáo tính năng: {{FEATURE}}

_Bước 6. Viết trước khi đánh dấu `release = done`. Mỗi tính năng một file `docs/sdlc/reports/<feature-id>.md`. Chỉ ghi điều đã kiểm được, kèm đường dẫn hoặc lệnh. Thiếu bằng chứng thì ghi rõ "chưa kiểm", không viết như đã xong._

**Kết luận:** Sẵn sàng phát hành | Tạm được | Cần làm thêm
**Vì sao:** <!-- 1-2 câu -->

## Xem trước tiên
<!-- Những gì người đọc cần biết ngay: check đang fail, finding chưa xử lý, thứ chưa kiểm được. Không có thì ghi "Không có". -->

## Chạy và thử
- Lệnh chạy: `<lệnh>` · URL/preview: <!-- nếu có -->
- Thử trước (2-4 bước):
  1. 

## Kiểm tra
| Hạng mục | Kết quả | Bằng chứng |
|---|---|---|
| Test tự động | <!-- n pass / n fail --> | `<lệnh test>` |
| Typecheck / lint | | |
| Không được hỏng | <!-- câu "Nếu X sai thì người dùng bỏ đi" --> | test `<tên>` · output đỏ khi gài lỗi: `docs/sdlc/evidence/<feature-id>/must-not-break-red.txt` |
| Lát rủi ro nhất | <!-- giữ hướng / đổi hướng n/2 --> | plan, task 1 |
| Review | <!-- n finding: n nhận · n bác · n hoãn --> | `docs/sdlc/evidence/<feature-id>/review-triage.md` |
| Thử tay | <!-- n bước đạt / n bước lỗi --> | mục "Kiểm thử" trong plan |
| Ảnh chụp (nếu có giao diện) | | `docs/sdlc/evidence/<feature-id>/` |

## Yêu cầu trong spec
<!-- Mỗi yêu cầu một dòng: ✅ xong (bằng chứng) · ➖ bỏ (lý do) · ⏳ còn mở -->
- 

## Việc hoãn và việc tiếp theo
<!-- Finding đã hoãn (defer), mục ❌ của checklist, yêu cầu có khả năng đến tiếp -->
- 
