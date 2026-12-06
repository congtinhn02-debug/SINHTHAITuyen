# ECOVERSE V1.3 – Phạm vi bàn giao

Phiên bản này giữ lại Module A của V1.2 và hoàn thiện nội dung học tập, thao tác mô phỏng định tính cho Module B, C, D.

- Module A: A01–A03 (giữ nguyên nội dung V1.2).
- Module B: B01–B03 (quan hệ hỗ trợ, đối kháng, nhận diện quan hệ).
- Module C: C01–C03 (chuỗi/lưới thức ăn, nhóm sinh vật, thay đổi mắt xích).
- Module D: D01–D04 (Cát Tiên, Serengeti, Cần Giờ, Białowieża).

Đặc tả khoa học và giới hạn mô phỏng B–D nằm trong `MODULES_B_C_D_V1.3.md`.

## Kiểm tra trước khi triển khai
1. `npm install`
2. `npm run test:engine`
3. `npm run build`
4. Kiểm tra từng bài B01–D04 trên desktop và thiết bị di động.
5. Chỉ triển khai sau khi chủ dự án duyệt bản xem trước.

Kết quả kiểm thử logic nội dung tại môi trường đóng gói: 6/6 test đạt. Build chưa được xác nhận vì môi trường hiện tại chưa có dependencies; cần cài đặt dependencies ở môi trường chạy thực tế.
