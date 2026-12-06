import type { InteractionInfo, InteractionKey, SignScenario } from '../types';

/**
 * Dấu tác động theo đúng thứ tự [loài 1, loài 2].
 * Nội dung khái niệm theo SGK Sinh học 12; ví dụ chỉ mang tính minh họa.
 */
export const interactions: Record<InteractionKey, InteractionInfo> = {
  mutual: {
    key: 'mutual',
    name: 'Cộng sinh',
    signs: ['+', '+'],
    group: 'support',
    summary:
      'Hai loài cùng có lợi và quan hệ gắn bó chặt chẽ; nhiều trường hợp sự tồn tại của một loài phụ thuộc vào loài kia.',
    example: 'Vi khuẩn cố định đạm sống trong nốt sần rễ cây họ Đậu; nấm rễ cộng sinh với cây.',
    binding: 3,
    bindingLabel: 'Gắn bó chặt, thường phụ thuộc',
  },
  cooperation: {
    key: 'cooperation',
    name: 'Hợp tác',
    signs: ['+', '+'],
    group: 'support',
    summary:
      'Hai loài cùng có lợi nhưng quan hệ không nhất thiết bắt buộc; mỗi loài vẫn có thể tồn tại khi không có loài kia.',
    example: 'Chim sáo bắt ve trên cơ thể trâu; cả hai đều có lợi trong tình huống này.',
    binding: 1,
    bindingLabel: 'Cùng có lợi, không bắt buộc',
  },
  commensal: {
    key: 'commensal',
    name: 'Hội sinh',
    signs: ['+', '0'],
    group: 'support',
    summary: 'Một loài được lợi, loài kia không được lợi cũng không bị hại rõ trong tình huống xét.',
    example: 'Phong lan bám trên thân cây gỗ để nhận ánh sáng; cây gỗ không bị ảnh hưởng rõ.',
    binding: 0,
    bindingLabel: 'Không gắn bó, một phía được lợi',
  },
  competition: {
    key: 'competition',
    name: 'Cạnh tranh',
    signs: ['−', '−'],
    group: 'antagonistic',
    summary:
      'Hai loài cùng khai thác nguồn sống giới hạn nên đều chịu bất lợi. Cần có nhu cầu trùng lặp đối với nguồn sống giới hạn; chỉ cùng sống trong một khu vực chưa đủ kết luận.',
    example: 'Hai loài thực vật cùng cạnh tranh ánh sáng, nước hoặc muối khoáng.',
  },
  parasitism: {
    key: 'parasitism',
    name: 'Kí sinh',
    signs: ['+', '−'],
    group: 'antagonistic',
    summary:
      'Sinh vật kí sinh sống trên hoặc trong cơ thể vật chủ, lấy nguồn sống từ vật chủ; kí sinh có lợi, vật chủ bị hại.',
    example: 'Giun kí sinh trong đường tiêu hóa vật chủ.',
  },
  predation: {
    key: 'predation',
    name: 'Sinh vật ăn sinh vật',
    signs: ['+', '−'],
    group: 'antagonistic',
    summary:
      'Một loài bắt và sử dụng loài khác làm thức ăn; sinh vật ăn có lợi, sinh vật bị ăn chịu bất lợi. Khác kí sinh ở cách tác động và thời gian gắn với vật chủ/con mồi.',
    example: 'Ếch bắt và ăn châu chấu.',
  },
  amensal: {
    key: 'amensal',
    name: 'Ức chế – cảm nhiễm',
    signs: ['0', '−'],
    group: 'antagonistic',
    summary:
      'Một loài tiết chất hoặc gây điều kiện bất lợi làm loài khác bị ức chế, trong khi bản thân hầu như không bị ảnh hưởng rõ.',
    example: 'Một số vi sinh vật tiết chất ức chế sự phát triển của vi sinh vật khác.',
  },
};

export const interactionOrder: InteractionKey[] = [
  'mutual',
  'cooperation',
  'commensal',
  'competition',
  'parasitism',
  'predation',
  'amensal',
];

export function interactionList(group?: 'support' | 'antagonistic'): InteractionInfo[] {
  return interactionOrder
    .map((key) => interactions[key])
    .filter((item) => (group ? item.group === group : true));
}

export function signsText(key: InteractionKey): string {
  const info = interactions[key];
  return `(${info.signs[0]}/${info.signs[1]})`;
}

/** Tình huống luyện đọc dấu; đáp án là phân loại khái niệm theo SGK, không phải suy luận từ dữ liệu đo. */
export const signScenarios: SignScenario[] = [
  {
    id: 'S1',
    scenario:
      'Vi khuẩn cố định đạm sống trong nốt sần rễ cây họ Đậu. Cả hai bên đều có lợi và sự tồn tại gắn bó chặt chẽ.',
    species: ['Vi khuẩn cố định đạm', 'Cây họ Đậu'],
    answer: 'mutual',
    explanation: 'Hai loài cùng có lợi và gắn bó chặt chẽ → cộng sinh (+/+).',
  },
  {
    id: 'S2',
    scenario:
      'Chim sáo bắt ve trên lưng trâu. Chim có thức ăn, trâu giảm ve kí sinh; hai loài vẫn có thể sống độc lập.',
    species: ['Chim sáo', 'Trâu'],
    answer: 'cooperation',
    explanation: 'Hai loài cùng có lợi nhưng không bắt buộc phải có nhau → hợp tác (+/+).',
  },
  {
    id: 'S3',
    scenario: 'Phong lan bám trên thân cây gỗ để nhận ánh sáng; cây gỗ không bị ảnh hưởng rõ.',
    species: ['Phong lan', 'Cây gỗ'],
    answer: 'commensal',
    explanation: 'Một loài được lợi, loài kia không lợi cũng không hại rõ → hội sinh (+/0).',
  },
  {
    id: 'S4',
    scenario: 'Hai loài chim cùng cần một số hốc cây khan hiếm để làm tổ trong cùng khu rừng.',
    species: ['Loài chim 1', 'Loài chim 2'],
    answer: 'competition',
    explanation:
      'Hai loài có nhu cầu trùng lặp đối với nguồn sống giới hạn → có khả năng cạnh tranh (−/−). Cần thêm bằng chứng về tác động bất lợi thực tế.',
  },
  {
    id: 'S5',
    scenario: 'Giun sống trong ruột vật chủ và lấy chất dinh dưỡng từ vật chủ; vật chủ bị hại.',
    species: ['Giun', 'Vật chủ'],
    answer: 'parasitism',
    explanation: 'Sinh vật sống trong cơ thể vật chủ và lấy nguồn sống từ vật chủ → kí sinh (+/−).',
  },
  {
    id: 'S6',
    scenario: 'Ếch bắt và ăn châu chấu.',
    species: ['Ếch', 'Châu chấu'],
    answer: 'predation',
    explanation: 'Một loài bắt và ăn loài khác → sinh vật ăn sinh vật (+/−).',
  },
  {
    id: 'S7',
    scenario:
      'Một loài vi sinh vật tiết chất làm chậm phát triển của loài vi sinh vật khác; bản thân nó hầu như không bị ảnh hưởng.',
    species: ['Vi sinh vật tiết chất', 'Vi sinh vật bị ức chế'],
    answer: 'amensal',
    explanation: 'Một bên gần như không bị ảnh hưởng, bên kia bị bất lợi → ức chế – cảm nhiễm (0/−).',
  },
];
