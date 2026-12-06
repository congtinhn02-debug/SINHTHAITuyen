# Prompt bàn giao cho AppJet – EcoVerse V1.2

Hãy kết nối và đọc repository EcoVerse V1.2 này. Đây là source đã được cập nhật cấu trúc Module A từ 7 bài còn 3 bài.

Trước tiên, hãy đọc:
- `README.md`
- `CHANGELOG_V1.2.md`
- `docs/MODULE_A_RESTRUCTURE.md`
- `docs/ARCHITECTURE.md`
- `GITHUB_UPLOAD_GUIDE.md`

## Yêu cầu khi tiếp nhận
1. Phân tích cấu trúc source và xác nhận Module A đang có đúng A01, A02, A03.
2. Xác nhận website mở trực tiếp A01.
3. Xác nhận A02 đã gộp đường cong sử dụng nguồn sống, chồng lấp, cạnh tranh, cạnh tranh loại trừ, phân li ổ sinh thái và vai trò tiến hóa thành một luồng học tập.
4. Xác nhận các bước học tập được mở tuần tự sau khi học sinh nhập câu trả lời.
5. Xác nhận biểu đồ trước/sau của A02 dùng cùng nhóm nguồn sống và thang giá trị.
6. Xác nhận các dữ liệu minh họa được gắn nhãn ASSUMED và không bị mô tả như dữ liệu thực nghiệm.
7. Kiểm tra các tệp Supabase hiện có; không thay đổi schema, policies, seed hoặc dữ liệu từ xa nếu chưa giải thích rõ tác động và được chủ dự án đồng ý.

## Ràng buộc bắt buộc
- Không tạo lại dự án từ đầu.
- Không tự ý thay đổi thuật toán mô phỏng, cấu trúc Supabase, phân quyền, hoặc dữ liệu người dùng.
- Không xóa A04–A07 khỏi cơ sở dữ liệu từ xa; chúng được giữ trạng thái planned để bảo toàn lịch sử tham chiếu.
- Không ghi đè source trước khi tạo checkpoint/commit dự phòng.
- Không tự ý mở rộng nội dung vượt SGK Sinh học 12 – Kết nối tri thức, Bài 26.

## Kiểm thử và triển khai
- Cài dependencies bằng `npm install`.
- Chạy `npm run test:engine`.
- Chạy `npm run build` và xử lý lỗi thực sự phát sinh từ source.
- Báo cáo rõ kết quả; không tuyên bố build thành công nếu chưa chạy thành công.
- Chỉ triển khai sau khi chủ dự án xác nhận bản preview.

Build command: `npm run build`
Output directory: `dist`
