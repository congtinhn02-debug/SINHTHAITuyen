# ECOVERSE V1.4 – Source hoàn thiện Module A–D

Website học tập và mô phỏng sinh thái bằng React + TypeScript + Vite. V1.4 giữ Module A đã tinh gọn và hoàn thiện nội dung, nhiệm vụ tương tác cho Module B, C, D.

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
npm run typecheck
npm run build
npm run test:engine
npm run preview
```
Thư mục `dist/` là sản phẩm build. Có thể kết nối repository GitHub với AppJet hoặc một dịch vụ triển khai tương thích; cấu hình build command `npm run build`, output directory `dist`.

## 4. Cấu trúc thư mục
```text
ecoverse-v1.4/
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

## 5. Cấu trúc nội dung Module A–D
- A01 – Khám phá ổ sinh thái.
- A02 – Chồng lấp, cạnh tranh và phân li ổ sinh thái.
- A03 – Khám phá và vận dụng (ví dụ bọ rùa sáu chấm).
- B01–B03 – Quan hệ hỗ trợ, đối kháng và nhận diện quan hệ sinh thái.
- C01–C03 – Chuỗi/lưới thức ăn, vai trò các nhóm sinh vật và biến động mắt xích.
- D01–D04 – Rừng Cát Tiên, đồng cỏ Serengeti, rừng ngập mặn Cần Giờ và rừng ôn đới Białowieża.

Chi tiết Module A xem `docs/MODULE_A_RESTRUCTURE.md`; chi tiết B–D xem `docs/MODULES_B_C_D_V1.4.md`.

## 6. Quy ước dữ liệu
Dữ liệu được phân loại theo `TEXTBOOK`, `ASSUMED`, `EMPIRICAL` và `CALCULATED`. Các đường cong A01/A02, sơ đồ C01/C02 và kịch bản C03 là giả định hoặc sơ đồ khái quát phục vụ học tập, không phải số liệu thực nghiệm hay dự báo. Năng lượng truyền một chiều; vật chất tuần hoàn. Chồng lấp ổ sinh thái không tự động chứng minh cạnh tranh.

## 7. Supabase
Các tệp `supabase/schema.sql`, `supabase/seed.sql` và `supabase/policies.sql` được giữ lại từ source trước. Không đưa khóa bí mật hoặc tệp `.env` lên GitHub. Nếu cần cấu hình frontend, tạo biến môi trường riêng trên nền tảng triển khai theo hướng dẫn của quản trị dự án.

## 8. Đưa source lên GitHub
1. Giải nén ZIP.
2. Mở thư mục `ecoverse-v1.4`.
3. Tạo repository GitHub mới (có thể đặt Private).
4. Đưa toàn bộ nội dung bên trong `ecoverse-v1.4` lên thư mục gốc repository, bao gồm `src/`, `public/`, `docs/`, `supabase/`, `package.json` và các tệp cấu hình.
5. Không chỉ tải ZIP lên repository; AppJet cần đọc được cấu trúc source.
6. Kết nối repository đó với AppJet.

## 9. Giới hạn kiểm thử của gói bàn giao
Gói source đã được cài dependencies, chạy typecheck, kiểm thử engine và build thành công trong môi trường AppJet. Trên máy khác, hãy chạy `npm install` trước khi build. Thư mục `dist/` không được đưa lên Git; nền tảng triển khai tự build từ source.

## 10. Trạng thái kiểm thử V1.4
- `npm run typecheck`: đạt.
- `npm run test:engine`: 9/9 kiểm thử đạt (Module A–D, phân bổ nguồn sống, chồng lấp, khoảng thuận lợi, suy luận lưới thức ăn).
- `npm run build`: đạt, sinh `dist/` (CSS ~31 kB, JS ~470 kB trước gzip).
- Kiểm tra trình duyệt cục bộ: trang chủ và trang bài học tải không lỗi; Module B hiển thị bảng quan hệ và chọn được đáp án tình huống; Module C hiển thị sơ đồ lưới thức ăn tương tác.
- `npm audit`/quét phụ thuộc: 161 gói, 0 cảnh báo mức cao hoặc nghiêm trọng tại thời điểm kiểm tra.

Lưu ý: phản hồi của bài luyện đọc dấu chỉ hiện sau khi bấm nút “Kiểm tra cách đọc dấu”, không hiện ngay khi chọn đáp án.
