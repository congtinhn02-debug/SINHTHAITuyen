# Prompt bàn giao cho AppJet – ECOVERSE V1.4

Hãy kết nối repository ECOVERSE V1.4 và đọc source hiện có. Không tạo lại dự án.

## Đọc trước
- `README.md`
- `CHANGELOG_V1.4.md`
- `docs/MODULE_A_RESTRUCTURE.md`
- `docs/MODULES_B_C_D_V1.4.md`
- `docs/ARCHITECTURE.md`
- `GITHUB_UPLOAD_GUIDE.md`

## Kiểm tra Module B
1. B01 có cộng sinh, hợp tác, hội sinh; dấu và phân biệt mức độ gắn bó phải đúng.
2. B02 có cạnh tranh, kí sinh, sinh vật ăn sinh vật, ức chế – cảm nhiễm.
3. B03 giúp học sinh đọc dấu (+), (−), (0), không kết luận cạnh tranh chỉ vì hai loài sống cùng khu vực.
4. Dấu tác động phải đúng thứ tự loài 1 và loài 2.

## Kiểm tra Module C
1. Mũi tên chuỗi thức ăn hướng từ sinh vật làm thức ăn đến sinh vật tiêu thụ.
2. Phân biệt sinh vật sản xuất, tiêu thụ, phân giải.
3. Phân biệt vật chất tuần hoàn với năng lượng truyền một chiều và giảm dần.
4. C03 cho phép chọn mắt xích và mức biến động giả định; không thể hiện số lượng quần thể hoặc dự báo thực tế.

## Kiểm tra Module D
1. D01–D04 có mô tả đúng mức khái quát cho Cát Tiên, Serengeti, Cần Giờ và Białowieża.
2. Bộ lọc trọng tâm làm nổi bật đúng thành phần và hiển thị câu hỏi quan sát phù hợp.
3. Không khái quát một kiểu thích nghi cho mọi loài; không thêm số liệu thực nghiệm không có nguồn.

## Kiểm thử và giới hạn
- Chạy `npm install`, `npm run test:engine`, `npm run build`.
- Kiểm tra responsive và luồng trả lời tuần tự trên desktop/mobile.
- Không thay đổi schema, policies, seed hoặc dữ liệu Supabase từ xa khi chưa được chủ dự án chấp thuận.
- Tạo checkpoint/commit trước mọi chỉnh sửa; báo cáo lỗi và kết quả thực tế, không tuyên bố build thành công nếu chưa chạy thành công.
- Chỉ triển khai sau khi chủ dự án duyệt bản preview.

Build command: `npm run build`
Output directory: `dist`
