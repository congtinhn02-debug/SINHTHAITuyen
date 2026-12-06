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
  const [scenarioLevel, setScenarioLevel] = useState(50);
  const [foodwebNode, setFoodwebNode] = useState('frog');
  const [focus, setFocus] = useState(unit.id.startsWith('B') ? (unit.id === 'B01' ? 'mutual' : 'competition') : 'environment');
  const [knowledgeReady, setKnowledgeReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const suitability = useMemo(() => illustrativeResponse(temperature, 20, 10), [temperature]);
  const humiditySuitability = useMemo(() => illustrativeResponse(humidity, 65, 35), [humidity]);
  const afterII = useMemo(() => interpolate(beforeII, partitionedII, partition / 100), [partition]);
  const save = () => { onSave(answers); setSaved(true); window.setTimeout(() => setSaved(false), 1800); };
  const reset = () => { setStepIndex(0); setAnswers({}); setTemperature(20); setHumidity(65); setPartition(0); setFoodSupply(50); setScenarioLevel(50); setFoodwebNode('frog'); setFocus(unit.id.startsWith('B') ? (unit.id === 'B01' ? 'mutual' : 'competition') : 'environment'); setKnowledgeReady(false); setSaved(false); };
  const exportCSV = () => {
    const rows = [['Mô-đun', unit.id], ['Nhiệm vụ', 'Câu trả lời'], ...steps.map((s, i) => [s.title, answers[i] || ''])];
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replaceAll('"', '""')}"`).join(',')).join('\n');
    const a = document.createElement('a'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.href = url; a.download = `ECOVERSE-${unit.id}-ket-qua.csv`; a.click(); URL.revokeObjectURL(url);
  };
  const dataLabel = unit.id.startsWith('A') ? (unit.id === 'A03' ? 'TEXTBOOK · ĐỊNH TÍNH' : 'ASSUMED · MINH HỌA') : unit.id.startsWith('B') ? 'TEXTBOOK · KHÁI NIỆM' : unit.id === 'C03' ? 'ASSUMED · KỊCH BẢN' : unit.id.startsWith('C') ? 'ASSUMED · SƠ ĐỒ KHÁI QUÁT' : 'TEXTBOOK · MÔ TẢ ĐỊNH TÍNH';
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
        {unit.id === 'C03' && <div className="metric-box"><span>Chọn mắt xích bị suy giảm</span><select value={foodwebNode} onChange={e => setFoodwebNode(e.target.value)}><option value="frog">Ếch</option><option value="grasshopper">Châu chấu</option><option value="grass">Cỏ</option><option value="snake">Rắn</option></select></div>}
        <div className="metric-box"><span>Kịch bản đang khảo sát</span><strong>{scenarioLevel < 30 ? 'Quần thể gần mức ban đầu' : scenarioLevel < 70 ? 'Quần thể suy giảm' : 'Quần thể suy giảm mạnh'}</strong><small>Chỉ là tình huống giả định để phân tích lưới thức ăn, không dự báo số lượng ngoài tự nhiên.</small></div>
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
      {unit.id.startsWith('B') && <div className="interaction-explorer">
        <h3>{unit.id === 'B01' ? 'Quan hệ hỗ trợ' : unit.id === 'B02' ? 'Quan hệ đối kháng' : 'Bảng nhận diện quan hệ giữa các loài'}</h3>
        <div className="interaction-signs"><span>Loài 1</span><strong>{({ mutual: '+', cooperation: '+', commensal: '+', competition: '−', parasitism: '+', predation: '+', amensal: '0' } as Record<string, string>)[focus] || '+'}</strong><i>↔</i><strong>{({ mutual: '+', cooperation: '+', commensal: '0', competition: '−', parasitism: '−', predation: '−', amensal: '−' } as Record<string, string>)[focus] || '+'}</strong><span>Loài 2</span></div>
        <div className="resource-results">
          {[
            ['mutual','Cộng sinh','Cả hai loài cùng có lợi (+/+), quan hệ gắn bó chặt chẽ và thường cần thiết.','Ví dụ: vi khuẩn cố định đạm cộng sinh trong nốt sần rễ cây họ Đậu.'],
            ['cooperation','Hợp tác','Cả hai loài cùng có lợi (+/+), nhưng quan hệ không nhất thiết bắt buộc.','Ví dụ: chim sáo bắt ve trên cơ thể trâu, cả hai đều có lợi trong tình huống này.'],
            ['commensal','Hội sinh','Một loài có lợi, loài kia không lợi cũng không hại rõ (+/0).','Ví dụ: phong lan bám trên thân cây để nhận ánh sáng.'],
            ['competition','Cạnh tranh','Hai loài cùng khai thác nguồn sống giới hạn nên đều chịu bất lợi (−/−).','Ví dụ: hai loài thực vật cạnh tranh ánh sáng, nước hoặc muối khoáng.'],
            ['parasitism','Kí sinh','Sinh vật kí sinh có lợi, vật chủ bị hại (+/−).','Ví dụ: giun kí sinh trong đường tiêu hóa vật chủ.'],
            ['predation','Sinh vật ăn sinh vật','Sinh vật ăn sinh vật có lợi, sinh vật bị ăn chịu bất lợi (+/−).','Ví dụ: ếch ăn châu chấu; sinh vật ăn thường bắt và sử dụng con mồi làm thức ăn.'],
            ['amensal','Ức chế – cảm nhiễm','Một loài bị ức chế, loài còn lại hầu như không bị ảnh hưởng (0/−).','Ví dụ: một số vi sinh vật tiết chất ức chế sự phát triển của vi sinh vật khác.'],
          ].filter(x => unit.id === 'B01' ? ['mutual','cooperation','commensal'].includes(x[0]) : unit.id === 'B02' ? ['competition','parasitism','predation','amensal'].includes(x[0]) : true).map(x => <div className={`resource-row ${focus === x[0] ? 'selected-resource' : ''}`} key={x[0]}><div className="resource-row-head"><strong>{x[1]}</strong><span>{x[0] === 'mutual' || x[0] === 'cooperation' ? '+/+' : x[0] === 'commensal' ? '+/0' : x[0] === 'competition' ? '−/−' : x[0] === 'parasitism' || x[0] === 'predation' ? '+/−' : '0/−'}</span></div><small>{x[2]}</small><small>{x[3]}</small></div>)}
        </div>
        <div className="scientific-note"><Info size={16}/><span>Quan hệ sinh thái được xác định theo tác động giữa các loài trong điều kiện cụ thể. Ví dụ chỉ minh họa khái niệm; không phải mọi tương tác giữa các cá thể cùng loài hoặc khác loài đều giống nhau trong mọi hoàn cảnh.</span></div>
      </div>}
      {unit.id.startsWith('C') && <div className="foodweb-explorer">
        <h3>{unit.id === 'C01' ? 'Sơ đồ chuỗi và lưới thức ăn' : unit.id === 'C02' ? 'Ba nhóm sinh vật trong hệ sinh thái' : 'Tình huống thay đổi một mắt xích'}</h3>
        {unit.id === 'C02' ? <><div className="resource-results"><div className="resource-row"><strong>🌿 Sinh vật sản xuất</strong><small>Thực vật, tảo và một số vi khuẩn quang hợp; tổng hợp chất hữu cơ từ chất vô cơ nhờ năng lượng ánh sáng.</small></div><div className="resource-row"><strong>🦌 Sinh vật tiêu thụ</strong><small>Động vật và các sinh vật dị dưỡng; nhận chất hữu cơ bằng cách sử dụng sinh vật khác làm thức ăn.</small></div><div className="resource-row"><strong>🍄 Sinh vật phân giải</strong><small>Chủ yếu là vi khuẩn và nấm; phân giải xác và chất thải hữu cơ thành các chất đơn giản hơn.</small></div></div><div className="scientific-note"><Info size={16}/><span>Không đồng nhất sinh vật phân giải với mọi sinh vật ăn mùn bã: một số động vật ăn mùn bã có vai trò nghiền vụn, hỗ trợ quá trình phân giải nhưng không phải vi sinh vật phân giải điển hình.</span></div></> : <>
          <div className="food-chain"><span>🌱 Cỏ</span><b>→</b><span>🦗 Châu chấu</span><b>→</b><span>🐸 Ếch</span><b>→</b><span>🐍 Rắn</span></div>
          <div className="resource-results"><div className="resource-row"><strong>Nhánh dinh dưỡng khác</strong><small>Hạt và phần non của thực vật → chuột → chim săn mồi</small></div><div className="resource-row"><strong>Nhánh kết nối</strong><small>Côn trùng → chim ăn côn trùng → chim săn mồi</small></div></div>
          {unit.id === 'C03' && <div className="metric-box"><span>Kết quả suy luận định tính · cường độ giả định {scenarioLevel}%</span><strong>{scenarioLevel === 0 ? 'Không có biến động' : foodwebNode === 'frog' ? 'Ếch suy giảm' : foodwebNode === 'grasshopper' ? 'Châu chấu suy giảm' : foodwebNode === 'grass' ? 'Cỏ suy giảm' : 'Rắn suy giảm'}</strong><p>{scenarioLevel === 0 ? 'Đây là trạng thái đối chứng: mắt xích được chọn không suy giảm trong kịch bản.' : foodwebNode === 'frog' ? 'Châu chấu có thể giảm áp lực bị ăn; rắn có thể giảm nguồn thức ăn.' : foodwebNode === 'grasshopper' ? 'Ếch và chim ăn côn trùng có thể giảm nguồn thức ăn; thực vật có thể chịu áp lực ăn thấp hơn.' : foodwebNode === 'grass' ? 'Châu chấu và chuột có thể giảm nguồn thức ăn; tác động có thể lan đến các sinh vật ăn chúng.' : 'Sinh vật làm thức ăn cho rắn có thể chịu áp lực săn mồi thấp hơn; số lượng của chúng còn phụ thuộc các quan hệ khác.'}</p><small>{scenarioLevel === 0 ? 'Trạng thái đối chứng: không có suy giảm.' : scenarioLevel < 30 ? 'Kịch bản: biến động nhẹ trong mô hình.' : scenarioLevel < 70 ? 'Kịch bản: biến động trung bình trong mô hình.' : 'Kịch bản: biến động mạnh trong mô hình.'} Mức phần trăm chỉ là nút điều chỉnh giả định, không phải số liệu quần thể hay dự báo thực tế.</small></div>}
        </>}
        <div className="scientific-note"><Info size={16}/><span>Mũi tên chỉ chiều truyền vật chất và năng lượng từ sinh vật làm thức ăn đến sinh vật tiêu thụ. Sơ đồ là ví dụ khái quát, không phải lưới thức ăn hoàn chỉnh của một địa điểm cụ thể.</span></div>
      </div>}
      {unit.id.startsWith('D') && <div className="ecosystem-explorer">
        <h3>{unit.title}</h3>
        <div className="scenario-species"><span className="scenario-icon">{unit.id === 'D01' ? '🌳' : unit.id === 'D02' ? '🦒' : unit.id === 'D03' ? '🌱' : '🌲'}</span><div><strong>{unit.id === 'D01' ? 'Rừng nhiệt đới Cát Tiên – Việt Nam' : unit.id === 'D02' ? 'Đồng cỏ Serengeti – Tanzania và Kenya' : unit.id === 'D03' ? 'Rừng ngập mặn Cần Giờ – Việt Nam' : 'Rừng ôn đới Białowieża – Ba Lan và Belarus'}</strong><small>Khám phá thành phần và mối liên hệ trong hệ sinh thái</small></div></div>
        <div className="resource-results">
          <div className={`resource-row ${focus === 'environment' ? 'selected-resource' : ''}`}><div className="resource-row-head"><strong>Điều kiện vô sinh</strong><span>{focus === 'environment' ? 'Đang chọn' : 'Môi trường'}</span></div><small>{unit.id === 'D01' ? 'Khí hậu nhiệt đới gió mùa; ánh sáng, nước và đất biến đổi theo địa hình, mùa và kiểu rừng.' : unit.id === 'D02' ? 'Khí hậu nhiệt đới có mùa mưa và mùa khô rõ; lượng mưa biến động theo mùa.' : unit.id === 'D03' ? 'Thủy triều, độ mặn biến đổi, nền bùn và nước lợ/ven biển.' : 'Khí hậu ôn đới; nhiệt độ và điều kiện ánh sáng thay đổi theo mùa.'}</small></div>
          <div className={`resource-row ${focus === 'producers' ? 'selected-resource' : ''}`}><div className="resource-row-head"><strong>Sinh vật sản xuất</strong><span>{focus === 'producers' ? 'Đang chọn' : 'Thực vật'}</span></div><small>{unit.id === 'D01' ? 'Cây gỗ thường xanh và rụng lá, cây bụi, dây leo và thảm cỏ tùy kiểu sinh cảnh.' : unit.id === 'D02' ? 'Các loài cỏ và cây thân thảo đồng cỏ.' : unit.id === 'D03' ? 'Các loài cây ngập mặn như đước, mắm, bần và các loài cây chịu mặn khác.' : 'Rừng hỗn giao gồm cây lá rộng như sồi, trăn và một số loài cây lá kim.'}</small></div>
          <div className={`resource-row ${focus === 'consumers' ? 'selected-resource' : ''}`}><div className="resource-row-head"><strong>Sinh vật tiêu thụ</strong><span>{focus === 'consumers' ? 'Đang chọn' : 'Động vật'}</span></div><small>{unit.id === 'D01' ? 'Nhiều nhóm côn trùng, chim, thú và bò sát; thành phần cụ thể phụ thuộc sinh cảnh.' : unit.id === 'D02' ? 'Thú ăn cỏ như linh dương, ngựa vằn và thú ăn thịt như sư tử.' : unit.id === 'D03' ? 'Cá, giáp xác, thân mềm, chim và các động vật ven biển.' : 'Động vật ăn cỏ, thú ăn thịt, chim và côn trùng; có thể kể bò rừng châu Âu.'}</small></div>
          <div className={`resource-row ${focus === 'decomposers' ? 'selected-resource' : ''}`}><div className="resource-row-head"><strong>Sinh vật phân giải</strong><span>{focus === 'decomposers' ? 'Đang chọn' : 'Vi khuẩn, nấm'}</span></div><small>Vi khuẩn và nấm phân giải xác, chất thải hữu cơ, góp phần đưa chất vô cơ trở lại môi trường.</small></div>
        </div>
        <div className="scientific-note"><Info size={16}/><span>{focus === 'environment' ? 'Câu hỏi quan sát: nhân tố vô sinh nào có thể giới hạn sự phân bố của sinh vật tại đây?' : focus === 'producers' ? 'Câu hỏi quan sát: sinh vật sản xuất chuyển năng lượng ánh sáng thành năng lượng hóa học trong chất hữu cơ như thế nào?' : focus === 'consumers' ? 'Câu hỏi quan sát: sinh vật tiêu thụ nhận vật chất và năng lượng từ những nguồn thức ăn nào?' : 'Câu hỏi quan sát: nếu thiếu sinh vật phân giải, xác và chất thải hữu cơ sẽ tích lũy và chu trình vật chất bị ảnh hưởng ra sao?'}</span></div>
        <div className="scientific-note"><Info size={16}/><span>Đây là mô tả khái quát phục vụ học tập. Thành phần loài thực tế thay đổi theo khu vực, mùa và điều kiện khảo sát; không sử dụng các mô tả này như số liệu điều tra.</span></div>
      </div>}
      <div className="table-disclosure"><span className="text-btn">Trạng thái dữ liệu: {dataLabel}</span></div>
    </main>

    <aside className="panel learning-panel">
      <LearningGuide steps={steps} index={stepIndex} setIndex={setStepIndex} answers={answers} setAnswers={setAnswers} onComplete={() => setKnowledgeReady(true)} />
      {knowledgeReady && <KnowledgePanel text={knowledge} />}
    </aside>
  </div>;
}
