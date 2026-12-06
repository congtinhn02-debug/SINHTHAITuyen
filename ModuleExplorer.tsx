import { useMemo, useState } from 'react';
import { Download, RotateCcw, Save, Thermometer, Droplets, Info, Leaf, Sprout } from 'lucide-react';
import LineChart from '../components/LineChart';
import LearningGuide from '../components/LearningGuide';
import KnowledgePanel from '../components/KnowledgePanel';
import { learningSteps } from '../data/learning';
import { illustrativeResponse } from '../engine/ecology';
import type { LessonUnit } from '../types';

const foodGroups = ['Rất nhỏ', 'Nhỏ', 'Trung bình', 'Lớn', 'Rất lớn'];
const speciesI = [10, 25, 45, 15, 5];
const beforeII = [12, 24, 42, 18, 4];
const partitionedII = [35, 30, 20, 10, 5];
const temperatureLabels = ['0', '5', '10', '15', '20', '25', '30', '35', '40'];
const humidityLabels = ['0', '10', '20', '30', '40', '50', '60', '70', '80', '90', '100'];
const interpolate = (a: number[], b: number[], amount: number) => a.map((v, i) => Math.round(v + (b[i] - v) * amount));

export default function ModuleExplorer({ unit, onSave }: { unit: LessonUnit; onSave: (answers: Record<number, string>) => void }) {
  const steps = learningSteps[unit.id] || [];
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [temperature, setTemperature] = useState(20);
  const [humidity, setHumidity] = useState(65);
  const [partition, setPartition] = useState(0);
  const [foodSupply, setFoodSupply] = useState(50);
  const [knowledgeReady, setKnowledgeReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const suitability = useMemo(() => illustrativeResponse(temperature, 20, 10), [temperature]);
  const humiditySuitability = useMemo(() => illustrativeResponse(humidity, 65, 35), [humidity]);
  const afterII = useMemo(() => interpolate(beforeII, partitionedII, partition / 100), [partition]);
  const save = () => { onSave(answers); setSaved(true); window.setTimeout(() => setSaved(false), 1800); };
  const reset = () => { setStepIndex(0); setAnswers({}); setTemperature(20); setHumidity(65); setPartition(0); setFoodSupply(50); setKnowledgeReady(false); setSaved(false); };
  const exportCSV = () => {
    const rows = [['Mô-đun', unit.id], ['Nhiệm vụ', 'Câu trả lời'], ...steps.map((s, i) => [s.title, answers[i] || ''])];
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replaceAll('"', '""')}"`).join(',')).join('\n');
    const a = document.createElement('a'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.href = url; a.download = `ECOVERSE-${unit.id}-ket-qua.csv`; a.click(); URL.revokeObjectURL(url);
  };
  const dataLabel = unit.id === 'A01' ? 'ASSUMED · MINH HỌA' : 'ASSUMED · DỮ LIỆU MINH HỌA';
  const knowledge = steps.map((step, index) => `${index + 1}. ${step.knowledge}`).join('\n\n');

  return <div className="explorer-layout">
    <aside className="panel controls-panel">
      <div className="panel-heading"><span className="eyebrow">THAO TÁC MÔ PHỎNG</span><h3>Khám phá</h3></div>
      {unit.id === 'A01' && <>
        <div className="control-block"><label><span><Thermometer size={15} /> Nhiệt độ môi trường</span><strong>{temperature}°C</strong></label><input type="range" min="0" max="40" value={temperature} onChange={e => setTemperature(Number(e.target.value))} /><div className="range-labels"><span>0°C</span><span>40°C</span></div></div>
        <div className="metric-box"><span>Mức độ phù hợp trong mô hình</span><strong>{Math.round(suitability)}%</strong><div className="meter"><span style={{ width: `${suitability}%` }} /></div></div>
        <div className="control-block"><label><span><Droplets size={15} /> Độ ẩm tương đối</span><strong>{humidity}%</strong></label><input type="range" min="0" max="100" value={humidity} onChange={e => setHumidity(Number(e.target.value))} /></div>
        <div className="metric-box"><span>Phản ứng minh họa theo độ ẩm</span><strong>{Math.round(humiditySuitability)}%</strong></div>
        <p className="control-note">Các đường cong là dữ liệu giả định để minh họa cách đọc phản ứng theo từng nhân tố, không phải giới hạn thực nghiệm của một loài cụ thể.</p>
      </>}
      {unit.id === 'A02' && <>
        <div className="control-block"><label><span><Leaf size={15} /> Mức độ phân hóa cách sử dụng nguồn sống</span><strong>{partition}%</strong></label><input type="range" min="0" max="100" step="5" value={partition} onChange={e => setPartition(Number(e.target.value))} /><div className="range-labels"><span>Chưa phân hóa</span><span>Khác biệt hơn</span></div></div>
        <div className="metric-box"><span>Nguồn thức ăn sẵn có trong tình huống</span><strong>{foodSupply <= 30 ? 'Giới hạn nhiều' : foodSupply <= 65 ? 'Có giới hạn' : 'Tương đối dồi dào'}</strong><input aria-label="Mức nguồn thức ăn" type="range" min="10" max="100" step="5" value={foodSupply} onChange={e => setFoodSupply(Number(e.target.value))} /></div>
        <p className="control-note">Thanh trượt phân hóa chỉ thay đổi đường cong minh họa. Thanh nguồn thức ăn tạo bối cảnh giả định để thảo luận; không tự động chứng minh có cạnh tranh trong tự nhiên.</p>
      </>}
      {unit.id === 'A03' && <>
        <div className="metric-box"><span><Sprout size={15} /> Các yếu tố cần xem xét</span><strong>Nhiệt độ</strong><small>Điều kiện môi trường</small><strong>Đặc điểm lá/cành</strong><small>Đặc điểm nơi khai thác nguồn sống</small><strong>Loại và kích thước rệp</strong><small>Nguồn thức ăn</small></div>
        <p className="control-note">Đây là các nhóm yếu tố được dùng để hướng dẫn phân tích ví dụ bọ rùa sáu chấm trong SGK. Không gán số liệu định lượng khi chưa có nguồn phù hợp.</p>
      </>}
      <div className="control-buttons">
        <button className="btn secondary full" onClick={reset}><RotateCcw size={15} /> Làm lại lượt khảo sát</button>
        <button className="btn primary full" onClick={save}><Save size={15} /> {saved ? 'Đã lưu câu trả lời' : 'Lưu lần thử'}</button>
        <button className="btn secondary full" onClick={exportCSV}><Download size={15} /> Xuất kết quả CSV</button>
      </div>
    </aside>

    <main className="panel simulation-panel">
      <div className="simulation-title"><div><span className="eyebrow">KHU VỰC MÔ PHỎNG</span><h2>{unit.title}</h2><p>{unit.subtitle}</p></div><span className="data-badge">{dataLabel}</span></div>
      {unit.id === 'A01' && <>
        <div className="chart-wrap"><div className="chart-heading"><strong>Phản ứng minh họa theo nhiệt độ</strong><span className="mini-tag">ASSUMED · %</span></div>
          <LineChart labels={temperatureLabels} xAxisLabel="Nhiệt độ (°C)" yAxisLabel="Mức độ phù hợp (%)" series={[{ name: 'Mô hình minh họa', values: temperatureLabels.map((_, i) => Math.round(illustrativeResponse(i * 5, 20, 10))), color: '#347b5b' }]} highlightIndex={Math.round(temperature / 5)} />
        </div>
        <div className="chart-wrap"><div className="chart-heading"><strong>Phản ứng minh họa theo độ ẩm</strong><span className="mini-tag">ASSUMED · %</span></div>
          <LineChart labels={humidityLabels} xAxisLabel="Độ ẩm tương đối (%)" yAxisLabel="Mức độ phù hợp (%)" series={[{ name: 'Mô hình minh họa', values: humidityLabels.map((_, i) => Math.round(illustrativeResponse(i * 10, 65, 35))), color: '#d58c27' }]} highlightIndex={Math.round(humidity / 10)} />
        </div>
      </>}
      {unit.id === 'A02' && <>
        <div className="chart-wrap"><div className="chart-heading"><strong>Đường cong sử dụng nguồn sống – Hình 26.6</strong><span className="mini-tag">ASSUMED · MINH HỌA</span></div>
          <LineChart labels={foodGroups} xAxisLabel="Kích thước thức ăn" yAxisLabel="Lượng thức ăn sử dụng (đơn vị minh họa)" series={[{ name: 'Loài I', values: speciesI, color: '#347b5b' }, { name: 'Loài II', values: beforeII, color: '#d58c27' }]} />
          <p className="control-note">Biểu đồ ban đầu: hai loài có cách sử dụng nguồn thức ăn tương đối giống nhau. Các giá trị là giả định để luyện đọc Hình 26.6, không phải số liệu thực nghiệm.</p>
        </div>
        <div className="dual-charts">
          <div className="mini-chart"><div className="chart-heading"><strong>Trước khi phân hóa</strong><span className="mini-tag">ASSUMED</span></div><LineChart compact labels={foodGroups} xAxisLabel="Kích thước thức ăn" yAxisLabel="Lượng sử dụng" series={[{ name: 'Loài I', values: speciesI, color: '#347b5b' }, { name: 'Loài II', values: beforeII, color: '#d58c27' }]} /></div>
          <div className="mini-chart"><div className="chart-heading"><strong>Sau thay đổi minh họa</strong><span className="mini-tag">ASSUMED</span></div><LineChart compact labels={foodGroups} xAxisLabel="Kích thước thức ăn" yAxisLabel="Lượng sử dụng" series={[{ name: 'Loài I', values: speciesI, color: '#347b5b' }, { name: 'Loài II', values: afterII, color: '#d58c27' }]} /></div>
        </div>
        <div className="scientific-note"><Info size={16} /><span>Hai biểu đồ dùng cùng nhóm thức ăn và cùng thang giá trị. Chồng lấp không tự động chứng minh cạnh tranh; cần xem xét nguồn sống có giới hạn và tác động bất lợi giữa các loài.</span></div>
        <div className="metric-box"><span>Tình huống nguồn sống</span><strong>{foodSupply <= 30 ? 'Nguồn sống khan hiếm trong tình huống giả định' : foodSupply <= 65 ? 'Nguồn sống có giới hạn trong tình huống giả định' : 'Nguồn sống tương đối dồi dào trong tình huống giả định'}</strong><small>Chỉ dùng để đặt câu hỏi thảo luận, không phải dự báo sinh thái.</small></div>
      </>}
      {unit.id === 'A03' && <>
        <div className="scenario-card">
          <div className="scenario-species"><span className="scenario-icon">🐞</span><div><strong>Bọ rùa sáu chấm</strong><small>Loài ăn rệp; ví dụ phân tích ổ sinh thái trong SGK</small></div></div>
          <div className="resource-results">
            <div className="resource-row"><div className="resource-row-head"><strong>Nhân tố môi trường</strong><span>Nhiệt độ</span></div><small>Phân tích điều kiện nhiệt độ liên quan đến khả năng tồn tại và hoạt động.</small></div>
            <div className="resource-row"><div className="resource-row-head"><strong>Đặc điểm nơi khai thác</strong><span>Lá và cành</span></div><small>Xem xét đặc điểm lá/cành gắn với nơi bọ rùa hoạt động và tìm kiếm thức ăn.</small></div>
            <div className="resource-row"><div className="resource-row-head"><strong>Nguồn thức ăn</strong><span>Loại và kích thước rệp</span></div><small>Phân tích sự khác nhau của nguồn thức ăn mà bọ rùa có thể khai thác.</small></div>
          </div>
          <p>Hãy xem xét đồng thời điều kiện môi trường, đặc điểm nơi hoạt động và nguồn thức ăn để mô tả ổ sinh thái của loài.</p>
        </div>
        <div className="scientific-note"><Info size={16} /><span>Nội dung trên là khung phân tích định tính theo ví dụ SGK. Không hiển thị thông số thực nghiệm nếu chưa xác định được nguồn dữ liệu và điều kiện nghiên cứu.</span></div>
      </>}
      <div className="table-disclosure"><span className="text-btn">Trạng thái dữ liệu: {dataLabel}</span></div>
    </main>

    <aside className="panel learning-panel">
      <LearningGuide steps={steps} index={stepIndex} setIndex={setStepIndex} answers={answers} setAnswers={setAnswers} onComplete={() => setKnowledgeReady(true)} />
      {knowledgeReady && <KnowledgePanel text={knowledge} />}
    </aside>
  </div>;
}
