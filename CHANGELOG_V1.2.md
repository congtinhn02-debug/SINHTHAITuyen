# EcoVerse V1.2 – Nội dung cập nhật

- Module A giảm từ 7 bài học xuống 3 bài.
- A01 tập trung ổ sinh thái theo một nhân tố và ổ sinh thái chung.
- A02 gộp đường cong sử dụng nguồn sống, chồng lấp, cạnh tranh, cạnh tranh loại trừ, phân li ổ sinh thái và vai trò tiến hóa.
- A03 chuyển thành bài khám phá/vận dụng ví dụ bọ rùa sáu chấm.
- Luồng nhiệm vụ được viết lại; bước kế tiếp chỉ mở khi học sinh đã nhập câu trả lời ở bước hiện tại.
- Website mở trực tiếp A01.
- Biểu đồ A02 có so sánh trước/sau với cùng nhóm nguồn sống và cùng thang hiển thị.
- Dữ liệu mô phỏng được gắn nhãn ASSUMED; không mô tả dữ liệu minh họa là thực nghiệm.
- Giữ nguyên các tệp schema, policies và cấu trúc Supabase; seed mới đánh dấu A04–A07 cũ là planned thay vì xóa.

## Kiểm thử
- `node --experimental-strip-types --test src/engine/ecology.test.ts src/data/learning.test.ts`: 6/6 test đạt.
- `npm run build`: chưa thể xác nhận thành công vì dependencies React, lucide-react và Vite chưa được cài trong môi trường đóng gói. Lệnh build báo không tìm thấy module; cần chạy `npm install` trong môi trường có npm registry rồi chạy lại build.
