import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { roleExercise, roleLabels } from '../data/foodWeb';
import type { TrophicRole } from '../types';

const roles: TrophicRole[] = ['producer', 'consumer', 'decomposer'];

export default function RoleSortExercise() {
  const [answers, setAnswers] = useState<Record<string, TrophicRole>>({});
  const [checked, setChecked] = useState(false);
  const total = roleExercise.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = useMemo(
    () => roleExercise.filter((item) => answers[item.id] === item.answer).length,
    [answers],
  );

  return (
    <div className="role-sort">
      <div className="role-sort-head">
        <div>
          <h4>Xếp vai trò cho từng sinh vật</h4>
          <p>Chọn vai trò đúng cho mỗi sinh vật, sau đó kiểm tra để xem giải thích.</p>
        </div>
        <span className="role-progress">{answeredCount}/{total} đã chọn</span>
      </div>

      <div className="role-items">
        {roleExercise.map((item) => {
          const answer = answers[item.id];
          const isCorrect = answer === item.answer;
          return (
            <div key={item.id} className={`role-item ${checked ? (isCorrect ? 'correct' : 'incorrect') : ''}`}>
              <div className="role-item-label">
                <span>{item.emoji}</span>
                <strong>{item.label}</strong>
              </div>
              <div className="role-options">
                {roles.map((role) => (
                  <button
                    key={role}
                    className={`role-option ${answer === role ? 'selected' : ''}`}
                    onClick={() => {
                      setAnswers({ ...answers, [item.id]: role });
                      setChecked(false);
                    }}
                    aria-pressed={answer === role}
                  >
                    {roleLabels[role]}
                  </button>
                ))}
              </div>
              {checked && (
                <p className="role-feedback">
                  {isCorrect ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                  <span>
                    {isCorrect ? 'Chính xác. ' : `Chưa đúng — đáp án: ${roleLabels[item.answer]}. `}
                    {item.explanation}
                  </span>
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="role-actions">
        <button className="btn primary" disabled={answeredCount < total} onClick={() => setChecked(true)}>
          Kiểm tra kết quả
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
        {checked && <span className="role-score">Đúng {correctCount}/{total}</span>}
      </div>
    </div>
  );
}
