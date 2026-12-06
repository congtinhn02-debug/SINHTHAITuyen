import { useState } from 'react';
import { CheckSquare, RotateCcw, Square } from 'lucide-react';

const items = [
  {
    id: 'separate',
    label: 'Phân biệt giá trị giả định với số liệu đo',
    detail: 'Chỉ ra được giá trị nào do người thiết kế đặt ra và giá trị nào lấy từ nguồn thực nghiệm.',
  },
  {
    id: 'calculated',
    label: 'Chỉ rõ đại lượng do mô hình tính ra',
    detail: 'Ví dụ khoảng thuận lợi hoặc chỉ số chồng lấp được tính từ đường cong giả định, không phải đo trực tiếp.',
  },
  {
    id: 'evidence',
    label: 'Không dùng mô tả khái quát như bằng chứng',
    detail: 'Mô tả hệ sinh thái trong bài giúp định hướng quan sát, không thay thế dữ liệu điều tra hiện trường.',
  },
  {
    id: 'condition',
    label: 'Nêu điều kiện cần kiểm tra thêm',
    detail: 'Trước khi kết luận về cạnh tranh hay biến động quần thể, cần nêu nguồn sống giới hạn và bằng chứng tác động.',
  },
];

export default function EvidenceChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const done = items.filter((item) => checked[item.id]).length;
  return (
    <div className="evidence-checklist">
      <div className="evidence-head">
        <div>
          <h4>Bảng kiểm lập luận khoa học</h4>
          <p>Đánh dấu những điều em đã làm rõ trong phần ghi nhận của mình.</p>
        </div>
        <span className="role-progress">{done}/{items.length}</span>
      </div>
      <div className="evidence-items">
        {items.map((item) => (
          <button
            key={item.id}
            className={`evidence-item ${checked[item.id] ? 'checked' : ''}`}
            onClick={() => setChecked({ ...checked, [item.id]: !checked[item.id] })}
            aria-pressed={Boolean(checked[item.id])}
          >
            {checked[item.id] ? <CheckSquare size={17} /> : <Square size={17} />}
            <span>
              <strong>{item.label}</strong>
              <small>{item.detail}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="evidence-foot">
        <span>{done === items.length ? 'Đã rà soát đủ các điểm cần thiết.' : 'Có thể quay lại bổ sung sau khi hoàn thành nhiệm vụ.'}</span>
        <button className="text-btn" onClick={() => setChecked({})}><RotateCcw size={14} /> Đặt lại</button>
      </div>
    </div>
  );
}
