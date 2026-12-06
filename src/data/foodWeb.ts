import type { FoodWebEdge, FoodWebNode, TrophicRole } from '../types';

/**
 * Lưới thức ăn khái quát phục vụ học tập (ASSUMED).
 * Mỗi cạnh đi từ sinh vật làm thức ăn đến sinh vật tiêu thụ; mũi tên trong giao diện vẽ theo đúng chiều này.
 */
export const foodWebNodes: FoodWebNode[] = [
  { id: 'grass', label: 'Cỏ', emoji: '🌱', role: 'producer', trophic: 1, note: 'Thực vật thân thảo, tổng hợp chất hữu cơ nhờ quang hợp.' },
  { id: 'seeds', label: 'Hạt và quả', emoji: '🌾', role: 'producer', trophic: 1, note: 'Phần sinh sản của thực vật, là nguồn thức ăn giàu năng lượng.' },
  { id: 'grasshopper', label: 'Châu chấu', emoji: '🦗', role: 'consumer', trophic: 2, note: 'Động vật ăn thực vật, là con mồi của ếch và chim ăn côn trùng.' },
  { id: 'mouse', label: 'Chuột', emoji: '🐭', role: 'consumer', trophic: 2, note: 'Động vật ăn hạt và phần thực vật, là con mồi của chim săn mồi.' },
  { id: 'frog', label: 'Ếch', emoji: '🐸', role: 'consumer', trophic: 3, note: 'Động vật ăn côn trùng, là con mồi của rắn.' },
  { id: 'insectBird', label: 'Chim ăn côn trùng', emoji: '🐦', role: 'consumer', trophic: 3, note: 'Bắt côn trùng, là con mồi của chim săn mồi.' },
  { id: 'snake', label: 'Rắn', emoji: '🐍', role: 'consumer', trophic: 4, note: 'Động vật ăn thịt, bắt ếch và các động vật nhỏ.' },
  { id: 'hawk', label: 'Chim săn mồi', emoji: '🦅', role: 'consumer', trophic: 4, note: 'Động vật ăn thịt ở đầu lưới thức ăn trong sơ đồ này.' },
];

export const foodWebEdges: FoodWebEdge[] = [
  { from: 'grass', to: 'grasshopper' },
  { from: 'grass', to: 'mouse' },
  { from: 'seeds', to: 'mouse' },
  { from: 'grasshopper', to: 'frog' },
  { from: 'grasshopper', to: 'insectBird' },
  { from: 'frog', to: 'snake' },
  { from: 'mouse', to: 'hawk' },
  { from: 'insectBird', to: 'hawk' },
  { from: 'snake', to: 'hawk' },
];

/** Chuỗi thức ăn đơn giản dùng cho bước đầu của C01. */
export const simpleChainIds = ['grass', 'grasshopper', 'frog', 'snake'];

export const roleLabels: Record<TrophicRole, string> = {
  producer: 'Sinh vật sản xuất',
  consumer: 'Sinh vật tiêu thụ',
  decomposer: 'Sinh vật phân giải',
};

export interface RoleExerciseItem {
  id: string;
  label: string;
  emoji: string;
  answer: TrophicRole;
  explanation: string;
}

/** Bài tập phân loại vai trò; đáp án theo khái niệm SGK, không phải dữ liệu đo. */
export const roleExercise: RoleExerciseItem[] = [
  {
    id: 'plant',
    label: 'Thực vật xanh',
    emoji: '🌿',
    answer: 'producer',
    explanation: 'Tự tổng hợp chất hữu cơ từ chất vô cơ nhờ năng lượng ánh sáng.',
  },
  {
    id: 'alga',
    label: 'Tảo',
    emoji: '🟢',
    answer: 'producer',
    explanation: 'Có khả năng quang hợp, tổng hợp chất hữu cơ từ chất vô cơ.',
  },
  {
    id: 'rabbit',
    label: 'Thỏ',
    emoji: '🐇',
    answer: 'consumer',
    explanation: 'Lấy chất hữu cơ từ thực vật, không tự tổng hợp chất hữu cơ.',
  },
  {
    id: 'fox',
    label: 'Cáo',
    emoji: '🦊',
    answer: 'consumer',
    explanation: 'Lấy chất hữu cơ bằng cách ăn các sinh vật khác.',
  },
  {
    id: 'mushroom',
    label: 'Nấm',
    emoji: '🍄',
    answer: 'decomposer',
    explanation: 'Phân giải xác và chất thải hữu cơ, góp phần đưa chất vô cơ trở lại môi trường.',
  },
  {
    id: 'bacteria',
    label: 'Vi khuẩn phân giải',
    emoji: '🧫',
    answer: 'decomposer',
    explanation: 'Phân giải chất hữu cơ thành chất đơn giản hơn; nhiều vi khuẩn là sinh vật phân giải điển hình.',
  },
];

export function foodWebNodeById(id: string): FoodWebNode | undefined {
  return foodWebNodes.find((node) => node.id === id);
}
