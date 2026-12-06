import { useId } from 'react';
import type { FoodWebEdge, FoodWebNode, ImpactDirection, WebImpact } from '../types';

const impactFill: Record<ImpactDirection, string> = {
  up: '#dff0e4',
  down: '#fbe4d8',
  uncertain: '#fdf0d5',
  none: '#eef2ef',
};

const impactStroke: Record<ImpactDirection, string> = {
  up: '#2f7d5b',
  down: '#c2410c',
  uncertain: '#b7791f',
  none: '#b9c6bd',
};

const impactText: Record<ImpactDirection, string> = {
  up: 'tăng',
  down: 'giảm',
  uncertain: 'chưa rõ',
  none: 'không đổi rõ',
};

export default function FoodWebDiagram({
  nodes,
  edges,
  selectedId,
  impacts,
  onSelect,
  compact = false,
}: {
  nodes: FoodWebNode[];
  edges: FoodWebEdge[];
  selectedId?: string;
  impacts?: WebImpact[];
  onSelect?: (id: string) => void;
  compact?: boolean;
}) {
  const rawId = useId();
  const markerId = `arrow-${rawId.replace(/[^a-zA-Z0-9-]/g, '')}`;
  const impactById = new Map((impacts ?? []).map((item) => [item.nodeId, item]));
  const levels: Array<1 | 2 | 3 | 4> = [1, 2, 3, 4];
  const groups = levels.map((level) => nodes.filter((node) => node.trophic === level));
  const rowHeight = compact ? 76 : 84;
  const width = 640;
  const height = Math.max(1, ...groups.map((group) => group.length)) * rowHeight + 54;
  const positions = new Map<string, { x: number; y: number }>();
  groups.forEach((group, levelIndex) => {
    const totalHeight = group.length * rowHeight;
    const startY = (height - totalHeight) / 2 + rowHeight / 2;
    group.forEach((node, index) => {
      positions.set(node.id, { x: 82 + levelIndex * 158, y: startY + index * rowHeight });
    });
  });

  const radius = compact ? 24 : 27;
  const levelNames: Record<number, string> = {
    1: 'Bậc 1 · Sản xuất',
    2: 'Bậc 2 · Tiêu thụ bậc 1',
    3: 'Bậc 3 · Tiêu thụ bậc 2',
    4: 'Bậc 4 · Tiêu thụ bậc 3+',
  };

  return (
    <div className="food-web-wrap">
      <svg
        className="food-web-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Lưới thức ăn khái quát. Mũi tên đi từ sinh vật làm thức ăn đến sinh vật tiêu thụ."
      >
        <defs>
          <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#7d8f84" />
          </marker>
        </defs>
        {levels.map((level, index) => (
          <text key={level} x={82 + index * 158} y={16} textAnchor="middle" className="food-web-level">
            {levelNames[level]}
          </text>
        ))}
        {edges.map((edge) => {
          const from = positions.get(edge.from);
          const to = positions.get(edge.to);
          if (!from || !to) return null;
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const length = Math.hypot(dx, dy) || 1;
          const ux = dx / length;
          const uy = dy / length;
          const x1 = from.x + ux * (radius + 4);
          const y1 = from.y + uy * (radius + 4);
          const x2 = to.x - ux * (radius + 8);
          const y2 = to.y - uy * (radius + 8);
          const active = selectedId === edge.from || selectedId === edge.to;
          return (
            <line
              key={`${edge.from}-${edge.to}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={active ? '#2f7d5b' : '#a9b8ae'}
              strokeWidth={active ? 2.4 : 1.6}
              markerEnd={`url(#${markerId})`}
            />
          );
        })}
        {nodes.map((node) => {
          const position = positions.get(node.id);
          if (!position) return null;
          const impact = impactById.get(node.id);
          const direction = impact?.direction ?? 'none';
          const selected = selectedId === node.id;
          return (
            <g
              key={node.id}
              className="food-web-node"
              role={onSelect ? 'button' : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-label={`${node.label}: ${impactText[direction]}`}
              onClick={() => onSelect?.(node.id)}
              onKeyDown={(event) => {
                if (onSelect && (event.key === 'Enter' || event.key === ' ')) {
                  event.preventDefault();
                  onSelect(node.id);
                }
              }}
            >
              <circle
                cx={position.x}
                cy={position.y}
                r={radius}
                fill={impactFill[direction]}
                stroke={selected ? '#173f32' : impactStroke[direction]}
                strokeWidth={selected ? 3 : 1.6}
              />
              <text x={position.x} y={position.y + 6} textAnchor="middle" className="food-web-emoji">
                {node.emoji}
              </text>
              <text x={position.x} y={position.y + radius + 15} textAnchor="middle" className="food-web-label">
                {node.label}
              </text>
              {impacts && (
                <text x={position.x} y={position.y + radius + 28} textAnchor="middle" className={`food-web-impact impact-${direction}`}>
                  {impactText[direction]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="food-web-legend">
        <span><i className="legend-swatch up" /> Có thể tăng</span>
        <span><i className="legend-swatch down" /> Có thể giảm</span>
        <span><i className="legend-swatch uncertain" /> Chưa rõ hướng</span>
        <span><i className="legend-swatch none" /> Không đổi rõ</span>
      </div>
    </div>
  );
}
