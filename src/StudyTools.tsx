import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Moon, Sun, X } from 'lucide-react';
import './study-tools.css';

type ExamEvent = { id: string; exam: string; stage: string; date: string; status: 'confirmed' | 'tentative'; source: string };

// Confirmed dates are from the official IBPS 2026-27 calendar. Add new official dates here.
// Do not convert an expected month into a made-up day.
export const BANK_EXAM_EVENTS: ExamEvent[] = [
  { id: 'rrb-oa-mains-2027', exam: 'IBPS RRB Office Assistant', stage: 'Mains', date: '2027-01-30', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'po-pre-2026', exam: 'IBPS PO / MT', stage: 'Prelims', date: '2026-08-22', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'po-pre-2026b', exam: 'IBPS PO / MT', stage: 'Prelims', date: '2026-08-23', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'po-main-2026', exam: 'IBPS PO / MT', stage: 'Mains', date: '2026-10-04', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'so-pre-2026', exam: 'IBPS SO', stage: 'Prelims', date: '2026-08-29', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'so-main-2026', exam: 'IBPS SO', stage: 'Mains', date: '2026-11-01', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'csa-pre-2026', exam: 'IBPS CSA / Clerk', stage: 'Prelims', date: '2026-10-10', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'csa-pre-2026b', exam: 'IBPS CSA / Clerk', stage: 'Prelims', date: '2026-10-11', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'csa-main-2026', exam: 'IBPS CSA / Clerk', stage: 'Mains', date: '2026-12-27', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'rrb-po-pre-2026', exam: 'IBPS RRB Officer Scale I', stage: 'Prelims', date: '2026-11-21', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'rrb-po-pre-2026b', exam: 'IBPS RRB Officer Scale I', stage: 'Prelims', date: '2026-11-22', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'rrb-po-main-2026', exam: 'IBPS RRB Officer Scale I', stage: 'Mains', date: '2026-12-20', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'rrb-oa-pre-2026', exam: 'IBPS RRB Office Assistant', stage: 'Prelims', date: '2026-12-06', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'rrb-oa-pre-2026b', exam: 'IBPS RRB Office Assistant', stage: 'Prelims', date: '2026-12-12', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
  { id: 'rrb-oa-pre-2026c', exam: 'IBPS RRB Office Assistant', stage: 'Prelims', date: '2026-12-13', status: 'confirmed', source: 'https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf' },
];

const fmt = (d: Date, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-IN', options).format(d);
const toLocalDate = (iso: string) => new Date(`${iso}T00:00:00`);

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('recallwise-theme') as 'light' | 'dark') || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('recallwise-theme', theme);
  }, [theme]);
  return <button className="rw-theme-toggle" type="button" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
    {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}<span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
  </button>;
}

export function UpcomingExamCard({ onOpen }: { onOpen: () => void }) {
  const next = useMemo(() => BANK_EXAM_EVENTS.filter(e => e.status === 'confirmed' && toLocalDate(e.date).getTime() >= new Date(new Date().toDateString()).getTime()).sort((a,b) => a.date.localeCompare(b.date))[0], []);
  const days = next ? Math.ceil((toLocalDate(next.date).getTime() - new Date(new Date().toDateString()).getTime()) / 86400000) : null;
  return <button type="button" className="rw-upcoming-card" onClick={onOpen}>
    <div className="rw-upcoming-icon"><CalendarDays size={20}/></div>
    <div className="rw-upcoming-copy"><span className="rw-kicker">UPCOMING BANK EXAM</span>
      {next ? <><strong>{next.exam}</strong><span>{next.stage} · {fmt(toLocalDate(next.date), { day: 'numeric', month: 'long', year: 'numeric' })}</span></> : <><strong>No confirmed exam date ahead</strong><span>Open calendar to view announced and pending schedules.</span></>}
    </div>
    <div className="rw-countdown">{days !== null ? <><b>{days}</b><span>days left</span></> : <><b>—</b><span>awaiting dates</span></>}</div>
    <span className="rw-open-calendar">View calendar <ChevronRight size={15}/></span>
  </button>;
}

export function ExamCalendarModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const today = new Date();
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState<string | null>(null);
  if (!open) return null;
  const year = month.getFullYear(), m = month.getMonth();
  const firstDay = new Date(year, m, 1).getDay();
  const daysInMonth = new Date(year, m + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({length: daysInMonth}, (_,i)=>i+1)];
  const monthEvents = BANK_EXAM_EVENTS.filter(e => { const d=toLocalDate(e.date); return d.getFullYear()===year && d.getMonth()===m; });
  const upcoming = BANK_EXAM_EVENTS.filter(e => toLocalDate(e.date).getTime() >= new Date(new Date().toDateString()).getTime()).sort((a,b)=>a.date.localeCompare(b.date));
  const selectedEvents = selected ? BANK_EXAM_EVENTS.filter(e=>e.date===selected) : [];
  const awaiting = ['SBI PO 2027','SBI Clerk 2027','IBPS PO 2027','IBPS CSA / Clerk 2027','IBPS SO 2027','IBPS RRB 2027'];
  return <div className="rw-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
    <section className="rw-calendar-modal" role="dialog" aria-modal="true" aria-labelledby="rw-calendar-title">
      <header className="rw-calendar-head"><div><span className="rw-kicker">PLAN YOUR PREPARATION</span><h2 id="rw-calendar-title">Bank exam calendar</h2><p>Official dates are marked confirmed. Unannounced dates are not guessed.</p></div><button className="rw-close" onClick={onClose} aria-label="Close calendar"><X size={19}/></button></header>
      <div className="rw-calendar-layout"><div className="rw-calendar-main">
        <div className="rw-month-nav"><button onClick={()=>setMonth(new Date(year,m-1,1))} aria-label="Previous month"><ChevronLeft/></button><strong>{fmt(month,{month:'long',year:'numeric'})}</strong><button onClick={()=>setMonth(new Date(year,m+1,1))} aria-label="Next month"><ChevronRight/></button></div>
        <div className="rw-calendar-grid">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><span className="rw-weekday" key={d}>{d}</span>)}{cells.map((day,i)=>{const iso=day?`${year}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`:'';const ev=monthEvents.filter(e=>e.date===iso);return <button key={`${year}-${m}-${i}`} disabled={!day} onClick={()=>setSelected(iso)} className={`rw-day ${iso===selected?'selected':''} ${iso===new Date().toLocaleDateString('en-CA')?'today':''} ${ev.length?'has-event':''}`}><span>{day||''}</span>{ev.length>0&&<i/>}</button>})}</div>
        <div className="rw-calendar-legend"><span><i/> Exam date</span><span><i className="today-dot"/> Today</span></div>
        {selectedEvents.length>0&&<div className="rw-selected-events"><b>{fmt(toLocalDate(selected!),{day:'numeric',month:'long',year:'numeric'})}</b>{selectedEvents.map(e=><div key={e.id}><strong>{e.exam}</strong><span>{e.stage} · Confirmed</span></div>)}</div>}
        {selected && !selectedEvents.length&&<div className="rw-selected-events"><b>{fmt(toLocalDate(selected),{day:'numeric',month:'long',year:'numeric'})}</b><span>No exam date listed for this day.</span></div>}
      </div><aside className="rw-calendar-upcoming"><h3>Upcoming confirmed dates</h3>{upcoming.length?upcoming.map(e=><div className="rw-event-row" key={e.id}><div className="rw-event-date"><b>{fmt(toLocalDate(e.date),{day:'2-digit'})}</b><span>{fmt(toLocalDate(e.date),{month:'short'})}</span></div><div><strong>{e.exam}</strong><span>{e.stage} · {fmt(toLocalDate(e.date),{year:'numeric'})}</span></div></div>):<p className="rw-no-dates">No future dates have been confirmed in the current calendar. Check official notices for updates.</p>}<div className="rw-awaiting"><b>2027 dates awaited</b>{awaiting.map(name=><span key={name}>{name}</span>)}</div><a href="https://www.ibps.in/" target="_blank" rel="noreferrer">IBPS official website ↗</a></aside></div>
      <footer className="rw-calendar-foot">Schedule source: <a href="https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf" target="_blank" rel="noreferrer">IBPS tentative calendar 2026–27</a>. Dates may be revised by the exam authority.</footer>
    </section>
  </div>;
}
