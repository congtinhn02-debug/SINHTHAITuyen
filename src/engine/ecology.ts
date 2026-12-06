import type { FoodWebEdge, FoodWebNode, WebImpact } from '../types';

/** Shared, deterministic teaching models. Every default profile here is illustrative. */
export type ResourceDemand = { speciesId: string; demand: number };
export type ResourceAllocation = ResourceDemand & { allocated: number; unmet: number };

/**
 * Đường phản ứng minh họa dạng parabol dung sai: đạt 100% tại giá trị tối ưu,
 * giảm dần về 0 khi cách tối ưu một khoảng bằng `spread`.
 * Đây là mô hình giả định để luyện đọc đồ thị, không phải dữ liệu đo của loài cụ thể.
 */
export function illustrativeResponse(value: number, optimum: number, spread: number): number {
  if (!(spread > 0) || !Number.isFinite(value) || !Number.isFinite(optimum)) return 0;
  const score = 100 * (1 - Math.pow((value - optimum) / spread, 2));
  return Math.max(0, Math.min(100, score));
}

/**
 * Khoảng giá trị mà đường phản ứng minh họa đạt từ 50% trở lên.
 * Kết quả là CALCULATED từ một đường cong ASSUMED, không phải giới hạn sinh thái thực của loài.
 */
export function favorableRange(
  optimum: number,
  spread: number,
  min: number,
  max: number,
  step = 1,
): { min: number; max: number } | null {
  if (!(spread > 0) || !Number.isFinite(min) || !Number.isFinite(max) || min > max) return null;
  const safeStep = step > 0 ? step : 1;
  const hits: number[] = [];
  for (let value = min; value <= max + 1e-9; value += safeStep) {
    if (illustrativeResponse(value, optimum, spread) >= 50) hits.push(Number(value.toFixed(6)));
  }
  if (!hits.length) return null;
  return { min: hits[0], max: hits[hits.length - 1] };
}

/** Allocates one limited resource proportionally to demand; total allocation never exceeds supply. */
export function allocateLimitedResource(supply: number, demands: ResourceDemand[]): ResourceAllocation[] {
  const safeSupply = Math.max(0, Number.isFinite(supply) ? supply : 0);
  const safeDemands = demands.map((item) => ({ ...item, demand: Math.max(0, Number.isFinite(item.demand) ? item.demand : 0) }));
  const totalDemand = safeDemands.reduce((sum, item) => sum + item.demand, 0);
  const ratio = totalDemand > safeSupply && totalDemand > 0 ? safeSupply / totalDemand : 1;
  return safeDemands.map((item) => {
    const allocated = item.demand * ratio;
    return { ...item, allocated, unmet: item.demand - allocated };
  });
}

/** Descriptive overlap of normalized use profiles; not a competition verdict or universal threshold. */
export function descriptiveOverlap(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  const sumA = a.reduce((s, v) => s + Math.max(0, v), 0);
  const sumB = b.reduce((s, v) => s + Math.max(0, v), 0);
  if (sumA === 0 || sumB === 0) return 0;
  return a.reduce((sum, value, i) => sum + Math.min(Math.max(0, value) / sumA, Math.max(0, b[i]) / sumB), 0);
}

/**
 * Suy luận định tính khi một mắt xích suy giảm trong lưới thức ăn đơn giản.
 * Chỉ mô tả hướng có thể xảy ra (tăng/giảm/chưa rõ) dựa trên các cạnh dinh dưỡng,
 * không tính số lượng quần thể và không phải dự báo sinh thái.
 */
export function webImpact(
  nodes: FoodWebNode[],
  edges: FoodWebEdge[],
  selectedId: string,
  level: number,
): WebImpact[] {
  const labelById = new Map(nodes.map((node) => [node.id, node.label]));
  const selectedLabel = labelById.get(selectedId);
  if (!selectedLabel) {
    return nodes.map((node) => ({
      nodeId: node.id,
      direction: 'none',
      direct: false,
      reason: 'Mắt xích được chọn không có trong sơ đồ.',
    }));
  }
  const safeLevel = Number.isFinite(level) ? Math.max(0, Math.min(100, level)) : 0;
  if (safeLevel === 0) {
    return nodes.map((node) => ({
      nodeId: node.id,
      direction: 'none',
      direct: false,
      reason: 'Kịch bản đối chứng: không có mắt xích nào suy giảm.',
    }));
  }

  const prey = new Set(edges.filter((edge) => edge.to === selectedId).map((edge) => edge.from));
  const predators = new Set(edges.filter((edge) => edge.from === selectedId).map((edge) => edge.to));
  const indirect = new Set<string>();
  for (const neighbor of [...prey, ...predators]) {
    for (const edge of edges) {
      if (edge.from === neighbor) indirect.add(edge.to);
      if (edge.to === neighbor) indirect.add(edge.from);
    }
  }

  return nodes.map((node) => {
    if (node.id === selectedId) {
      return {
        nodeId: node.id,
        direction: 'down',
        direct: true,
        reason: `Mắt xích ${selectedLabel} suy giảm trong kịch bản giả định.`,
      };
    }
    if (prey.has(node.id)) {
      return {
        nodeId: node.id,
        direction: 'up',
        direct: true,
        reason: `Giảm áp lực bị ${selectedLabel} ăn trong mô hình đơn giản.`,
      };
    }
    if (predators.has(node.id)) {
      return {
        nodeId: node.id,
        direction: 'down',
        direct: true,
        reason: `Giảm nguồn thức ăn từ ${selectedLabel}.`,
      };
    }
    if (indirect.has(node.id)) {
      return {
        nodeId: node.id,
        direction: 'uncertain',
        direct: false,
        reason: 'Chịu tác động gián tiếp; hướng thay đổi phụ thuộc các quan hệ khác.',
      };
    }
    return {
      nodeId: node.id,
      direction: 'none',
      direct: false,
      reason: 'Không có liên kết dinh dưỡng trực tiếp với mắt xích được chọn trong sơ đồ.',
    };
  });
}
