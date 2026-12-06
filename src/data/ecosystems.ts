import type { EcosystemProfile } from '../types';

/**
 * Hồ sơ hệ sinh thái khái quát phục vụ học tập.
 * Các mô tả thành phần là TEXTBOOK; các "giai đoạn" chỉ là tình huống định tính,
 * không phải số liệu khảo sát hay dự báo định lượng.
 */
export const ecosystems: Record<string, EcosystemProfile> = {
  D01: {
    id: 'D01',
    name: 'Rừng nhiệt đới Cát Tiên',
    location: 'Việt Nam',
    icon: '🌳',
    dataStatus: 'TEXTBOOK',
    dataNote:
      'Mô tả định tính các nhóm thành phần; không thay thế dữ liệu điều tra. Mức phân mảnh là tình huống giả định để thảo luận.',
    focus: {
      environment: {
        label: 'Điều kiện vô sinh',
        tag: 'Môi trường',
        detail:
          'Khí hậu nhiệt đới gió mùa; ánh sáng, nước và đất biến đổi theo địa hình, mùa và kiểu rừng.',
        question: 'Nhân tố vô sinh nào có thể giới hạn sự phân bố của sinh vật tại đây?',
      },
      producers: {
        label: 'Sinh vật sản xuất',
        tag: 'Thực vật',
        detail:
          'Cây gỗ thường xanh và rụng lá, cây bụi, dây leo và thảm cỏ tùy kiểu sinh cảnh.',
        question:
          'Sinh vật sản xuất chuyển năng lượng ánh sáng thành năng lượng hóa học trong chất hữu cơ như thế nào?',
      },
      consumers: {
        label: 'Sinh vật tiêu thụ',
        tag: 'Động vật',
        detail:
          'Nhiều nhóm côn trùng, chim, thú và bò sát; thành phần cụ thể phụ thuộc sinh cảnh.',
        question: 'Sinh vật tiêu thụ nhận vật chất và năng lượng từ những nguồn thức ăn nào?',
      },
      decomposers: {
        label: 'Sinh vật phân giải',
        tag: 'Vi khuẩn, nấm',
        detail:
          'Vi khuẩn và nấm phân giải xác, chất thải hữu cơ, góp phần đưa chất vô cơ trở lại môi trường.',
        question:
          'Nếu thiếu sinh vật phân giải, xác và chất thải hữu cơ sẽ tích lũy và chu trình vật chất bị ảnh hưởng ra sao?',
      },
    },
    phase: {
      label: 'Mức độ phân mảnh sinh cảnh (tình huống giả định)',
      note: 'Chỉ là mô tả định tính để thảo luận, không phải số liệu diện tích rừng.',
      options: [
        {
          id: 'contiguous',
          label: 'Liền mạch',
          summary: 'Sinh cảnh liên tục, các nhóm sinh vật có thể di chuyển giữa các vùng.',
          changes: [
            'Nơi ở và nguồn thức ăn phân bố rộng hơn.',
            'Khả năng di chuyển, trao đổi cá thể giữa các vùng thuận lợi hơn.',
            'Ít bị ảnh hưởng bởi ranh giới mảnh rừng.',
          ],
        },
        {
          id: 'moderate',
          label: 'Chia cắt vừa',
          summary: 'Một phần sinh cảnh bị chia cắt bởi đường đi, khu canh tác hoặc khu dân cư.',
          changes: [
            'Một số tuyến di chuyển bị thu hẹp.',
            'Ranh giới rừng chịu nhiều tác động từ bên ngoài hơn.',
            'Một số loài cần lãnh thổ rộng có thể giảm.',
          ],
        },
        {
          id: 'severe',
          label: 'Phân mảnh mạnh',
          summary: 'Sinh cảnh còn lại thành các mảnh nhỏ, cách xa nhau.',
          changes: [
            'Diện tích sinh cảnh và nguồn thức ăn bị thu hẹp.',
            'Quần thể nhỏ, cách li nên ít trao đổi cá thể.',
            'Nguy cơ suy giảm đa dạng sinh học cao hơn.',
          ],
        },
      ],
    },
  },
  D02: {
    id: 'D02',
    name: 'Đồng cỏ Serengeti',
    location: 'Tanzania và Kenya',
    icon: '🦒',
    dataStatus: 'TEXTBOOK',
    dataNote:
      'Mô tả khái quát hệ sinh thái đồng cỏ nhiệt đới; thay đổi theo mùa được trình bày định tính, không phải số liệu đo.',
    focus: {
      environment: {
        label: 'Điều kiện vô sinh',
        tag: 'Môi trường',
        detail: 'Khí hậu nhiệt đới có mùa mưa và mùa khô rõ; lượng mưa biến động theo mùa.',
        question: 'Nhân tố vô sinh nào có thể giới hạn sự phân bố của sinh vật tại đây?',
      },
      producers: {
        label: 'Sinh vật sản xuất',
        tag: 'Thực vật',
        detail: 'Các loài cỏ và cây thân thảo đồng cỏ.',
        question:
          'Sinh vật sản xuất chuyển năng lượng ánh sáng thành năng lượng hóa học trong chất hữu cơ như thế nào?',
      },
      consumers: {
        label: 'Sinh vật tiêu thụ',
        tag: 'Động vật',
        detail: 'Thú ăn cỏ như linh dương, ngựa vằn và thú ăn thịt như sư tử.',
        question: 'Sinh vật tiêu thụ nhận vật chất và năng lượng từ những nguồn thức ăn nào?',
      },
      decomposers: {
        label: 'Sinh vật phân giải',
        tag: 'Vi khuẩn, nấm',
        detail:
          'Vi khuẩn và nấm phân giải xác, chất thải hữu cơ, góp phần đưa chất vô cơ trở lại môi trường.',
        question:
          'Nếu thiếu sinh vật phân giải, xác và chất thải hữu cơ sẽ tích lũy và chu trình vật chất bị ảnh hưởng ra sao?',
      },
    },
    phase: {
      label: 'Mùa trong năm (mô tả định tính)',
      note: 'Không hiển thị lượng mưa hay số lượng cá thể vì chưa có nguồn số liệu kèm điều kiện khảo sát.',
      options: [
        {
          id: 'wet',
          label: 'Mùa mưa',
          summary: 'Nước dồi dào hơn, thảm cỏ sinh trưởng thuận lợi.',
          changes: [
            'Thú ăn cỏ có thể phân bố gần các vùng có nước và cỏ xanh.',
            'Nguồn thức ăn dồi dào hơn cho động vật ăn cỏ.',
            'Động vật ăn thịt có thể theo con mồi.',
          ],
        },
        {
          id: 'dry',
          label: 'Mùa khô',
          summary: 'Nước khan hiếm, nhiều vùng cỏ khô và giảm chất lượng.',
          changes: [
            'Thú ăn cỏ có thể di chuyển xa để tìm nước và cỏ.',
            'Áp lực cạnh tranh quanh nguồn nước tăng.',
            'Con mồi tập trung hơn có thể ảnh hưởng đến hoạt động săn mồi.',
          ],
        },
      ],
    },
  },
  D03: {
    id: 'D03',
    name: 'Rừng ngập mặn Cần Giờ',
    location: 'Việt Nam',
    icon: '🌱',
    dataStatus: 'TEXTBOOK',
    dataNote:
      'Mô tả khái quát vùng cửa sông ven biển, chịu ảnh hưởng thủy triều và độ mặn. Chế độ triều được trình bày định tính.',
    focus: {
      environment: {
        label: 'Điều kiện vô sinh',
        tag: 'Môi trường',
        detail: 'Thủy triều, độ mặn biến đổi, nền bùn và nước lợ/ven biển.',
        question: 'Nhân tố vô sinh nào có thể giới hạn sự phân bố của sinh vật tại đây?',
      },
      producers: {
        label: 'Sinh vật sản xuất',
        tag: 'Thực vật',
        detail: 'Các loài cây ngập mặn như đước, mắm, bần và các loài cây chịu mặn khác.',
        question:
          'Sinh vật sản xuất chuyển năng lượng ánh sáng thành năng lượng hóa học trong chất hữu cơ như thế nào?',
      },
      consumers: {
        label: 'Sinh vật tiêu thụ',
        tag: 'Động vật',
        detail: 'Cá, giáp xác, thân mềm, chim và các động vật ven biển.',
        question: 'Sinh vật tiêu thụ nhận vật chất và năng lượng từ những nguồn thức ăn nào?',
      },
      decomposers: {
        label: 'Sinh vật phân giải',
        tag: 'Vi khuẩn, nấm',
        detail:
          'Vi khuẩn và nấm phân giải xác, chất thải hữu cơ, góp phần đưa chất vô cơ trở lại môi trường.',
        question:
          'Nếu thiếu sinh vật phân giải, xác và chất thải hữu cơ sẽ tích lũy và chu trình vật chất bị ảnh hưởng ra sao?',
      },
    },
    phase: {
      label: 'Chế độ thủy triều (mô tả định tính)',
      note: 'Đặc điểm thích nghi rễ, hô hấp và kiếm ăn thay đổi tùy loài và tùy vị trí trong vùng triều.',
      options: [
        {
          id: 'high',
          label: 'Khi triều dâng',
          summary: 'Nước mặn xâm nhập, nền bùn bị ngập.',
          changes: [
            'Một số động vật vùng triều di chuyển hoặc ẩn trú.',
            'Độ mặn và mức ngập thay đổi theo vị trí.',
            'Cây ngập mặn trao đổi khí theo đặc điểm thích nghi tùy loài.',
          ],
        },
        {
          id: 'low',
          label: 'Khi triều rút',
          summary: 'Nền bùn lộ ra, nhiều sinh vật hoạt động kiếm ăn.',
          changes: [
            'Độ ẩm bề mặt và độ mặn biến động mạnh hơn.',
            'Chim và động vật ăn đáy có thể tận dụng vùng bãi triều.',
            'Một số sinh vật phải chịu được khô tạm thời.',
          ],
        },
      ],
    },
  },
  D04: {
    id: 'D04',
    name: 'Rừng ôn đới Białowieża',
    location: 'Ba Lan và Belarus',
    icon: '🌲',
    dataStatus: 'TEXTBOOK',
    dataNote:
      'Mô tả khái quát hệ sinh thái rừng ôn đới theo mùa. Thay đổi theo mùa là định tính, không phải số liệu khí hậu.',
    focus: {
      environment: {
        label: 'Điều kiện vô sinh',
        tag: 'Môi trường',
        detail: 'Khí hậu ôn đới; nhiệt độ và điều kiện ánh sáng thay đổi theo mùa.',
        question: 'Nhân tố vô sinh nào có thể giới hạn sự phân bố của sinh vật tại đây?',
      },
      producers: {
        label: 'Sinh vật sản xuất',
        tag: 'Thực vật',
        detail: 'Rừng hỗn giao gồm cây lá rộng như sồi, trăn và một số loài cây lá kim.',
        question:
          'Sinh vật sản xuất chuyển năng lượng ánh sáng thành năng lượng hóa học trong chất hữu cơ như thế nào?',
      },
      consumers: {
        label: 'Sinh vật tiêu thụ',
        tag: 'Động vật',
        detail: 'Động vật ăn cỏ, thú ăn thịt, chim và côn trùng; có thể kể bò rừng châu Âu.',
        question: 'Sinh vật tiêu thụ nhận vật chất và năng lượng từ những nguồn thức ăn nào?',
      },
      decomposers: {
        label: 'Sinh vật phân giải',
        tag: 'Vi khuẩn, nấm',
        detail:
          'Vi khuẩn và nấm phân giải xác, chất thải hữu cơ, góp phần đưa chất vô cơ trở lại môi trường.',
        question:
          'Nếu thiếu sinh vật phân giải, xác và chất thải hữu cơ sẽ tích lũy và chu trình vật chất bị ảnh hưởng ra sao?',
      },
    },
    phase: {
      label: 'Mùa trong năm (mô tả định tính)',
      note: 'Mức độ rụng lá và hoạt động của động vật thay đổi tùy loài, tùy năm và tùy vị trí.',
      options: [
        {
          id: 'spring',
          label: 'Mùa xuân',
          summary: 'Nhiệt độ tăng, nhiều cây ra lá và sinh trưởng trở lại.',
          changes: [
            'Ánh sáng và nhiệt độ thuận lợi hơn cho quang hợp.',
            'Động vật hoạt động và sinh sản nhiều hơn.',
          ],
        },
        {
          id: 'summer',
          label: 'Mùa hạ',
          summary: 'Ánh sáng và nhiệt độ cao, thực vật sinh trưởng mạnh.',
          changes: [
            'Côn trùng và chim hoạt động mạnh.',
            'Nguồn thức ăn cho nhiều nhóm động vật dồi dào hơn.',
          ],
        },
        {
          id: 'autumn',
          label: 'Mùa thu',
          summary: 'Nhiều cây lá rộng rụng lá, nguồn thức ăn thay đổi.',
          changes: [
            'Lượng thức ăn và nơi trú ẩn thay đổi.',
            'Một số động vật tích trữ năng lượng trước mùa đông.',
          ],
        },
        {
          id: 'winter',
          label: 'Mùa đông',
          summary: 'Nhiệt độ thấp, nhiều cây rụng lá.',
          changes: [
            'Một số động vật ngủ đông hoặc giảm hoạt động.',
            'Một số loài vẫn kiếm ăn, phụ thuộc nguồn thức ăn còn lại.',
          ],
        },
      ],
    },
  },
};

export function ecosystemFor(unitId: string): EcosystemProfile | undefined {
  return ecosystems[unitId];
}
