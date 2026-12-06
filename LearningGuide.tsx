import { ChevronLeft, ChevronRight, Lightbulb, NotebookPen, Sparkles } from 'lucide-react';
import type { LearningStep } from '../types';

export default function LearningGuide({ steps, index, setIndex, answers, setAnswers, onComplete }: {
  steps: LearningStep[]; index: number; setIndex: (n: number) => void;
  answers: Record<number, string>; setAnswers: (a: Record<number, string>) => void; onComplete: () => void;
}) {
  if (!steps.length) return <section className="learning-card"><h3>Chưa có nhiệm vụ</h3><p>Nội dung bài học đang được hoàn thiện.</p></section>;
  const step = steps[index];
  const answered = (i: number) => (answers[i] || '').trim().length > 0;
  const complete = steps.every((_, i) => answered(i));
  return <section className="learning-card">
    <div className="learning-head"><div><span className="eyebrow">NHIỆM VỤ HỌC TẬP</span><h3>{step.title}</h3></div><span className="step-counter">Bước {index + 1}/{steps.length}</span></div>
    <div className="step-track">{steps.map((s, i) => <button key={s.title} aria-label={`Đến bước ${i + 1}`} disabled={i > 0 && !steps.slice(0, i).every((_, j) => answered(j))} onClick={() => setIndex(i)} className={`step-dot ${i === index ? 'active' : ''} ${answered(i) ? 'done' : ''}`} />)}</div>
    <p className="task-prompt">{step.prompt}</p>
    <label className="answer-label"><NotebookPen size={15} /> Ghi nhận của em</label>
    <textarea className="answer-input" value={answers[index] || ''} onChange={e => setAnswers({ ...answers, [index]: e.target.value })} placeholder="Viết nhận xét hoặc câu trả lời của em tại đây…" rows={3} />
    <details className="hint-box"><summary><Lightbulb size={15} /> Xem gợi ý</summary><p>{step.hint}</p></details>
    <div className="learning-actions">
      <button className="btn secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}><ChevronLeft size={16} /> Trước</button>
      {index < steps.length - 1
        ? <button className="btn primary" disabled={!answered(index)} onClick={() => setIndex(index + 1)}>Bước tiếp theo <ChevronRight size={16} /></button>
        : <button className="btn primary" disabled={!complete} onClick={onComplete}><Sparkles size={16} /> Hình thành kiến thức</button>}
    </div>
    {complete && <div className="complete-note">Đã hoàn thành các nhiệm vụ. Em có thể xem phần kiến thức tổng kết.</div>}
  </section>;
}
