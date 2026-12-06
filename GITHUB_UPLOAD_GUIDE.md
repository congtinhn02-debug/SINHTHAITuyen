# Hướng dẫn tải ECOVERSE V1.4 lên GitHub và kết nối AppJet

1. Tải ZIP `ECOVERSE-V1.4-Source.zip` và giải nén.
2. Mở thư mục `ecoverse-v1.4`.
3. Tạo repository GitHub mới (khuyến nghị Private nếu đang phát triển).
4. Tải **toàn bộ nội dung bên trong** thư mục `ecoverse-v1.4` lên thư mục gốc repository. `package.json`, `src/`, `public/`, `docs/`, `supabase/` phải nằm trực tiếp ở root.
5. Không chỉ tải file ZIP lên GitHub; không tải `node_modules` hoặc `dist`.
6. Kết nối repository với AppJet và gửi `APPJET_HANDOFF_PROMPT.md`.
7. Trong AppJet, yêu cầu đọc và phân tích trước; không cho phép tự ý tạo lại dự án, sửa Supabase hoặc deploy.

## Cấu hình build
- Install: `npm install`
- Build: `npm run build`
- Output: `dist`
- Kiểm thử: `npm run test:engine`

Không đưa `.env` hoặc khóa Supabase thật lên GitHub. Chỉ cấu hình biến môi trường trong phần cài đặt an toàn của nền tảng triển khai.
