import { useMemo, useState } from 'react';
import './score-estimator.css';

type Section = { name: string; questions: number; marks: number };
type Exam = { id: string; name: string; stage: string; totalMarks: number; negative: number; sections: Section[]; patternSource: string; sourceLabel: string; vacancies2026?: number };

// Keep this file as the single place to maintain exam patterns and historical data.
// Never fill a cutoff/vacancy with an estimate: use null until verified from an official notice/result.
const EXAMS: Exam[] = [
  { id: 'ibps-po-pre', name: 'IBPS PO', stage: 'Prelims', totalMarks: 100, negative: 0.25, sections: [
    { name: 'English Language', questions: 30, marks: 30 },
    { name: 'Quantitative Aptitude', questions: 35, marks: 30 },
    { name: 'Reasoning Ability', questions: 35, marks: 40 },
  ], patternSource: 'https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf', sourceLabel: 'IBPS CRP PO/MT-XVI 2026 official notification' },
  { id: 'sbi-po-pre', name: 'SBI PO', stage: 'Prelims', totalMarks: 100, negative: 0.25, sections: [
    { name: 'English Language', questions: 40, marks: 40 },
    { name: 'Quantitative Aptitude', questions: 30, marks: 30 },
    { name: 'Reasoning Ability', questions: 30, marks: 30 },
  ], patternSource: 'https://sbi.bank.in/documents/77530/57941334/18062026_1_Detailed_Adv.2026.pdf/1f1a9532-8a2f-6e59-08a0-616d62a497b1?download=true', sourceLabel: 'SBI PO CRPD/PO/2026-27/09 official notification', vacancies2026: 1500 },
];

// Populate after checking official scorecards/results and recruitment notices.
// Cutoff is category + stage specific; vacancies are recruitment-cycle totals.
const HISTORY: Record<string, { year: string; cutoff: Record<string, number | null>; vacancies: number | null; note?: string }[]> = {
  'ibps-po-pre': [
    { year: '2025', cutoff: { General: null, OBC: null, EWS: null, SC: null, ST: null }, vacancies: null, note: 'Add verified CRP PO-XV figures' },
    { year: '2024', cutoff: { General: null, OBC: null, EWS: null, SC: null, ST: null }, vacancies: null, note: 'Add verified CRP PO-XIV figures' },
  ],
  'sbi-po-pre': [
    { year: '2025', cutoff: { General: null, OBC: null, EWS: null, SC: null, ST: null }, vacancies: null, note: 'Add verified SBI PO 2025 result figures' },
    { year: '2024', cutoff: { General: null, OBC: null, EWS: null, SC: null, ST: null }, vacancies: null, note: 'Add verified SBI PO 2024 result figures' },
  ],
};
const CATEGORIES = ['General', 'OBC', 'EWS', 'SC', 'ST'];

export default function ScoreEstimator() {
  const [examId, setExamId] = useState(EXAMS[0].id);
  const [category, setCategory] = useState('General');
  const [correct, setCorrect] = useState<number[]>(EXAMS[0].sections.map(() => 0));
  const [wrong, setWrong] = useState<number[]>(EXAMS[0].sections.map(() => 0));
  const exam = EXAMS.find(e => e.id === examId)!;
  const score = useMemo(() => exam.sections.reduce((sum, s, i) => {
    const perQuestion = s.marks / s.questions;
    return sum + correct[i] * perQuestion - wrong[i] * perQuestion * exam.negative;
  }, 0), [exam, correct, wrong]);
  const attempted = correct.reduce((a, b) => a + b, 0) + wrong.reduce((a, b) => a + b, 0);
  const maxPossible = exam.totalMarks;
  const history = HISTORY[examId] || [];
  const changeExam = (id: string) => {
    setExamId(id);
    const next = EXAMS.find(e => e.id === id)!;
    setCorrect(next.sections.map(() => 0));
    setWrong(next.sections.map(() => 0));
  };
  const update = (setter: typeof setCorrect, values: number[], index: number, value: string, cap: number) => {
    const n = Math.max(0, Math.min(cap, Number(value) || 0));
    const next = [...values]; next[index] = n; setter(next);
  };

  return <div className="se-wrap">
    <div className="se-heading"><div><span className="se-kicker">PLAN WITH NUMBERS, NOT GUESSWORK</span><h1>Score estimator <i>&amp; possibility</i></h1><p>Calculate your expected score, then compare it with verified historical cutoffs and recruitment data.</p></div><span className="se-live">2026 PATTERN</span></div>
    <div className="se-layout">
      <section className="se-panel">
        <div className="se-panel-head"><div><small>01 / EXAM DETAILS</small><h2>Calculate your score</h2></div></div>
        <div className="se-controls"><label>Banking exam<select value={examId} onChange={e => changeExam(e.target.value)}>{EXAMS.map(e => <option key={e.id} value={e.id}>{e.name} · {e.stage}</option>)}</select></label><label>Category<select value={category} onChange={e => setCategory(e.target.value)}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label></div>
        <div className="se-table-scroll"><table className="se-input-table"><thead><tr><th>Section</th><th>Correct</th><th>Wrong</th><th>Attempted</th></tr></thead><tbody>{exam.sections.map((s, i) => <tr key={s.name}><td><b>{s.name}</b><small>{s.questions} Q · {s.marks} marks</small></td><td><input aria-label={`${s.name} correct`} type="number" min="0" max={s.questions} value={correct[i]} onChange={e => update(setCorrect, correct, i, e.target.value, s.questions - wrong[i])}/></td><td><input aria-label={`${s.name} wrong`} type="number" min="0" max={s.questions} value={wrong[i]} onChange={e => update(setWrong, wrong, i, e.target.value, s.questions - correct[i])}/></td><td className="se-attempted">{correct[i] + wrong[i]} / {s.questions}</td></tr>)}</tbody></table></div>
        <div className="se-marking-note">Negative marking: <b>{exam.negative * 100}% of the question's marks</b> per wrong answer. Unattempted questions carry no penalty.</div>
        <div className="se-total"><div><small>YOUR ESTIMATED SCORE</small><strong>{score.toFixed(2)} <em>/ {maxPossible}</em></strong><span>{attempted} questions attempted</span></div><div className="se-total-meter"><span style={{ width: `${Math.max(0, Math.min(100, score / maxPossible * 100))}%` }}/></div></div>
        <p className="se-disclaimer">This is a raw-score estimate using the published section-wise marks. Actual scores may be normalised or adjusted by the exam authority.</p>
      </section>
      <section className="se-panel se-side"><small>02 / YOUR COMPARISON</small><h2>Selection possibility</h2><div className="se-possibility"><span className="se-target">◎</span><div><b>Historical comparison pending verification</b><p>We won't show a misleading “high chance” label until the matching category and stage cutoffs are verified.</p></div></div><div className="se-quick-stats"><div><small>2026 VACANCIES</small><b>{exam.vacancies2026?.toLocaleString('en-IN') ?? '—'}</b></div><div><small>ATTEMPTED</small><b>{attempted}/{exam.sections.reduce((n, s) => n + s.questions, 0)}</b></div></div><a className="se-source" href={exam.patternSource} target="_blank" rel="noreferrer">View 2026 official pattern ↗</a></section>
    </div>
    <section className="se-panel se-history"><div className="se-panel-head"><div><small>03 / LAST TWO RECRUITMENT CYCLES</small><h2>Cutoff & vacancy analysis</h2></div><span className="se-category-chip">{category} · {exam.stage}</span></div><div className="se-table-scroll"><table className="se-history-table"><thead><tr><th>Year</th><th>{category} cutoff</th><th>Total vacancies</th><th>Data status</th></tr></thead><tbody>{history.map(row => <tr key={row.year}><td><b>{row.year}</b></td><td>{row.cutoff[category] ?? 'Not verified'}</td><td>{row.vacancies?.toLocaleString('en-IN') ?? 'Not verified'}</td><td><span className="se-pending">{row.note || 'Needs source'}</span></td></tr>)}<tr><td><b>2026</b></td><td>Result pending</td><td>{exam.vacancies2026?.toLocaleString('en-IN') ?? 'Not verified'}</td><td><span className="se-current">Current cycle</span></td></tr></tbody></table></div><p className="se-data-note">Cutoffs are category- and stage-specific. Add only published figures from official result notices; do not compare Prelims cutoffs with Mains or final cutoffs.</p></section>
    <div className="se-footnote">Score estimator is an indicative preparation tool, not a probability guarantee or a prediction of final selection. Final selection depends on vacancies, category, normalisation, sectional requirements and later stages.</div>
  </div>;
}
