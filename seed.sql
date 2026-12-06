-- ECO-LAB content seed. Safe to re-run: uses upsert on stable IDs.
insert into public.modules (id,title,description,status,sort_order) values
('A','Ổ sinh thái','Ổ sinh thái, chồng lấp, cạnh tranh và phân li ổ sinh thái.','available',1),
('B','Quan hệ sinh thái','Các quan hệ hỗ trợ và đối kháng trong quần xã.','in-progress',2),
('C','Khám phá loài và tương tác','Sinh vật, tập tính, nguồn thức ăn và tương tác với môi trường.','in-progress',3),
('D','Hệ sinh thái','Bản đồ sinh thái, nhóm sinh vật, dòng năng lượng và mạng lưới thức ăn.','in-progress',4)
on conflict (id) do update set title=excluded.title, description=excluded.description, sort_order=excluded.sort_order;

insert into public.lessons (id,module_id,title,subtitle,status,sort_order) values
('A01','A','Khám phá ổ sinh thái','Ổ sinh thái theo một nhân tố và ổ sinh thái chung','available',1),
('A02','A','Chồng lấp, cạnh tranh và phân li ổ sinh thái','Đường cong sử dụng nguồn sống – Hình 26.6 SGK','available',2),
('A03','A','Khám phá và vận dụng','Ví dụ bọ rùa sáu chấm và tình huống vận dụng','available',3),
('B01','B','Quan hệ hỗ trợ','Cộng sinh, hợp tác và hội sinh','in-progress',1),
('B02','B','Quan hệ đối kháng','Cạnh tranh, kí sinh và sinh vật ăn sinh vật','in-progress',2),
('B03','B','Ức chế – cảm nhiễm','Tác động bất lợi giữa các loài','planned',3),
('C01','C','Bọ rùa sáu đốm','Vòng đời và tập tính ăn rệp','in-progress',1),
('C02','C','Tương tác sinh vật – nguồn sống','Tìm kiếm, tiếp cận và sử dụng tài nguyên','planned',2),
('C03','C','Biến động nguồn sống','Theo dõi tài nguyên qua thời gian mô phỏng','planned',3),
('D01','D','Rừng nhiệt đới Cát Tiên','Hệ sinh thái rừng nhiệt đới Việt Nam','in-progress',1),
('D02','D','Đồng cỏ Serengeti','Quan hệ giữa các loài ăn cỏ và thú săn mồi','planned',2),
('D03','D','Rừng ngập mặn Cần Giờ','Sinh vật và mạng lưới thức ăn vùng triều','planned',3),
('D04','D','Rừng ôn đới Białowieża','Phân bố sinh vật và quan hệ dinh dưỡng','planned',4)
on conflict (id) do update set module_id=excluded.module_id,title=excluded.title,subtitle=excluded.subtitle,sort_order=excluded.sort_order;

-- Legacy A04-A07 are retained for historical attempts but removed from the active learning path.
update public.lessons set status='planned' where id in ('A04','A05','A06','A07');
