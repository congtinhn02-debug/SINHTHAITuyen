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
    description: 'Khám phá các mối quan hệ hỗ trợ và đối kháng giữa các loài trong quần xã.', status: 'in-progress',
    units: [
      { id: 'B01', title: 'Quan hệ hỗ trợ', subtitle: 'Cộng sinh, hợp tác và hội sinh', status: 'in-progress' },
      { id: 'B02', title: 'Quan hệ đối kháng', subtitle: 'Cạnh tranh, kí sinh và sinh vật ăn sinh vật', status: 'in-progress' },
      { id: 'B03', title: 'Ức chế – cảm nhiễm', subtitle: 'Tác động bất lợi giữa các loài', status: 'planned' },
    ],
  },
  {
    id: 'C', title: 'Khám phá loài và tương tác', subtitle: 'Species & interactions',
    description: 'Quan sát sinh vật, tập tính, nguồn thức ăn và sự tương tác trong môi trường sống.', status: 'in-progress',
    units: [
      { id: 'C01', title: 'Bọ rùa sáu đốm', subtitle: 'Vòng đời và tập tính ăn rệp', status: 'in-progress' },
      { id: 'C02', title: 'Tương tác sinh vật – nguồn sống', subtitle: 'Tìm kiếm, tiếp cận và sử dụng tài nguyên', status: 'planned' },
      { id: 'C03', title: 'Biến động nguồn sống', subtitle: 'Theo dõi tài nguyên qua thời gian mô phỏng', status: 'planned' },
    ],
  },
  {
    id: 'D', title: 'Hệ sinh thái', subtitle: 'Ecosystem explorer',
    description: 'Khám phá bản đồ sinh thái, các nhóm sinh vật, dòng năng lượng và mạng lưới thức ăn.', status: 'in-progress',
    units: [
      { id: 'D01', title: 'Rừng nhiệt đới Cát Tiên', subtitle: 'Hệ sinh thái rừng nhiệt đới Việt Nam', status: 'in-progress' },
      { id: 'D02', title: 'Đồng cỏ Serengeti', subtitle: 'Quan hệ giữa các loài ăn cỏ và thú săn mồi', status: 'planned' },
      { id: 'D03', title: 'Rừng ngập mặn Cần Giờ', subtitle: 'Sinh vật và mạng lưới thức ăn vùng triều', status: 'planned' },
      { id: 'D04', title: 'Rừng ôn đới Białowieża', subtitle: 'Phân bố sinh vật và quan hệ dinh dưỡng', status: 'planned' },
    ],
  },
];
