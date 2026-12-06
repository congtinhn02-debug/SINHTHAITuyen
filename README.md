# EcoVerse / ECO-LAB – V1.2 source

Website học tập và mô phỏng sinh thái bằng React + TypeScript + Vite. Phiên bản này cập nhật cấu trúc Module A theo hướng tinh gọn còn 3 bài học.

## 1. Yêu cầu
- Node.js 20 trở lên (khuyến nghị)
- npm

## 2. Chạy trên máy tính
```bash
npm install
npm run dev
```
Mở địa chỉ Vite hiển thị trong terminal (thường là `http://localhost:5173`).

## 3. Build và kiểm thử
```bash
npm run build
npm run test:engine
npm run preview
```
Thư mục `dist/` là sản phẩm build. Có thể kết nối repository GitHub với AppJet hoặc một dịch vụ triển khai tương thích; cấu hình build command `npm run build`, output directory `dist`.

## 4. Cấu trúc thư mục
```text
eco-lab-v1/
├── docs/                  # Kiến trúc và đặc tả nội dung
├── public/legacy/         # Prototype HTML cũ để đối chiếu
├── src/
│   ├── app/               # Khung ứng dụng và điều hướng
│   ├── components/        # Biểu đồ, hướng dẫn học tập, thẻ kiến thức
│   ├── data/              # Danh sách module và nội dung nhiệm vụ
│   ├── engine/            # Hàm mô phỏng và kiểm thử
│   ├── lib/               # Kết nối Supabase
│   ├── modules/            # Giao diện mô phỏng
│   ├── styles/            # CSS responsive
│   └── types/             # Kiểu dữ liệu TypeScript
├── supabase/              # Schema, seed và policies hiện có
├── package.json
└── README.md
```

## 5. Module A – cấu trúc mới
- A01 – Khám phá ổ sinh thái.
- A02 – Chồng lấp, cạnh tranh và phân li ổ sinh thái.
- A03 – Khám phá và vận dụng (ví dụ bọ rùa sáu chấm).

Chi tiết xem `docs/MODULE_A_RESTRUCTURE.md`.

## 6. Quy ước dữ liệu
Các đường cong trong mô phỏng hiện tại là dữ liệu giả định phục vụ học tập và được gắn nhãn `ASSUMED`. Không xem chúng là số liệu thực nghiệm. Chồng lấp ổ sinh thái không tự động chứng minh cạnh tranh.

## 7. Supabase
Các tệp `supabase/schema.sql`, `supabase/seed.sql` và `supabase/policies.sql` được giữ lại từ source trước. Không đưa khóa bí mật hoặc tệp `.env` lên GitHub. Nếu cần cấu hình frontend, tạo biến môi trường riêng trên nền tảng triển khai theo hướng dẫn của quản trị dự án.

## 8. Đưa source lên GitHub
1. Giải nén ZIP.
2. Mở thư mục `eco-lab-v1`.
3. Tạo repository GitHub mới (có thể đặt Private).
4. Đưa toàn bộ nội dung bên trong `eco-lab-v1` lên thư mục gốc repository, bao gồm `src/`, `public/`, `docs/`, `supabase/`, `package.json` và các tệp cấu hình.
5. Không chỉ tải ZIP lên repository; AppJet cần đọc được cấu trúc source.
6. Kết nối repository đó với AppJet.

## 9. Giới hạn kiểm thử của gói bàn giao
Gói source được chỉnh sửa trong môi trường hiện tại. Nếu môi trường không có kết nối npm registry, `npm install`/`npm run build` có thể chưa thực hiện được. Hãy chạy lại build sau khi repository được mở trong môi trường có thể cài dependencies.
