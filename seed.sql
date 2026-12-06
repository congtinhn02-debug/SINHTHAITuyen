-- ECO-LAB content seed. Safe to re-run: uses upsert on stable IDs.
insert into public.modules (id,title,description,status,sort_order) values
('A','Ổ sinh thái','Ổ sinh thái, chồng lấp, cạnh tranh và phân li ổ sinh thái.','available',1),
('B','Quan hệ sinh thái','Phân biệt các quan hệ hỗ trợ và đối kháng giữa hai loài.','available',2),
('C','Cấu trúc quần xã','Quan hệ dinh dưỡng, chuỗi và lưới thức ăn trong quần xã.','available',3),
('D','Hệ sinh thái','Khám phá các hệ sinh thái tiêu biểu và thành phần của chúng.','available',4)
on conflict (id) do update set title=excluded.title, description=excluded.description, status=excluded.status, sort_order=excluded.sort_order;

insert into public.lessons (id,module_id,title,subtitle,status,sort_order) values
('A01','A','Khám phá ổ sinh thái','Ổ sinh thái theo một nhân tố và ổ sinh thái chung','available',1),
('A02','A','Chồng lấp, cạnh tranh và phân li ổ sinh thái','Đường cong sử dụng nguồn sống – Hình 26.6 SGK','available',2),
('A03','A','Khám phá và vận dụng','Ví dụ bọ rùa sáu chấm và tình huống vận dụng','available',3),
('B01','B','Quan hệ hỗ trợ','Cộng sinh, hợp tác và hội sinh','available',1),
('B02','B','Quan hệ đối kháng','Cạnh tranh, kí sinh và sinh vật ăn sinh vật','available',2),
('B03','B','Nhận diện quan hệ giữa các loài','Phân tích dấu (+), (−), (0) qua tình huống','available',3),
('C01','C','Chuỗi và lưới thức ăn','Mối quan hệ dinh dưỡng trong quần xã','available',1),
('C02','C','Vai trò của các loài','Sinh vật sản xuất, tiêu thụ và phân giải','available',2),
('C03','C','Khi một mắt xích thay đổi','Phân tích tác động trong lưới thức ăn','available',3),
('D01','D','Rừng nhiệt đới Cát Tiên','Hệ sinh thái rừng nhiệt đới Việt Nam','available',1),
('D02','D','Đồng cỏ Serengeti','Hệ sinh thái đồng cỏ nhiệt đới châu Phi','available',2),
('D03','D','Rừng ngập mặn Cần Giờ','Hệ sinh thái vùng cửa sông ven biển','available',3),
('D04','D','Rừng ôn đới Białowieża','Hệ sinh thái rừng ôn đới châu Âu','available',4)
on conflict (id) do update set module_id=excluded.module_id,title=excluded.title,subtitle=excluded.subtitle,status=excluded.status,sort_order=excluded.sort_order;

-- Legacy A04-A07 are retained for historical attempts but removed from the active learning path.
update public.lessons set status='planned' where id in ('A04','A05','A06','A07');
