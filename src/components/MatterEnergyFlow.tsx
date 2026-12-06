import { useState } from 'react';
import { ArrowRight, RefreshCw, Sun } from 'lucide-react';

type FlowMode = 'matter' | 'energy';

export default function MatterEnergyFlow() {
  const [mode, setMode] = useState<FlowMode>('matter');
  return (
    <div className="flow-panel">
      <div className="flow-tabs" role="tablist" aria-label="Chọn dòng vật chất hoặc dòng năng lượng">
        <button role="tab" aria-selected={mode === 'matter'} className={mode === 'matter' ? 'active' : ''} onClick={() => setMode('matter')}>
          Dòng vật chất
        </button>
        <button role="tab" aria-selected={mode === 'energy'} className={mode === 'energy' ? 'active' : ''} onClick={() => setMode('energy')}>
          Dòng năng lượng
        </button>
      </div>

      {mode === 'matter' ? (
        <div className="flow-body">
          <div className="flow-track">
            <div className="flow-card producer"><span>🌿</span><strong>Sinh vật sản xuất</strong><small>Tổng hợp chất hữu cơ</small></div>
            <ArrowRight className="flow-arrow" size={18} />
            <div className="flow-card consumer"><span>🐛</span><strong>Sinh vật tiêu thụ</strong><small>Truyền vật chất qua chuỗi thức ăn</small></div>
            <ArrowRight className="flow-arrow" size={18} />
            <div className="flow-card decomposer"><span>🍄</span><strong>Sinh vật phân giải</strong><small>Phân giải xác, chất thải</small></div>
          </div>
          <div className="flow-return"><RefreshCw size={16} /> Chất vô cơ quay trở lại môi trường và được sinh vật sản xuất tái sử dụng</div>
          <p className="flow-note">
            Vật chất được truyền qua các bậc dinh dưỡng rồi được sinh vật phân giải chuyển thành chất vô cơ, quay lại môi trường.
            Vật chất <strong>tuần hoàn</strong> trong hệ sinh thái.
          </p>
        </div>
      ) : (
        <div className="flow-body">
          <div className="flow-sun"><Sun size={18} /> Năng lượng ánh sáng</div>
          <div className="flow-track">
            <div className="flow-card producer"><span>🌿</span><strong>Sinh vật sản xuất</strong><small>Quang hợp, tích lũy năng lượng hóa học</small></div>
            <ArrowRight className="flow-arrow" size={18} />
            <div className="flow-card consumer"><span>🐛</span><strong>Sinh vật tiêu thụ</strong><small>Chỉ nhận được một phần năng lượng</small></div>
            <ArrowRight className="flow-arrow" size={18} />
            <div className="flow-card heat"><span>🌡️</span><strong>Năng lượng mất dần</strong><small>Hô hấp, hoạt động sống, tỏa nhiệt</small></div>
          </div>
          <p className="flow-note">
            Năng lượng đi vào hệ sinh thái từ ánh sáng, truyền một chiều qua các bậc dinh dưỡng và mất dần dưới dạng nhiệt.
            Năng lượng <strong>không tuần hoàn</strong> như vật chất.
          </p>
        </div>
      )}
    </div>
  );
}
