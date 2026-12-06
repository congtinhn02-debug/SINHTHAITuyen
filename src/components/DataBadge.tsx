import type { DataStatus } from '../types';

const labels: Record<DataStatus, string> = {
  TEXTBOOK: 'Dữ liệu SGK',
  EMPIRICAL: 'Dữ liệu thực nghiệm',
  ASSUMED: 'Dữ liệu giả định',
  CALCULATED: 'Dữ liệu tính toán',
  UNVERIFIED: 'Chưa kiểm chứng',
};

const hints: Record<DataStatus, string> = {
  TEXTBOOK: 'Nội dung khái niệm, ví dụ bám theo SGK Sinh học 12; không phải số liệu đo.',
  EMPIRICAL: 'Số liệu lấy từ nguồn thực nghiệm có thể dẫn nguồn; cần đọc kèm điều kiện khảo sát.',
  ASSUMED: 'Giá trị do người thiết kế đặt ra để luyện tập; không đại diện cho loài hay địa điểm thực.',
  CALCULATED: 'Giá trị được tính từ mô hình hoặc từ dữ liệu giả định trong bài; không phải số liệu đo.',
  UNVERIFIED: 'Chưa đủ nguồn để xác nhận; không dùng làm bằng chứng khoa học.',
};

export function dataStatusLabel(status: DataStatus): string {
  return labels[status];
}

export default function DataBadge({ status, note }: { status: DataStatus | DataStatus[]; note?: string }) {
  const list = Array.isArray(status) ? status : [status];
  return (
    <span className="data-badges" title={note || list.map((item) => hints[item]).join(' ')}>
      {list.map((item) => (
        <span key={item} className={`data-badge data-badge-${item.toLowerCase()}`}>
          {labels[item]}
        </span>
      ))}
    </span>
  );
}

export function DataNote({ status, note }: { status: DataStatus | DataStatus[]; note: string }) {
  return (
    <div className="data-note">
      <DataBadge status={status} note={note} />
      <p>{note}</p>
    </div>
  );
}
