import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { interactions, interactionList, signScenarios, signsText } from '../data/interactions';
import type { InteractionKey } from '../types';

const groupInfo = {
  support: {
    title: 'Quan hệ hỗ trợ',
    note: 'Cả hai loài đều có lợi, hoặc một loài có lợi còn loài kia không bị ảnh hưởng rõ. Cần phân biệt mức độ gắn bó: cộng sinh thường bắt buộc, hợp tác không bắt buộc, hội sinh chỉ một phía có lợi.',
  },
  antagonistic: {
    title: 'Quan hệ đối kháng',
    note: 'Ít nhất một loài bị bất lợi. Cạnh tranh cần nhu cầu trùng lặp về nguồn sống giới hạn; kí sinh và sinh vật ăn sinh vật khác nhau ở cách tác động lên vật chủ/con mồi.',
  },
} as const;

export default function InteractionPanel({
  unitId,
  focus,
  setFocus,
}: {
  unitId: string;
  focus: InteractionKey;
  setFocus: (key: InteractionKey) => void;
}) {
  const group = unitId === 'B01' ? 'support' : unitId === 'B02' ? 'antagonistic' : undefined;
  const list = useMemo(() => interactionList(group), [group]);
  const active = list.find((item) => item.key === focus) ?? list[0];
  const scenarios = useMemo(
    () => signScenarios.filter((item) => (group ? interactions[item.answer].group === group : true)),
    [group],
  );
  const [answers, setAnswers] = useState<Record<string, InteractionKey>>({});
  const [checked, setChecked] = useState(false);
  const answeredCount = Object.keys(answers).length;
  const correctCount = scenarios.filter((item) => answers[item.id] === item.answer).length;

  if (!active) return null;

  return (
    <div className="interaction-panel">
      <div className="interaction-head">
        <div>
          <span className="eyebrow">MÔ PHỎNG QUAN HỆ</span>
          <h3>{group ? groupInfo[group].title : 'Bảng nhận diện quan hệ giữa các loài'}</h3>
        </div>
        <span className="mini-tag">TEXTBOOK · KHÁI NIỆM</span>
      </div>

      <div className="interaction-chips" role="tablist" aria-label="Chọn kiểu quan hệ">
        {list.map((item) => (
          <button
            key={item.key}
            role="tab"
            aria-selected={active.key === item.key}
            className={`interaction-chip ${active.key === item.key ? 'active' : ''}`}
            onClick={() => setFocus(item.key)}
          >
            {item.name} <span>{signsText(item.key)}</span>
          </button>
        ))}
      </div>

      <div className="interaction-detail">
        <div className="sign-row" aria-label={`Dấu tác động ${signsText(active.key)}`}>
          <div className="sign-card">
            <small>Loài 1</small>
            <strong className={`sign sign-${active.signs[0] === '+' ? 'plus' : active.signs[0] === '−' ? 'minus' : 'zero'}`}>
              {active.signs[0]}
            </strong>
            <span>tác động</span>
          </div>
          <div className="sign-divider">↔</div>
          <div className="sign-card">
            <small>Loài 2</small>
            <strong className={`sign sign-${active.signs[1] === '+' ? 'plus' : active.signs[1] === '−' ? 'minus' : 'zero'}`}>
              {active.signs[1]}
            </strong>
            <span>tác động</span>
          </div>
          <div className="sign-meaning">
            <strong>{active.name}</strong>
            <span>{active.bindingLabel ?? (active.group === 'support' ? 'Quan hệ hỗ trợ' : 'Quan hệ đối kháng')}</span>
          </div>
        </div>
        <p className="interaction-summary">{active.summary}</p>
        <p className="interaction-example"><strong>Ví dụ:</strong> {active.example}</p>
      </div>

      <div className="interaction-note">{group ? groupInfo[group].note : 'Dấu (+), (−), (0) mô tả lợi ích hoặc bất lợi của từng loài trong tình huống cụ thể, không phải thuộc tính cố định của loài.'}</div>

      <div className="scenario-quiz">
        <div className="scenario-quiz-head">
          <div>
            <h4>Tình huống luyện đọc dấu</h4>
            <p>Đọc mô tả, xác định dấu tác động rồi chọn kiểu quan hệ tương ứng.</p>
          </div>
          <span className="role-progress">{answeredCount}/{scenarios.length} đã trả lời</span>
        </div>

        <div className="scenario-list">
          {scenarios.map((item, index) => {
            const answer = answers[item.id];
            const isCorrect = answer === item.answer;
            return (
              <div key={item.id} className={`scenario-quiz-item ${checked ? (isCorrect ? 'correct' : 'incorrect') : ''}`}>
                <div className="scenario-quiz-text">
                  <span className="scenario-index">{index + 1}</span>
                  <div>
                    <p>{item.scenario}</p>
                    <small>Hai loài: {item.species[0]} và {item.species[1]}</small>
                  </div>
                </div>
                <div className="scenario-options">
                  {list.map((option) => (
                    <button
                      key={option.key}
                      className={`scenario-option ${answer === option.key ? 'selected' : ''}`}
                      aria-pressed={answer === option.key}
                      onClick={() => {
                        setAnswers({ ...answers, [item.id]: option.key });
                        setChecked(false);
                      }}
                    >
                      {option.name} <span>{signsText(option.key)}</span>
                    </button>
                  ))}
                </div>
                {checked && (
                  <p className="scenario-feedback">
                    {isCorrect ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                    <span>
                      {isCorrect ? 'Chính xác. ' : `Chưa đúng — đáp án: ${interactions[item.answer].name}. `}
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="role-actions">
          <button className="btn primary" disabled={answeredCount < scenarios.length} onClick={() => setChecked(true)}>
            Kiểm tra cách đọc dấu
          </button>
          <button
            className="btn secondary"
            onClick={() => {
              setAnswers({});
              setChecked(false);
            }}
          >
            <RotateCcw size={15} /> Làm lại
          </button>
          {checked && <span className="role-score">Đúng {correctCount}/{scenarios.length}</span>}
        </div>
      </div>
    </div>
  );
}
