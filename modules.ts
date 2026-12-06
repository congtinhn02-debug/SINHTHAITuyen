import type { ModuleDefinition } from '../types';

/** Module A được tinh gọn còn 3 bài học theo mạch kiến thức SGK Sinh học 12 – Kết nối tri thức, Bài 26. */
export const modules: ModuleDefinition[] = [
  {
    id: 'A', title: 'Ổ sinh thái', subtitle: 'Niche ecology',
    description: 'Khám phá ổ sinh thái, sự chồng lấp, cạnh tranh và phân li ổ sinh thái qua các nhiệm vụ mô phỏng.',
    status: 'available',
    units: [
      { id: 'A01', title: 'Khám phá ổ sinh thái', subtitle: 'Ổ sinh thái theo một nhân tố và ổ sinh thái chung', status: 'available' },
      { id: 'A02', title: 'Chồng lấp, cạnh tranh và phân li ổ sinh thái', subtitle: 'Đường cong sử dụng nguồn sống – Hình 26.6 SGK', status: 'available' },
      { id: 'A03', title: 'Khám phá và vận dụng', subtitle: 'Ví dụ bọ rùa sáu chấm và tình huống vận dụng', status: 'available' },
    ],
  },
  {
    id: 'B', title: 'Quan hệ sinh thái', subtitle: 'Ecological interactions',
    description: 'Phân biệt các quan hệ hỗ trợ và đối kháng giữa hai loài qua dấu hiệu tác động và ví dụ.', status: 'available',
    units: [
      { id: 'B01', title: 'Quan hệ hỗ trợ', subtitle: 'Cộng sinh, hợp tác và hội sinh', status: 'available' },
      { id: 'B02', title: 'Quan hệ đối kháng', subtitle: 'Cạnh tranh, kí sinh và sinh vật ăn sinh vật', status: 'available' },
      { id: 'B03', title: 'Nhận diện quan hệ giữa các loài', subtitle: 'Phân tích dấu (+), (−), (0) qua tình huống', status: 'available' },
    ],
  },
  {
    id: 'C', title: 'Cấu trúc quần xã', subtitle: 'Community structure',
    description: 'Khám phá cấu trúc quần xã, quan hệ dinh dưỡng và ảnh hưởng khi thành phần loài thay đổi.', status: 'available',
    units: [
      { id: 'C01', title: 'Chuỗi và lưới thức ăn', subtitle: 'Mối quan hệ dinh dưỡng trong quần xã', status: 'available' },
      { id: 'C02', title: 'Vai trò của các loài', subtitle: 'Sinh vật sản xuất, tiêu thụ và phân giải', status: 'available' },
      { id: 'C03', title: 'Khi một mắt xích thay đổi', subtitle: 'Phân tích tác động trong lưới thức ăn', status: 'available' },
    ],
  },
  {
    id: 'D', title: 'Hệ sinh thái', subtitle: 'Ecosystem explorer',
    description: 'So sánh các hệ sinh thái tiêu biểu, nhận biết thành phần và mối liên hệ giữa sinh vật với môi trường.', status: 'available',
    units: [
      { id: 'D01', title: 'Rừng nhiệt đới Cát Tiên', subtitle: 'Hệ sinh thái rừng nhiệt đới Việt Nam', status: 'available' },
      { id: 'D02', title: 'Đồng cỏ Serengeti', subtitle: 'Hệ sinh thái đồng cỏ nhiệt đới châu Phi', status: 'available' },
      { id: 'D03', title: 'Rừng ngập mặn Cần Giờ', subtitle: 'Hệ sinh thái vùng cửa sông ven biển', status: 'available' },
      { id: 'D04', title: 'Rừng ôn đới Białowieża', subtitle: 'Hệ sinh thái rừng ôn đới châu Âu', status: 'available' },
    ],
  },
];
