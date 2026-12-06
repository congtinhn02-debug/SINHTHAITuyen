import { useMemo, useState } from 'react';
import { Download, RotateCcw, Save, Thermometer, Droplets, Info, Leaf, Sprout } from 'lucide-react';
import LineChart from '../components/LineChart';
import LearningGuide from '../components/LearningGuide';
import KnowledgePanel from '../components/KnowledgePanel';
import DataBadge, { DataNote } from '../components/DataBadge';
import FoodWebDiagram from '../components/FoodWebDiagram';
import MatterEnergyFlow from '../components/MatterEnergyFlow';
import RoleSortExercise from '../components/RoleSortExercise';
import InteractionPanel from '../components/InteractionPanel';
import EcosystemPanel from '../components/EcosystemPanel';
import EvidenceChecklist from '../components/EvidenceChecklist';
import { learningSteps } from '../data/learning';
import {
  allocateLimitedResource,
  descriptiveOverlap,
  favorableRange,
  illustrativeResponse,
  webImpact,
} from '../engine/ecology';
import { foodWebEdges, foodWebNodeById, foodWebNodes, simpleChainIds } from '../data/foodWeb';
import { ecosystems } from '../data/ecosystems';
import type { EcosystemFocus, InteractionKey, LessonUnit } from '../types';

const foodGroups = ['Rất nhỏ', 'Nhỏ', 'Trung bình', 'Lớn', 'Rất lớn'];
const speciesI = [10, 25, 45, 15, 5];
const beforeII = [12, 24, 42, 18, 4];
const partitionedII = [35, 30, 20, 10, 5];
const temperatureLabels = ['0', '5', '10', '15', '20', '25', '30', '35', '40'];
const humidityLabels = ['0', '10', '20', '30', '40', '50', '60', '70', '80', '90', '100'];
const interpolate = (a: number[], b: number[], amount: number) => a.map((v, i) => Math.round(v + (b[i] - v) * amount));
const percent = (value: number) => `${Math.round(value * 100)}%`;
const impactText = { up: 'có thể tăng', down: 'có thể giảm', uncertain: 'chưa rõ hướng', none: 'không đổi rõ' } as const;

export default function ModuleExplorer({ unit, onSave }: { unit: LessonUnit; onSave: (answers: Record<number, string>) => void }) {
  const steps = learningSteps[unit.id] || [];
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [temperature, setTemperature] = useState(20);
  const [humidity, setHumidity] = useState(65);
  const [partition, setPartition] = useState(0);
  const [foodSupply, setFoodSupply] = useState(50);
  const [scenarioLevel, setScenarioLevel] = useState(50);
  const [foodwebNode, setFoodwebNode] = useState('frog');
  const [focus, setFocus] = useState(unit.id === 'B01' ? 'mutual' : unit.id === 'B02' ? 'competition' : 'environment');
  const [knowledgeReady, setKnowledgeReady] = useState(false);
  const [saved, setSaved] = useState(false);

  const suitability = useMemo(() => illustrativeResponse(temperature, 20, 10), [temperature]);
  const humiditySuitability = useMemo(() => illustrativeResponse(humidity, 65, 35), [humidity]);
  const afterII = useMemo(() => interpolate(beforeII, partitionedII, partition / 100), [partition]);
  const temperatureRange = useMemo(() => favorableRange(20, 10, 0, 40, 5), []);
  const humidityRange = useMemo(() => favorableRange(65, 35, 0, 100, 10), []);
  const overlapBefore = useMemo(() => descriptiveOverlap(speciesI, beforeII), []);
  const overlapAfter = useMemo(() => descriptiveOverlap(speciesI, afterII), [afterII]);
  const allocation = useMemo(
    () => allocateLimitedResource(foodSupply, [
      { speciesId: 'Loài I', demand: 70 },
      { speciesId: 'Loài II', demand: 60 },
    ]),
    [foodSupply],
  );
  const impacts = useMemo(
    () => webImpact(foodWebNodes, foodWebEdges, foodwebNode, scenarioLevel),
    [foodwebNode, scenarioLevel],
  );
  const chain = simpleChainIds.map((id) => foodWebNodeById(id)).filter((node): node is NonNullable<typeof node> => Boolean(node));
  const ecosystem = ecosystems[unit.id];

  const save = () => { onSave(answers); setSaved(true); window.setTimeout(() => setSaved(false), 1800); };
  const reset = () => {
    setStepIndex(0); setAnswers({}); setTemperature(20); setHumidity(65); setPartition(0);
    setFoodSupply(50); setScenarioLevel(50); setFoodwebNode('frog');
    setFocus(unit.id === 'B01' ? 'mutual' : unit.id === 'B02' ? 'competition' : 'environment');
    setKnowledgeReady(false); setSaved(false);
  };
  const exportCSV = () => {
    const rows = [['Mô-đun', unit.id], ['Nhiệm vụ', 'Câu trả lời'], ...steps.map((s, i) => [s.title, answers[i] || ''])];
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replaceAll('"', '""')}"`).join(',')).join('\n');
    const a = document.createElement('a'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.href = url; a.download = `ECOVERSE-${unit.id}-ket-qua.csv`; a.click(); URL.revokeObjectURL(url);
  };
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
      {unit.id.startsWith('B') && <>
        <div className="metric-box"><span>Chọn kiểu quan hệ để quan sát</span>
          <select value={focus} onChange={e => setFocus(e.target.value)} aria-label="Chọn kiểu quan hệ">
            {(unit.id === 'B01' || unit.id === 'B03') && <><option value="mutual">Cộng sinh (+/+)</option><option value="cooperation">Hợp tác (+/+)</option><option value="commensal">Hội sinh (+/0)</option></>}
            {(unit.id === 'B02' || unit.id === 'B03') && <><option value="competition">Cạnh tranh (−/−)</option><option value="parasitism">Kí sinh (+/−)</option><option value="predation">Sinh vật ăn sinh vật (+/−)</option><option value="amensal">Ức chế – cảm nhiễm (0/−)</option></>}
          </select>
        </div>
        <p className="control-note">Dấu tác động mô tả lợi ích hoặc bất lợi của từng loài trong mối quan hệ; cần xét đúng tình huống, không chỉ nhìn tên loài.</p>
      </>}
      {unit.id.startsWith('C') && <>
        <div className="control-block"><label><span><Leaf size={15} /> Mức độ suy giảm một mắt xích</span><strong>{scenarioLevel}%</strong></label><input type="range" min="0" max="100" step="10" value={scenarioLevel} onChange={e => setScenarioLevel(Number(e.target.value))} /><div className="range-labels"><span>Không suy giảm</span><span>Suy giảm mạnh</span></div></div>
        <div className="metric-box"><span>Chọn mắt xích bị suy giảm</span><select value={foodwebNode} onChange={e => setFoodwebNode(e.target.value)}><option value="frog">Ếch</option><option value="grasshopper">Châu chấu</option><option value="grass">Cỏ</option><option value="snake">Rắn</option><option value="hawk">Chim săn mồi</option></select></div>
        <div className="metric-box"><span>Kịch bản đang khảo sát</span><strong>{scenarioLevel === 0 ? 'Đối chứng: không suy giảm' : scenarioLevel < 30 ? 'Quần thể gần mức ban đầu' : scenarioLevel < 70 ? 'Quần thể suy giảm' : 'Quần thể suy giảm mạnh'}</strong><small>Chỉ là tình huống giả định để phân tích lưới thức ăn, không dự báo số lượng ngoài tự nhiên.</small></div>
      </>}
      {unit.id.startsWith('D') && <>
        <div className="metric-box"><span>Chọn khía cạnh khám phá</span>
          <select value={focus} onChange={e => setFocus(e.target.value)} aria-label="Chọn khía cạnh hệ sinh thái">
            <option value="environment">Điều kiện vô sinh</option><option value="producers">Sinh vật sản xuất</option><option value="consumers">Sinh vật tiêu thụ</option><option value="decomposers">Sinh vật phân giải</option>
          </select>
        </div>
        <p className="control-note">Các mô tả hệ sinh thái mang tính khái quát phục vụ học tập; không phải khảo sát hiện trường hay bộ dữ liệu định lượng.</p>
      </>}
      <div className="control-buttons">
        <button className="btn secondary full" onClick={reset}><RotateCcw size={15} /> Làm lại lượt khảo sát</button>
        <button className="btn primary full" onClick={save}><Save size={15} /> {saved ? 'Đã lưu câu trả lời' : 'Lưu lần thử'}</button>
        <button className="btn secondary full" onClick={exportCSV}><Download size={15} /> Xuất kết quả CSV</button>
      </div>
    </aside>

    <main className="panel simulation-panel">
      <div className="simulation-title"><div><span className="eyebrow">KHU VỰC MÔ PHỎNG</span><h2>{unit.title}</h2><p>{unit.subtitle}</p></div><DataBadge status={unit.dataStatus} note={unit.dataNote} /></div>

      {unit.id === 'A01' && <>
        <div className="chart-wrap"><div className="chart-heading"><strong>Phản ứng minh họa theo nhiệt độ</strong><span className="mini-tag">ASSUMED · %</span></div>
          <LineChart labels={temperatureLabels} xAxisLabel="Nhiệt độ (°C)" yAxisLabel="Mức độ phù hợp (%)" series={[{ name: 'Mô hình minh họa', values: temperatureLabels.map((_, i) => Math.round(illustrativeResponse(i * 5, 20, 10))), color: '#347b5b' }]} highlightIndex={Math.round(temperature / 5)} />
        </div>
        <div className="chart-wrap"><div className="chart-heading"><strong>Phản ứng minh họa theo độ ẩm</strong><span className="mini-tag">ASSUMED · %</span></div>
          <LineChart labels={humidityLabels} xAxisLabel="Độ ẩm tương đối (%)" yAxisLabel="Mức độ phù hợp (%)" series={[{ name: 'Mô hình minh họa', values: humidityLabels.map((_, i) => Math.round(illustrativeResponse(i * 10, 65, 35))), color: '#d58c27' }]} highlightIndex={Math.round(humidity / 10)} />
        </div>
        <div className="calc-grid">
          <div className="calc-card"><span className="mini-tag">CALCULATED</span><strong>Khoảng thuận lợi theo nhiệt độ</strong><p>{temperatureRange ? `${temperatureRange.min}°C – ${temperatureRange.max}°C` : 'Không xác định'}</p><small>Tính từ đường cong giả định: các mức đạt từ 50% trở lên. Không phải giới hạn sinh thái thực của loài.</small></div>
          <div className="calc-card"><span className="mini-tag">CALCULATED</span><strong>Khoảng thuận lợi theo độ ẩm</strong><p>{humidityRange ? `${humidityRange.min}% – ${humidityRange.max}%` : 'Không xác định'}</p><small>Cùng quy ước tính toán; giá trị chỉ phản ánh mô hình minh họa đang dùng.</small></div>
        </div>
        <div className="scientific-note"><Info size={16} /><span>Một nhân tố nằm ngoài khoảng thuận lợi chưa đủ để kết luận loài không tồn tại: còn các nhân tố khác và khả năng thích nghi. Ổ sinh thái chung được xét đồng thời trên nhiều nhân tố.</span></div>
        <EvidenceChecklist />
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
        <div className="calc-grid">
          <div className="calc-card"><span className="mini-tag">CALCULATED</span><strong>Chỉ số chồng lấp trước</strong><p>{percent(overlapBefore)}</p><small>Tính từ hai dãy giá trị giả định sau khi chuẩn hóa. Chỉ mô tả mức trùng nhau của cách sử dụng nguồn sống, không phải mức độ cạnh tranh.</small></div>
          <div className="calc-card"><span className="mini-tag">CALCULATED</span><strong>Chỉ số chồng lấp sau</strong><p>{percent(overlapAfter)}</p><small>So sánh với giá trị trước để thấy mức phân hóa thay đổi. Không có ngưỡng chung để kết luận cạnh tranh.</small></div>
        </div>
        <div className="chart-wrap">
          <div className="chart-heading"><strong>Phân bổ nguồn thức ăn giả định</strong><span className="mini-tag">CALCULATED</span></div>
          <div className="allocation-table">
            <div className="allocation-row allocation-head"><span>Loài</span><span>Nhu cầu</span><span>Được phân bổ</span><span>Chưa đáp ứng</span></div>
            {allocation.map((item) => <div className="allocation-row" key={item.speciesId}><span>{item.speciesId}</span><span>{item.demand}</span><span>{item.allocated.toFixed(1)}</span><span>{item.unmet.toFixed(1)}</span></div>)}
          </div>
          <p className="control-note">Tổng nguồn cung đang đặt là {foodSupply} đơn vị. Khi tổng nhu cầu vượt nguồn cung, mô hình chia theo tỉ lệ nhu cầu; phần chưa đáp ứng cho thấy khả năng cạnh tranh nếu nguồn sống thực sự bị giới hạn.</p>
        </div>
        <div className="scientific-note"><Info size={16} /><span>Hai biểu đồ dùng cùng nhóm thức ăn và cùng thang giá trị. Chồng lấp không tự động chứng minh cạnh tranh; cần xem xét nguồn sống có giới hạn và tác động bất lợi giữa các loài.</span></div>
        <EvidenceChecklist />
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
        <EvidenceChecklist />
      </>}

      {unit.id.startsWith('B') && <InteractionPanel unitId={unit.id} focus={focus as InteractionKey} setFocus={(key) => setFocus(key)} />}

      {unit.id === 'C01' && <div className="foodweb-explorer">
        <div className="interaction-head"><div><span className="eyebrow">MÔ PHỎNG LƯỚI THỨC ĂN</span><h3>Chuỗi và lưới thức ăn</h3></div><span className="mini-tag">ASSUMED · SƠ ĐỒ KHÁI QUÁT</span></div>
        <div className="food-chain">{chain.map((node, index) => <span key={node.id}><span className="chain-node">{node.emoji} {node.label}</span>{index < chain.length - 1 && <b>→</b>}</span>)}</div>
        <p className="control-note">Chuỗi thức ăn là một tuyến dinh dưỡng đơn giản. Trong quần xã, nhiều tuyến giao nhau tạo thành lưới thức ăn; mũi tên chỉ chiều truyền vật chất và năng lượng từ thức ăn đến sinh vật tiêu thụ.</p>
        <FoodWebDiagram nodes={foodWebNodes} edges={foodWebEdges} selectedId={foodwebNode} onSelect={setFoodwebNode} />
        <div className="scientific-note"><Info size={16} /><span>Sơ đồ là ví dụ khái quát phục vụ học tập, không phải lưới thức ăn hoàn chỉnh của một địa điểm cụ thể. Chọn một mắt xích để xem vai trò của nó.</span></div>
        {foodWebNodeById(foodwebNode) && <div className="metric-box"><span>Mắt xích đang chọn</span><strong>{foodWebNodeById(foodwebNode)!.emoji} {foodWebNodeById(foodwebNode)!.label}</strong><small>{foodWebNodeById(foodwebNode)!.note} · Bậc dinh dưỡng {foodWebNodeById(foodwebNode)!.trophic}</small></div>}
      </div>}

      {unit.id === 'C02' && <div className="foodweb-explorer">
        <div className="interaction-head"><div><span className="eyebrow">MÔ PHỎNG DÒNG VẬT CHẤT – NĂNG LƯỢNG</span><h3>Ba nhóm sinh vật trong hệ sinh thái</h3></div><span className="mini-tag">TEXTBOOK · KHÁI NIỆM</span></div>
        <MatterEnergyFlow />
        <div className="scientific-note"><Info size={16} /><span>Không đồng nhất sinh vật phân giải với mọi sinh vật ăn mùn bã: một số động vật ăn mùn bã có vai trò nghiền vụn, hỗ trợ quá trình phân giải nhưng không phải vi sinh vật phân giải điển hình.</span></div>
        <RoleSortExercise />
      </div>}

      {unit.id === 'C03' && <div className="foodweb-explorer">
        <div className="interaction-head"><div><span className="eyebrow">MÔ PHỎNG TÁC ĐỘNG</span><h3>Khi một mắt xích thay đổi</h3></div><span className="mini-tag">ASSUMED · KỊCH BẢN</span></div>
        <FoodWebDiagram nodes={foodWebNodes} edges={foodWebEdges} selectedId={foodwebNode} impacts={impacts} onSelect={setFoodwebNode} />
        <div className="metric-box"><span>Kết quả suy luận định tính · cường độ giả định {scenarioLevel}%</span><strong>{foodwebNodeById(foodwebNode)?.label} {scenarioLevel === 0 ? 'không suy giảm (đối chứng)' : `suy giảm trong kịch bản`}</strong><small>Mức phần trăm chỉ là nút điều chỉnh giả định, không phải số liệu quần thể hay dự báo thực tế.</small></div>
        <div className="impact-list">
          {impacts.filter((item) => item.nodeId !== foodwebNode && item.direction !== 'none').map((item) => {
            const node = foodWebNodeById(item.nodeId);
            return <div className={`impact-row impact-${item.direction}`} key={item.nodeId}><span className="impact-node">{node?.emoji} {node?.label}</span><strong>{impactText[item.direction]}</strong><small>{item.direct ? 'Tác động trực tiếp' : 'Tác động gián tiếp'} · {item.reason}</small></div>;
          })}
          {impacts.every((item) => item.nodeId === foodwebNode || item.direction === 'none') && <div className="impact-row"><span className="impact-node">Không có biến động</span><strong>không đổi rõ</strong><small>Kịch bản đối chứng hoặc không có liên kết dinh dưỡng trong sơ đồ.</small></div>}
        </div>
        <div className="scientific-note"><Info size={16} /><span>Đây là giả thuyết định tính từ các cạnh dinh dưỡng trong sơ đồ, không tính số lượng quần thể. Hướng thay đổi thực tế còn phụ thuộc nguồn sống, không gian, mùa và các quan hệ khác.</span></div>
        <EvidenceChecklist />
      </div>}

      {unit.id.startsWith('D') && <EcosystemPanel key={unit.id} profile={ecosystem} focus={focus as EcosystemFocus} setFocus={(value) => setFocus(value)} />}

      <div className="table-disclosure"><DataNote status={unit.dataStatus} note={unit.dataNote} /></div>
    </main>

    <aside className="panel learning-panel">
      <LearningGuide steps={steps} index={stepIndex} setIndex={setStepIndex} answers={answers} setAnswers={setAnswers} onComplete={() => setKnowledgeReady(true)} />
      {knowledgeReady && <KnowledgePanel text={knowledge} />}
    </aside>
  </div>;
}
