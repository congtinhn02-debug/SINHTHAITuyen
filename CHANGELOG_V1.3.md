# ECOVERSE V1.3

## Hoàn thiện Module B, C, D
- B: hoàn thiện 3 bài học về quan hệ hỗ trợ, quan hệ đối kháng và nhận diện quan hệ qua dấu tác động.
- C: hoàn thiện 3 bài học về chuỗi/lưới thức ăn, vai trò các nhóm sinh vật và thay đổi một mắt xích.
- D: kích hoạt 4 bài khám phá hệ sinh thái Cát Tiên, Serengeti, Cần Giờ và Białowieża.
- Mỗi bài có 3 nhiệm vụ ngắn, gợi ý và phần hình thành kiến thức.
- Bổ sung thao tác chọn kiểu quan hệ, điều chỉnh kịch bản suy giảm mắt xích và chọn khía cạnh khám phá hệ sinh thái.
- Gắn nhãn trạng thái dữ liệu; không trình bày tình huống giả định như dữ liệu thực nghiệm.
- Giữ nguyên Module A và cấu trúc ứng dụng; nâng phiên bản tiến trình học lên 1.3 để không đánh dấu nhầm các lượt học cũ là đã hoàn thành bài mới; giữ nguyên schema/policy Supabase. Cập nhật seed nội dung B–D; các lượt học cũ không bị xóa.

## Kiểm thử
- `npm run test:engine`: 6/6 kiểm thử đạt.
- `npm run build`: chưa xác nhận trong môi trường đóng gói vì dependencies chưa được cài (`react`, `lucide-react`, typings). Cần chạy `npm install` trước khi build ở môi trường GitHub/AppJet.
