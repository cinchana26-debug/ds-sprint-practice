import React, { useEffect, useMemo, useState } from 'react';
import { questions, units } from './questions';

const LETTERS = ['A','B','C','D'];
const STORE = 'ds-sprint-progress-v1';

function readSaved() {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; }
}
function App() {
  const [unit, setUnit] = useState('all');
  const [mode, setMode] = useState('practice');
  const [shuffle, setShuffle] = useState(false);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [session, setSession] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [saved, setSaved] = useState(readSaved);
  const [finished, setFinished] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const base = useMemo(() => questions.filter(q =>
    (unit === 'all' || q.unit === Number(unit)) &&
    (!onlyWrong || saved[q.id]?.wrong)
  ), [unit, onlyWrong, saved, session]);
  const list = useMemo(() => {
    if (!shuffle) return base;
    const copy = [...base];
    let seed = session + 17;
    for (let i=copy.length-1;i>0;i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = Math.floor((seed/233280)*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    return copy;
  }, [base, shuffle, session]);
  const current = list[index];
  const selected = current ? answers[current.id] : null;
  const isChecked = current ? !!checked[current.id] : false;
  const correctCount = list.filter(q => checked[q.id] && answers[q.id] === q.answer).length;
  const attempted = list.filter(q => checked[q.id]).length;
  const percent = list.length ? Math.round((attempted/list.length)*100) : 0;

  useEffect(() => { localStorage.setItem(STORE, JSON.stringify(saved)); }, [saved]);
  useEffect(() => {
    setIndex(0); setAnswers({}); setChecked({}); setFinished(false);
  }, [unit, mode, shuffle, onlyWrong, session]);

  function choose(letter) {
    if (mode === 'test' && isChecked) return;
    setAnswers(prev => ({...prev,[current.id]:letter}));
    if (mode === 'practice') setChecked(prev => ({...prev,[current.id]:true}));
  }
  function checkAnswer() {
    if (!current || !selected) return;
    setChecked(prev => ({...prev,[current.id]:true}));
    setSaved(prev => ({...prev,[current.id]:{wrong:selected!==current.answer, last:selected}}));
  }
  function next() { if (index < list.length-1) setIndex(i=>i+1); else setFinished(true); }
  function restart() { setSession(s=>s+1); }
  function jump(i) { setIndex(i); setFinished(false); }
  function startWrong() { setOnlyWrong(v=>!v); }
  function finishTest() { setFinished(true); }

  if (finished) {
    const score = list.filter(q => answers[q.id] === q.answer).length;
    const done = list.filter(q => answers[q.id]).length;
    return <main className="shell">
      <header className="top"><div className="brand"><span className="brand-mark">DS</span><span>DS <b>SPRINT</b></span></div><span className="top-tag">CSE201 · MCQ PRACTICE</span></header>
      <section className="result card">
        <div className="result-icon">✓</div><p className="eyebrow">SESSION COMPLETE</p>
        <h1>{mode === 'test' ? 'Test submitted.' : 'Nice work.'}</h1>
        <div className="score">{score}<small> / {list.length}</small></div>
        <p className="muted">You answered {done} of {list.length} questions. Your score is based on correct answers.</p>
        <div className="scorebar"><span style={{width:`${list.length ? score/list.length*100 : 0}%`}} /></div>
        <div className="result-stats"><div><strong>{score}</strong><span>Correct</span></div><div><strong>{done-score}</strong><span>Incorrect</span></div><div><strong>{list.length-done}</strong><span>Skipped</span></div></div>
        <div className="actions center"><button className="primary" onClick={restart}>Practice again <span>↻</span></button><button className="secondary" onClick={()=>{setFinished(false);setIndex(0)}}>Review answers</button></div>
      </section>
    </main>;
  }

  return <main className="shell">
    <header className="top">
      <div className="brand"><span className="brand-mark">DS</span><span>DS <b>SPRINT</b></span></div>
      <span className="top-tag">CSE201 · MCQ PRACTICE</span>
    </header>

    <section className="hero">
      <div><p className="eyebrow">YOUR DATA STRUCTURES REVISION HUB</p><h1>Practice smart.<br/><em>Score higher.</em></h1>
      <p className="hero-copy">150 MCQs. 5 units. Instant feedback, focused revision, and a test mode to check your preparation.</p></div>
      <div className="hero-art"><div className="orb">DS</div><span className="float-chip chip-one">150 questions</span><span className="float-chip chip-two">5 units</span><span className="float-chip chip-three">CSE201</span></div>
    </section>

    <section className="stats-row">
      <div className="stat card"><span className="stat-icon">▦</span><div><strong>150</strong><small>Total questions</small></div></div>
      <div className="stat card"><span className="stat-icon">◈</span><div><strong>05</strong><small>Units covered</small></div></div>
      <div className="stat card"><span className="stat-icon">✓</span><div><strong>{Object.keys(saved).length}</strong><small>Questions attempted</small></div></div>
    </section>

    <section className="workspace">
      <aside className="sidebar card">
        <div className="section-heading"><div><p className="eyebrow">SET UP</p><h2>Choose your session</h2></div></div>
        <label className="field-label">SELECT UNIT</label>
        <div className="unit-list">
          <button className={`unit-option ${unit==='all'?'active':''}`} onClick={()=>setUnit('all')}><span className="unit-number">◎</span><span><b>All units</b><small>150 questions</small></span><span className="unit-arrow">›</span></button>
          {units.map(u=><button key={u.id} className={`unit-option ${unit===String(u.id)?'active':''}`} onClick={()=>setUnit(String(u.id))}><span className="unit-number">{String(u.id).padStart(2,'0')}</span><span><b>Unit {u.id}</b><small>{u.name}</small></span><span className="unit-arrow">›</span></button>)}
        </div>
        <div className="divider"/>
        <label className="field-label">PRACTICE MODE</label>
        <div className="mode-switch">
          <button className={mode==='practice'?'selected':''} onClick={()=>setMode('practice')}><b>Practice</b><small>Instant answer check</small></button>
          <button className={mode==='test'?'selected':''} onClick={()=>setMode('test')}><b>Test</b><small>Check at your pace</small></button>
        </div>
        <label className="toggle-row"><span><b>Shuffle questions</b><small>Mix the question order</small></span><input type="checkbox" checked={shuffle} onChange={e=>setShuffle(e.target.checked)}/><i/></label>
        <label className="toggle-row"><span><b>Wrong answers only</b><small>Revise questions you missed</small></span><input type="checkbox" checked={onlyWrong} onChange={e=>setOnlyWrong(e.target.checked)}/><i/></label>
        <button className="reset-link" onClick={()=>{setSaved({});setAnswers({});setChecked({});}}>↺ Reset saved progress</button>
      </aside>

      <section className="quiz card">
        <div className="quiz-head"><div><p className="eyebrow">{mode==='practice'?'LEARNING MODE':'MOCK TEST'}</p><h2>{unit==='all'?'All units':`Unit ${unit}`}</h2></div><span className="question-count">{list.length ? `QUESTION ${index+1} / ${list.length}` : 'NO QUESTIONS'}</span></div>
        {list.length===0 ? <div className="empty"><div>◎</div><h3>No questions in this filter yet</h3><p>Try switching off “Wrong answers only” or choose another unit.</p><button className="primary" onClick={()=>setOnlyWrong(false)}>Show all questions</button></div> : <>
          <div className="progress-meta"><span>SESSION PROGRESS</span><b>{attempted} of {list.length} answered</b></div>
          <div className="progress-track"><span style={{width:`${percent}%`}}/></div>
          <div className="question-meta"><span className="unit-pill">UNIT {current.unit}</span><span>Question {current.number}</span><button className="grid-link" onClick={()=>setShowAll(v=>!v)}>▦ {showAll?'Hide':'Question'} navigator</button></div>
          <h3 className="question-text">{current.question}</h3>
          <div className="options">
            {current.options.map((option,i)=>{
              const letter=LETTERS[i], chosen=selected===letter, right=isChecked && letter===current.answer, wrong=isChecked && chosen && letter!==current.answer;
              return <button key={letter} className={`option ${chosen?'chosen':''} ${right?'right':''} ${wrong?'wrong':''}`} onClick={()=>choose(letter)} disabled={mode==='test'&&isChecked}>
                <span className="option-letter">{letter}</span><span className="option-text">{option}</span>
                {right&&<span className="option-status">✓</span>}{wrong&&<span className="option-status">×</span>}
              </button>;
            })}
          </div>
          {mode==='practice' && isChecked && <div className={`feedback ${selected===current.answer?'good':'bad'}`}><b>{selected===current.answer?'Correct!':'Not quite.'}</b><span>{selected===current.answer?'You got it right.':`Correct answer: ${current.answer}. ${current.options[LETTERS.indexOf(current.answer)]}`}</span></div>}
          {mode==='test' && !isChecked && <p className="test-note">Choose an option, then select “Check answer” to lock in your response.</p>}
          <div className="quiz-footer"><button className="secondary" onClick={()=>setIndex(i=>Math.max(0,i-1))} disabled={index===0}>← Previous</button>
            <div className="footer-actions">{mode==='test'&&!isChecked&&<button className="check-btn" onClick={checkAnswer} disabled={!selected}>Check answer</button>}
            <button className="primary" onClick={next}>{index===list.length-1?'Finish session':'Next question'} <span>→</span></button></div>
          </div>
          {showAll&&<div className="navigator"><div className="nav-head"><b>Question navigator</b><small>Green = answered correctly · Red = incorrect</small></div><div className="nav-grid">{list.map((q,i)=><button key={q.id} onClick={()=>jump(i)} className={`${i===index?'current':''} ${checked[q.id]?(answers[q.id]===q.answer?'nav-right':'nav-wrong'):''}`}>{i+1}</button>)}</div></div>}
        </>}
      </section>
    </section>
    <footer><span>DS SPRINT</span><span>Built for focused CSE201 revision</span><span>Progress stays on this device</span></footer>
  </main>;
}
export default App;
