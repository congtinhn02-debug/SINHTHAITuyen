import type { ModuleDefinition } from '../types';

/** Module A được tinh gọn còn 3 bài học theo mạch kiến thức SGK Sinh học 12 – Kết nối tri thức, Bài 26. */
export const modules: ModuleDefinition[] = [
  {
    id: 'A', title: 'Ổ sinh thái', subtitle: 'Niche ecology',
    description: 'Khám phá ổ sinh thái, sự chồng lấp, cạnh tranh và phân li ổ sinh thái qua các nhiệm vụ mô phỏng.',
    status: 'available',
    units: [
      {
        id: 'A01', title: 'Khám phá ổ sinh thái', subtitle: 'Ổ sinh thái theo một nhân tố và ổ sinh thái chung', status: 'available',
        dataStatus: ['ASSUMED', 'CALCULATED'],
        dataNote: 'Hai đường cong phản ứng là giả định để luyện đọc; khoảng thuận lợi hiển thị được tính từ chính đường cong đó.',
      },
      {
        id: 'A02', title: 'Chồng lấp, cạnh tranh và phân li ổ sinh thái', subtitle: 'Đường cong sử dụng nguồn sống – Hình 26.6 SGK', status: 'available',
        dataStatus: ['ASSUMED', 'CALCULATED'],
        dataNote: 'Giá trị sử dụng nguồn sống là giả định theo Hình 26.6; chỉ số chồng lấp và phân bổ nguồn sống được tính từ các giá trị đó.',
      },
      {
        id: 'A03', title: 'Khám phá và vận dụng', subtitle: 'Ví dụ bọ rùa sáu chấm và tình huống vận dụng', status: 'available',
        dataStatus: ['TEXTBOOK'],
        dataNote: 'Khung phân tích định tính theo ví dụ SGK; không gán số liệu định lượng khi chưa có nguồn phù hợp.',
      },
    ],
  },
  {
    id: 'B', title: 'Quan hệ sinh thái', subtitle: 'Ecological interactions',
    description: 'Phân biệt các quan hệ hỗ trợ và đối kháng giữa hai loài qua dấu hiệu tác động và ví dụ.', status: 'available',
    units: [
      {
        id: 'B01', title: 'Quan hệ hỗ trợ', subtitle: 'Cộng sinh, hợp tác và hội sinh', status: 'available',
        dataStatus: ['TEXTBOOK'],
        dataNote: 'Khái niệm và ví dụ định tính theo SGK; mức độ gắn bó chỉ mô tả định tính, không phải thang đo thực nghiệm.',
      },
      {
        id: 'B02', title: 'Quan hệ đối kháng', subtitle: 'Cạnh tranh, kí sinh, sinh vật ăn sinh vật và ức chế – cảm nhiễm', status: 'available',
        dataStatus: ['TEXTBOOK'],
        dataNote: 'Phân loại theo dấu tác động; một tình huống thực tế cần được xét trong bối cảnh cụ thể.',
      },
      {
        id: 'B03', title: 'Nhận diện quan hệ giữa các loài', subtitle: 'Phân tích dấu (+), (−), (0) qua tình huống', status: 'available',
        dataStatus: ['TEXTBOOK'],
        dataNote: 'Tình huống luyện tập là ví dụ khái quát; đáp án phân loại theo khái niệm SGK, không phải suy luận từ dữ liệu đo.',
      },
    ],
  },
  {
    id: 'C', title: 'Cấu trúc quần xã', subtitle: 'Community structure',
    description: 'Khám phá cấu trúc quần xã, quan hệ dinh dưỡng và ảnh hưởng khi thành phần loài thay đổi.', status: 'available',
    units: [
      {
        id: 'C01', title: 'Chuỗi và lưới thức ăn', subtitle: 'Mối quan hệ dinh dưỡng trong quần xã', status: 'available',
        dataStatus: ['ASSUMED'],
        dataNote: 'Sơ đồ khái quát phục vụ học tập, không phải lưới thức ăn hoàn chỉnh của một địa điểm cụ thể.',
      },
      {
        id: 'C02', title: 'Vai trò của các loài', subtitle: 'Sinh vật sản xuất, tiêu thụ và phân giải', status: 'available',
        dataStatus: ['ASSUMED'],
        dataNote: 'Sơ đồ dòng vật chất – năng lượng là mô hình khái quát; khái niệm vai trò theo SGK Sinh học 12.',
      },
      {
        id: 'C03', title: 'Khi một mắt xích thay đổi', subtitle: 'Phân tích tác động trong lưới thức ăn', status: 'available',
        dataStatus: ['ASSUMED'],
        dataNote: 'Mức suy giảm là nút điều chỉnh giả định; hướng tác động chỉ là suy luận định tính từ các cạnh dinh dưỡng.',
      },
    ],
  },
  {
    id: 'D', title: 'Hệ sinh thái', subtitle: 'Ecosystem explorer',
    description: 'So sánh các hệ sinh thái tiêu biểu, nhận biết thành phần và mối liên hệ giữa sinh vật với môi trường.', status: 'available',
    units: [
      {
        id: 'D01', title: 'Rừng nhiệt đới Cát Tiên', subtitle: 'Hệ sinh thái rừng nhiệt đới Việt Nam', status: 'available',
        dataStatus: ['TEXTBOOK'],
        dataNote: 'Mô tả khái quát thành phần hệ sinh thái; mức phân mảnh là tình huống giả định để thảo luận.',
      },
      {
        id: 'D02', title: 'Đồng cỏ Serengeti', subtitle: 'Hệ sinh thái đồng cỏ nhiệt đới châu Phi', status: 'available',
        dataStatus: ['TEXTBOOK'],
        dataNote: 'Mô tả khái quát; thay đổi theo mùa được trình bày định tính, không phải số liệu khảo sát.',
      },
      {
        id: 'D03', title: 'Rừng ngập mặn Cần Giờ', subtitle: 'Hệ sinh thái vùng cửa sông ven biển', status: 'available',
        dataStatus: ['TEXTBOOK'],
        dataNote: 'Mô tả khái quát vùng cửa sông ven biển; chế độ triều và độ mặn được trình bày định tính.',
      },
      {
        id: 'D04', title: 'Rừng ôn đới Białowieża', subtitle: 'Hệ sinh thái rừng ôn đới châu Âu', status: 'available',
        dataStatus: ['TEXTBOOK'],
        dataNote: 'Mô tả khái quát hệ sinh thái rừng ôn đới; thay đổi theo mùa là định tính, không phải số liệu khí hậu.',
      },
    ],
  },
];
