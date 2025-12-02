// src/pages/SummaryPage.jsx

// import { useParams, useNavigate } from 'react-router-dom';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// export default function SummaryPage() {
//   const { sessionId } = useParams();  // ← This is a STRING
//   const navigate = useNavigate();

//   const history = JSON.parse(localStorage.getItem('history') || '[]');

//   // ← FIX: Compare as STRING, not number
//   const session = history.find(s => String(s.id) === sessionId);

//   if (!session) {
//     return (
//       <div className="container py-5 text-center">
//         <h3>No session found</h3>
//         <button className="btn btn-primary mt-3" onClick={() => navigate('/interview')}>
//           Start New Interview
//         </button>
//       </div>
//     );
//   }

//   const { chat, scores, date, role, difficulty, questionsAnswered = scores.length, totalQuestions = 20 } = session;

//   const avgScore = scores.length > 0
//     ? scores.reduce((sum, s) => {
//         const values = Object.values(s);
//         return sum + values.reduce((a, b) => a + b) / values.length;
//       }, 0) / scores.length
//     : 0;

//   const starRating = Math.round(avgScore / 2);
//   const isCompleted = questionsAnswered === totalQuestions;

//   const chartData = [
//     { name: 'Correctness', value: Math.round(scores.reduce((a, s) => a + (s.correctness || 0), 0) / scores.length || 0) },
//     { name: 'Depth', value: Math.round(scores.reduce((a, s) => a + (s.depth || 0), 0) / scores.length || 0) },
//     { name: 'Confidence', value: Math.round(scores.reduce((a, s) => a + (s.confidence || 0), 0) / scores.length || 0) },
//     { name: 'Clarity', value: Math.round(scores.reduce((a, s) => a + (s.clarity || 0), 0) / scores.length || 0) },
//     { name: 'Technical', value: Math.round(scores.reduce((a, s) => a + (s.technical || 0), 0) / scores.length || 0) },
//   ];

//   return (
//     <div className="container py-5">
//       <div className="text-center mb-5">
//         <h1 className="display-5 fw-bold">Interview Summary</h1>
//         <p className="text-muted">{date}</p>
//         <div className="d-flex justify-content-center gap-3 flex-wrap">
//           <span className="badge bg-primary fs-6">{role}</span>
//           <span className="badge bg-secondary fs-6">{difficulty}</span>
//           <span className={`badge fs-6 ${isCompleted ? 'bg-success' : 'bg-warning text-dark'}`}>
//             {isCompleted ? 'Completed' : 'Aborted'}
//           </span>
//         </div>
//       </div>

//       <div className="row g-4">
//         <div className="col-lg-4">
//           <div className="card shadow-lg text-center">
//             <div className="card-body">
//               <h2>Final Score</h2>
//               <div className="display-1 fw-bold text-primary">{avgScore.toFixed(1)}</div>
//               <div className="display-5 my-3">
//                 {'filled star'.repeat(starRating)}{'empty star'.repeat(5 - starRating)}
//               </div>
//               <p className="fs-4 text-muted">{questionsAnswered} / {totalQuestions} answered</p>
//             </div>
//           </div>
//         </div>


//         <div className="col-lg-8">
//           <div className="card shadow">
//             <div className="card-body">
//               <h3>Performance</h3>
//               <ResponsiveContainer width="100%" height={300}>
//                 <BarChart data={chartData}>
//                   <XAxis dataKey="name" />
//                   <YAxis domain={[0, 10]} />
//                   <Tooltip />
//                   <Bar dataKey="value" fill="#6366f1" />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         </div>

//         <div className="col-12 text-center mt-4">
//           <button className="btn btn-primary btn-lg" onClick={() => navigate('/interview')}>
//             Start New Interview
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


















// src/pages/SummaryPage.jsx
// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// export default function SummaryPage() {
//   const { sessionId } = useParams();  // ← This is a STRING
//   const navigate = useNavigate();

//   const history = JSON.parse(localStorage.getItem('history') || '[]');

//   // ← FIX: Compare as STRING, not number
//   const session = history.find(s => String(s.id) === sessionId);

//   if (!session) {
//     return (
//       <div className="container py-5 text-center">
//         <h3>No session found</h3>
//         <button className="btn btn-primary mt-3" onClick={() => navigate('/interview')}>
//           Start New Interview
//         </button>
//       </div>
//     );
//   }

//   const { chat, scores, date, role, difficulty, questionsAnswered = scores.length, totalQuestions = 20 } = session;

//   const avgScore = scores.length > 0
//     ? scores.reduce((sum, s) => {
//         const values = Object.values(s);
//         return sum + values.reduce((a, b) => a + b) / values.length;
//       }, 0) / scores.length
//     : 0;

//   const starRating = Math.round(avgScore / 2);
//   const isCompleted = questionsAnswered === totalQuestions;

//   const chartData = [
//     { name: 'Correctness', value: Math.round(scores.reduce((a, s) => a + (s.correctness || 0), 0) / scores.length || 0) },
//     { name: 'Depth', value: Math.round(scores.reduce((a, s) => a + (s.depth || 0), 0) / scores.length || 0) },
//     { name: 'Confidence', value: Math.round(scores.reduce((a, s) => a + (s.confidence || 0), 0) / scores.length || 0) },
//     { name: 'Clarity', value: Math.round(scores.reduce((a, s) => a + (s.clarity || 0), 0) / scores.length || 0) },
//     { name: 'Technical', value: Math.round(scores.reduce((a, s) => a + (s.technical || 0), 0) / scores.length || 0) },
//   ];

//   return (
//     <div className="container py-5">
//       {/* Inline polished styles (no external CSS, no Tailwind) */}
//       <style>{`
//         /* Page background and center frame */
//         .summary-top {
//           background: linear-gradient(180deg, rgba(99,102,241,0.06), rgba(6,182,212,0.02));
//           border-radius: 14px;
//           padding: 28px;
//           margin-bottom: 28px;
//           box-shadow: 0 12px 36px rgba(16,24,40,0.06);
//           border: 1px solid rgba(99,102,241,0.06);
//         }

//         .summary-top h1 {
//           margin-bottom: 6px;
//           font-weight: 800;
//           letter-spacing: -0.6px;
//         }

//         .summary-top p {
//           margin-bottom: 0;
//           color: #6b7280;
//         }

//         .badge-custom {
//           padding: 9px 12px;
//           border-radius: 999px;
//           font-weight: 700;
//           box-shadow: 0 6px 18px rgba(16,24,40,0.04);
//         }

//         /* Card visuals */
//         .card.pill {
//           border-radius: 14px;
//           overflow: hidden;
//           border: 0;
//         }

//         .final-score-card {
//           border-radius: 14px;
//           padding: 1.25rem;
//           box-shadow: 0 18px 40px rgba(16,24,40,0.06);
//           background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(250,250,255,0.96));
//           border: 1px solid rgba(79,70,229,0.04);
//           height: 100%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .score-big {
//           font-size: 3.2rem;
//           font-weight: 900;
//           color: #4f46e5;
//           display:flex;
//           align-items:baseline;
//           gap: 0.5rem;
//           justify-content:center;
//         }

//         /* Star display */
//         .star-row {
//           display:flex;
//           justify-content:center;
//           gap: 6px;
//           margin: 0.7rem 0 1rem 0;
//           user-select: none;
//         }

//         .star {
//           font-size: 2.1rem;
//           transition: transform 0.22s cubic-bezier(.2,.9,.3,1), filter 0.22s;
//           color: #d1d5db; /* empty */
//           filter: drop-shadow(0 6px 18px rgba(16,24,40,0.04));
//         }

//         .star.filled {
//           background: linear-gradient(90deg, #FFD166 0%, #FFB344 40%, #FF9A2E 100%);
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//           text-shadow: 0 6px 20px rgba(255,160,60,0.18);
//           transform: translateY(-2px) scale(1.02);
//         }

//         .meta-line {
//           text-align:center;
//           color: #6b7280;
//           margin-top: 0.6rem;
//           font-size: 1.05rem;
//         }

//         /* Performance card */
//         .perf-card {
//           border-radius: 14px;
//           padding: 1rem;
//           height: 100%;
//           box-shadow: 0 14px 36px rgba(16,24,40,0.06);
//           border: 1px solid rgba(99,102,241,0.04);
//         }

//         /* Small responsive tweaks */
//         @media (max-width: 992px) {
//           .score-big { font-size: 2.4rem; }
//           .star { font-size: 1.8rem; }
//         }
//       `}</style>

//       <div className="summary-top text-center mb-4">
//         <h1 className="display-5 fw-bold">Interview Summary</h1>
//         <p className="text-muted">{date}</p>
//         <div className="d-flex justify-content-center gap-3 flex-wrap mt-3">
//           <span className="badge badge-custom" style={{ background: '#eef2ff', color: '#3730a3' }}>{role}</span>
//           <span className="badge badge-custom" style={{ background: '#f1f5f9', color: '#475569' }}>{difficulty}</span>
//           <span
//             className="badge badge-custom"
//             style={{
//               background: isCompleted ? '#ecfdf5' : '#fffbeb',
//               color: isCompleted ? '#065f46' : '#92400e'
//             }}
//           >
//             {isCompleted ? 'Completed' : 'Aborted'}
//           </span>
//         </div>
//       </div>

//       <div className="row g-4">
//         {/* Final Score column */}
//         <div className="col-lg-4">
//           <div className="final-score-card">
//             <div style={{ width: '100%' }}>
//               <div style={{ textAlign: 'center' }}>
//                 <h2 style={{ marginBottom: 6 }}>Final Score</h2>

//                 {/* Animated numeric score */}
//                 <ScoreDisplay avgScore={avgScore} />

//                 {/* Stars visual */}
//                 <div className="star-row" role="img" aria-label={`Star rating ${starRating} out of 5`}>
//                   {[...Array(5)].map((_, i) => (
//                     <span
//                       key={i}
//                       className={`star ${i < starRating ? 'filled' : ''}`}
//                       aria-hidden="true"
//                       title={i < starRating ? 'filled star' : 'empty star'}
//                     >
//                       ★
//                     </span>
//                   ))}
//                 </div>

//                 <div className="meta-line">{questionsAnswered} / {totalQuestions} answered</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Performance chart column */}
//         <div className="col-lg-8">
//           <div className="perf-card card">
//             <div className="card-body" style={{ padding: 18 }}>
//               <h3 style={{ marginBottom: 12 }}>Performance</h3>
//               <div style={{ width: '100%', height: 300 }}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={chartData}>
//                     <XAxis dataKey="name" />
//                     <YAxis domain={[0, 10]} />
//                     <Tooltip />
//                     <Bar dataKey="value" fill="#6366f1" radius={[6,6,0,0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="col-12 text-center mt-4">
//           <button className="btn btn-primary btn-lg" onClick={() => navigate('/interview')}>
//             Start New Interview
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* -------------------------
//    Helper: ScoreDisplay
//    Animates numeric score 0 -> avgScore
//    Keep this inside the same file.
//    ------------------------- */
// function ScoreDisplay({ avgScore }) {
//   const [displayScore, setDisplayScore] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     const duration = 700; // ms
//     const fps = 60;
//     const steps = Math.max(1, Math.round((duration / 1000) * fps));
//     const increment = (avgScore - start) / steps;
//     let current = start;
//     let step = 0;

//     const id = setInterval(() => {
//       step++;
//       current += increment;
//       if (step >= steps) {
//         setDisplayScore(Number(avgScore.toFixed(1)));
//         clearInterval(id);
//       } else {
//         setDisplayScore(Number(current.toFixed(1)));
//       }
//     }, Math.round(duration / steps));

//     return () => clearInterval(id);
//   }, [avgScore]);

//   return (
//     <div className="score-big" aria-label={`Score ${avgScore.toFixed(1)}`}>
//       <span>{displayScore.toFixed(1)}</span>
//       <span style={{ fontSize: '0.95rem', color: '#6b7280', fontWeight: 700 }}> / 10</span>
//     </div>
//   );
// }






















// src/pages/SummaryPage.jsx
import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

/**
 * SummaryPage — polished redesign
 * - keeps original logic (session lookup, chart data, routing)
 * - strong visual redesign: hero, glass cards, SVG gradient stars with shine
 * - animated numeric counter
 * - simple confetti canvas when avgScore >= 8
 * - all styles inline (no external CSS)
 */

export default function SummaryPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const history = JSON.parse(localStorage.getItem('history') || '[]');
  const session = history.find(s => String(s.id) === sessionId);

  if (!session) {
    return (
      <div style={styles.pageCenter}>
        <div style={styles.missingCard}>
          <h3 style={{ margin: 0 }}>No session found</h3>
          <button style={styles.primaryBtn} onClick={() => navigate('/interview')}>Start New Interview</button>
        </div>
      </div>
    );
  }

  const { chat, scores, date, role, difficulty, questionsAnswered = scores.length, totalQuestions = 20 } = session;

  const avgScore = scores.length > 0
    ? scores.reduce((sum, s) => {
        const values = Object.values(s);
        return sum + values.reduce((a, b) => a + b) / values.length;
      }, 0) / scores.length
    : 0;

  const starRating = Math.round(avgScore / 2);
  const isCompleted = questionsAnswered === totalQuestions;

  const chartData = [
    { name: 'Correctness', value: Math.round(scores.reduce((a, s) => a + (s.correctness || 0), 0) / scores.length || 0) },
    { name: 'Depth', value: Math.round(scores.reduce((a, s) => a + (s.depth || 0), 0) / scores.length || 0) },
    { name: 'Confidence', value: Math.round(scores.reduce((a, s) => a + (s.confidence || 0), 0) / scores.length || 0) },
    { name: 'Clarity', value: Math.round(scores.reduce((a, s) => a + (s.clarity || 0), 0) / scores.length || 0) },
    { name: 'Technical', value: Math.round(scores.reduce((a, s) => a + (s.technical || 0), 0) / scores.length || 0) },
  ];

  return (
    <div style={styles.page}>
      <style>{cssString}</style>

      {/* Header / hero */}
      <div style={styles.hero}>
        <div style={styles.heroInner}>
          <div>
            <h1 style={styles.heroTitle}>Interview Summary</h1>
            <p style={styles.heroSub}>{date} • <strong>{role}</strong> • {difficulty}</p>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ ...styles.pill, background: isCompleted ? '#ecfdf5' : '#fff7ed', color: isCompleted ? '#065f46' : '#92400e' }}>
              {isCompleted ? 'Completed' : 'Aborted'}
            </span>
            <button style={styles.ghostBtn} onClick={() => navigate('/interview')}>New Interview</button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={styles.container}>
        <div style={styles.leftColumn}>
          <div style={styles.finalCard}>
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ marginBottom: 8 }}>Final Score</h2>

              {/* Animated numeric score */}
              <ScoreCounter avgScore={avgScore} />

              {/* SVG gradient stars */}
              <div style={{ marginTop: 12 }}>
                <StarRow rating={starRating} />
              </div>

              <div style={styles.smallMuted}>{questionsAnswered} / {totalQuestions} answered</div>
            </div>
          </div>
        </div>

        <div style={styles.rightColumn}>
          <div style={styles.perfCard}>
            <h3 style={{ marginBottom: 10 }}>Performance</h3>
            <div style={{ width: '100%', height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#6d28d9" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
            <button style={styles.primaryBtn} onClick={() => navigate('/interview')}>Start New Interview</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Helper components ---------------- */

function ScoreCounter({ avgScore }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 700;
    const frames = Math.round(duration / 16);
    let frame = 0;
    const start = 0;
    const diff = avgScore - start;
    const id = setInterval(() => {
      frame++;
      const progress = Math.min(1, frame / frames);
      const eased = easeOutCubic(progress);
      setDisplay(Number((start + diff * eased).toFixed(1)));
      if (progress === 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [avgScore]);

  return (
    <div style={styles.scoreRow}>
      <div style={styles.scoreBig}>{display.toFixed(1)}</div>
      <div style={styles.scoreSlash}>/</div>
      <div style={styles.scoreSmall}>10</div>
    </div>
  );
}

function StarRow({ rating = 0 }) {
  // confetti: trigger once if rating high (>=4 -> avg >= 8)
  const confettiRef = useRef(null);

  useEffect(() => {
    if (rating >= 4 && confettiRef.current) {
      // play a light confetti burst
      runConfetti(confettiRef.current);
    }
  }, [rating]);

  return (
    <div style={{ position: 'relative' }}>
      <canvas ref={confettiRef} style={styles.confettiCanvas} width={300} height={120} />
      <div style={styles.starRow} aria-hidden>
        {[0,1,2,3,4].map(i => (
          <svg key={i} width="46" height="46" viewBox="0 0 24 24" style={{ transform: `scale(${i < rating ? 1 : 0.96})`, transition: 'transform .28s' }}>
            <defs>
              <linearGradient id={`g-${i}`} x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#FFD166" />
                <stop offset="50%" stopColor="#FFB344" />
                <stop offset="100%" stopColor="#FF9A2E" />
              </linearGradient>
              <linearGradient id={`shine-${i}`} x1="0" x2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" stopOpacity="0.9" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.12)" stopOpacity="0.12" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Filled vs outline:
                - filled: use gradient fill with a small animated gloss overlay
                - empty: light gray stroke */}
            {i < rating ? (
              <>
                <path d={starPath} fill={`url(#g-${i})`} />
                <path d={starPath} fill={`url(#shine-${i})`} style={{ mixBlendMode: 'overlay', opacity: 0.9 }} className="star-shine" />
              </>
            ) : (
              <path d={starPath} fill="none" stroke="#d1d5db" strokeWidth="1.2" />
            )}
          </svg>
        ))}
      </div>
    </div>
  );
}

/* ---------------- tiny utilities ---------------- */

const starPath = "M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.402 8.173L12 18.896l-7.336 3.875 1.402-8.173L.132 9.21l8.2-1.192z";

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/* ---------------- Confetti (lightweight) ---------------- */
function runConfetti(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = canvas.clientWidth || 300;
  const h = canvas.height = 120;
  const pieces = [];
  const colors = ['#FFC857', '#FF6B6B', '#6BCB77', '#4D96FF', '#9D4EDD'];
  for (let i = 0; i < 24; i++) {
    pieces.push({
      x: w/2 + (Math.random() - 0.5) * 200,
      y: Math.random() * 40 + 10,
      vx: (Math.random() - 0.5) * 6,
      vy: Math.random() * -6 - 2,
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      size: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
  let t = 0;
  function frame(){
    t++;
    ctx.clearRect(0,0,w,h);
    pieces.forEach(p => {
      p.vy += 0.25; // gravity
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI/180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
      ctx.restore();
    });
    if (t < 80) requestAnimationFrame(frame);
  }
  frame();
}

/* ---------------- Styles as JS objects ---------------- */

const styles = {
  page: { fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial", padding: 28, background: 'linear-gradient(180deg,#f8fbff,#f6f8fb)', minHeight: '100vh' },
  pageCenter: { minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  missingCard: { padding: 28, borderRadius: 12, background: '#fff', boxShadow: '0 12px 32px rgba(16,24,40,0.06)', textAlign: 'center' },
  container: { display: 'grid', gridTemplateColumns: '360px 1fr', gap: 20, alignItems: 'start' },
  hero: { marginBottom: 18 },
  heroInner: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(90deg, rgba(99,102,241,0.06), rgba(6,182,212,0.02))', padding: 18, borderRadius: 12, boxShadow: '0 10px 30px rgba(16,24,40,0.04)', border: '1px solid rgba(99,102,241,0.05)' },
  heroTitle: { margin: 0, fontSize: 22, fontWeight: 800 },
  heroSub: { margin: 0, color: '#6b7280' },
  pill: { padding: '8px 12px', borderRadius: 999, fontWeight: 700, fontSize: 13 },
  ghostBtn: { padding: '8px 12px', borderRadius: 8, border: '1px solid rgba(16,24,40,0.06)', background: 'transparent', cursor: 'pointer' },
  primaryBtn: { background: '#4f46e5', color: '#fff', padding: '10px 16px', borderRadius: 10, border: 0, cursor: 'pointer', fontWeight: 700 },
  leftColumn: {},
  rightColumn: {},
  finalCard: { borderRadius: 14, padding: 18, background: 'linear-gradient(180deg,#ffffff,#fbfdff)', boxShadow: '0 18px 40px rgba(16,24,40,0.06)', border: '1px solid rgba(79,70,229,0.04)' },
  smallMuted: { marginTop: 12, color: '#6b7280' },
  perfCard: { borderRadius: 14, padding: 16, background: '#fff', boxShadow: '0 14px 36px rgba(16,24,40,0.06)', border: '1px solid rgba(99,102,241,0.04)' },
  scoreRow: { display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8, marginTop: 6 },
  scoreBig: { fontSize: 44, fontWeight: 900, color: '#4f46e5', lineHeight: 1 },
  scoreSlash: { color: '#6b7280', fontWeight: 800 },
  scoreSmall: { color: '#6b7280', fontWeight: 800 },
  starRow: { display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center' },
  confettiCanvas: { position: 'absolute', left: 0, top: -18, pointerEvents: 'none' }
};

/* ---------------- CSS string for small animations (shine) ---------------- */
const cssString = `
  /* Shine animation for star gloss */
  @keyframes shineMove {
    from { transform: translateX(-46px) skewX(-18deg); opacity: 0.9; }
    50% { opacity: 0.6; }
    to { transform: translateX(46px) skewX(-18deg); opacity: 0; }
  }
  svg .star-shine { animation: shineMove 1.2s linear infinite; opacity: 0.6; }
`;

/* ---------------- export ends ---------------- */
