# Module A – Cấu trúc nội dung sau tinh gọn

Phiên bản này tổ chức lại Module A từ 7 bài cũ thành 3 bài học. Nội dung được thiết kế theo SGK Sinh học 12 – Kết nối tri thức, Bài 26.

## Cấu trúc mới

| Mã | Tên bài | Nội dung trọng tâm |
|---|---|---|
| A01 | Khám phá ổ sinh thái | Ổ sinh thái theo một nhân tố; ổ sinh thái chung từ nhiều nhân tố |
| A02 | Chồng lấp, cạnh tranh và phân li ổ sinh thái | Đường cong sử dụng nguồn sống (Hình 26.6); chồng lấp; điều kiện cạnh tranh; cạnh tranh loại trừ; phân li ổ sinh thái; vai trò tiến hóa |
| A03 | Khám phá và vận dụng | Ví dụ bọ rùa sáu chấm; các nhân tố liên quan đến ổ sinh thái; câu hỏi vận dụng |

## Mạch học tập A02

1. Quan sát hai đường cong sử dụng nguồn sống.
2. Xem xét điều kiện để sự chồng lấp có thể dẫn đến cạnh tranh.
3. Khám phá hai hệ quả có thể có: cạnh tranh loại trừ và phân li ổ sinh thái.
4. So sánh biểu đồ trước/sau và liên hệ vai trò của tiến hóa qua nhiều thế hệ.

## Quy ước khoa học

- Chồng lấp ổ sinh thái không tự động chứng minh có cạnh tranh.
- Cần xem xét nguồn sống có giới hạn và ảnh hưởng bất lợi giữa các loài.
- Thao tác thay đổi đường cong tức thời chỉ là minh họa cách sử dụng nguồn sống, không phải mô phỏng tiến hóa.
- Các đường cong trong prototype được gắn nhãn `ASSUMED`; không được diễn giải như dữ liệu thực nghiệm.
- Ví dụ bọ rùa sáu chấm được trình bày định tính; không tự gán thông số định lượng khi chưa có nguồn dữ liệu phù hợp.

## Điều chỉnh kỹ thuật

- `src/data/modules.ts`: danh sách Module A còn A01–A03.
- `src/data/learning.ts`: nhiệm vụ và câu hỏi được viết lại theo cấu trúc mới.
- `src/modules/ModuleExplorer.tsx`: mô phỏng tương ứng ba bài học.
- `src/components/LearningGuide.tsx`: khóa bước tiếp theo cho đến khi học sinh nhập câu trả lời ở bước hiện tại; cho phép quay lại bước đã mở.
- `src/app/App.tsx`: khi mở website hoặc chọn Module A sẽ vào thẳng A01.
- Các module B, C, D và cấu hình Supabase hiện có được giữ nguyên.

## Lưu ý dữ liệu học tập cũ

Các lượt học cũ có mã A01–A07 vẫn có thể tồn tại trong `localStorage` hoặc Supabase. Không xóa dữ liệu cũ. Các mã A03–A07 trước đây không còn tương ứng một-một với bài A03 mới; cần coi chúng là lịch sử của cấu trúc cũ, không tự động gộp điểm hoặc câu trả lời nếu chưa có quy tắc chuyển đổi được duyệt.
