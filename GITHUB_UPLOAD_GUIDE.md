# Hướng dẫn tải source EcoVerse lên GitHub mới

## Trước khi tải lên
- Giải nén `ECOVERSE-V1.2-Source.zip`.
- Mở thư mục `ecoverse-v1.2` (thư mục gốc của dự án).
- Kiểm tra bên trong có `package.json`, `src/`, `public/`, `docs/`, `supabase/`.

## Tạo repository mới
1. Đăng nhập tài khoản GitHub mới.
2. Chọn **New repository**.
3. Đặt tên, ví dụ `ecoverse-biology-lab`.
4. Chọn **Private** nếu muốn giữ mã nguồn riêng tư.
5. Không cần chọn tạo README, .gitignore hoặc license vì dự án đã có các tệp này.
6. Tạo repository.

## Đưa source lên GitHub bằng giao diện web
1. Mở repository vừa tạo.
2. Chọn **Add file → Upload files**.
3. Mở thư mục `ecoverse-v1.2` trên máy tính.
4. Chọn toàn bộ tệp và thư mục bên trong thư mục này, không chọn riêng thư mục cha.
5. Kéo thả vào vùng tải lên GitHub. Nếu trình duyệt không nhận thư mục, dùng GitHub Desktop để publish folder dự án.
6. Commit changes.

Sau khi tải xong, ở trang đầu repository phải nhìn thấy `package.json`, `src`, `public`, `docs` và `supabase` ngay tại cấp gốc.

## Kết nối AppJet
1. Mở AppJet và đăng nhập.
2. Chọn kết nối GitHub, cấp quyền cho repository mới.
3. Chọn repository `ecoverse-biology-lab`.
4. Yêu cầu AppJet đọc và phân tích source trước; chưa cho phép tự ý ghi đè hoặc tái cấu trúc thêm.
5. Build command: `npm run build`.
6. Output directory: `dist`.

## Bảo mật
- Không tải tệp `.env` có khóa thật lên GitHub.
- `.env.example` chỉ chứa tên biến môi trường trống, không phải thông tin bí mật.
- Chỉ cấu hình `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` trong phần Environment Variables của nền tảng triển khai. Không sử dụng service-role key ở frontend.
