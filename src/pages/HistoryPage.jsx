// import { Link } from 'react-router-dom';
// import { BarChart, Bar, XAxis, YAxis } from 'recharts';

// export default function HistoryPage() {
//   const history = JSON.parse(localStorage.getItem('history')) || [];

//   return (
//     <div>
//       <h2>Past Sessions</h2>
//       {history.map(session => {
//         const avgScore = session.scores.reduce((acc, s) => acc + Object.values(s).reduce((a, b) => a + b, 0) / 5 / session.scores.length, 0);
//         const miniChartData = [{ name: 'Avg', value: avgScore }];
//         return (
//           <div key={session.id} className="card mb-3">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5>{session.date}</h5>
//                 <Link to={`/summary/${session.id}`}>Review</Link>
//               </div>
//               <BarChart width={100} height={50} data={miniChartData}>
//                 <XAxis dataKey="name" hide />
//                 <YAxis hide />
//                 <Bar dataKey="value" fill="#007bff" />
//               </BarChart>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }
















// src/pages/HistoryPage.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

// export default function HistoryPage() {
//   const history = JSON.parse(localStorage.getItem('history')) || [];

//   // visual palette consistent with other pages
//   const vars = {
//     primary: '#4f46e5',
//     muted: '#6b7280',
//     cardBorder: 'rgba(79,70,229,0.05)',
//     glass: 'rgba(255,255,255,0.96)',
//   };

//   return (
//     <div style={page}>
//       <style>{`
//         .history-hero {
//           display:flex;
//           justify-content:space-between;
//           align-items:center;
//           gap:12px;
//           padding:18px;
//           border-radius:12px;
//           background: linear-gradient(90deg, rgba(79,70,229,0.06), rgba(6,182,212,0.02));
//           border: 1px solid ${vars.cardBorder};
//           box-shadow: 0 12px 36px rgba(16,24,40,0.04);
//           margin-bottom:18px;
//         }

//         .history-grid {
//           display:grid;
//           grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
//           gap:16px;
//         }

//         .session-card {
//           background: ${vars.glass};
//           border-radius:12px;
//           padding:14px;
//           display:flex;
//           gap:12px;
//           justify-content:space-between;
//           align-items:center;
//           border:1px solid ${vars.cardBorder};
//           box-shadow: 0 10px 30px rgba(16,24,40,0.04);
//           transition: transform .14s ease, box-shadow .14s ease;
//         }

//         .session-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(16,24,40,0.08); }

//         .session-meta { display:flex; flex-direction:column; gap:6px; min-width:0; }
//         .session-date { font-weight:700; font-size:1rem; color: #111827; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
//         .session-role { font-size:0.88rem; color: ${vars.muted}; display:flex; gap:8px; align-items:center; flex-wrap:wrap; }

//         .badges { display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-top:4px; }
//         .badge { padding:6px 10px; border-radius:999px; font-weight:700; font-size:0.82rem; background:#fff; border:1px solid rgba(14,21,60,0.04); box-shadow: 0 6px 18px rgba(16,24,40,0.03); color: ${vars.primary}; }

//         .chart-wrap { width:120px; height:56px; min-width:120px; }
//         .session-actions { display:flex; gap:8px; align-items:center; }

//         .link-btn {
//           padding:8px 12px;
//           border-radius:10px;
//           background: linear-gradient(180deg, ${vars.primary}, #6b46c1);
//           color:#fff;
//           text-decoration:none;
//           font-weight:700;
//           border:0;
//           box-shadow: 0 8px 24px rgba(79,70,229,0.08);
//         }

//         .ghost-link {
//           padding:8px 10px;
//           border-radius:10px;
//           border:1px solid rgba(14,21,60,0.06);
//           background:transparent;
//           color:#111827;
//           font-weight:700;
//           text-decoration:none;
//         }

//         .empty {
//           text-align:center;
//           color:${vars.muted};
//           padding:28px;
//           border-radius:12px;
//           border:1px dashed rgba(99,102,241,0.06);
//           background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(250,250,255,0.96));
//         }

//         @media (max-width:720px) {
//           .chart-wrap { width:96px; min-width:96px; height:48px; }
//         }
//       `}</style>

//       <div className="history-hero" role="banner" aria-label="Past interview sessions">
//         <div>
//           <h2 style={{ margin: 0, fontSize: 22 }}>Past Sessions</h2>
//           <p style={{ margin: '6px 0 0 0', color: vars.muted }}>Revisit your interview runs, scores and performance charts.</p>
//         </div>

//         <div style={{ display: 'flex', gap: 8 }}>
//           <Link to="/interview" className="link-btn" aria-label="Start new interview">New Interview</Link>
//           <Link to="/summary" className="ghost-link" aria-label="Go to summary">All Summaries</Link>
//         </div>
//       </div>

//       {!history.length ? (
//         <div className="empty">
//           No sessions yet — do an interview and your sessions will appear here.
//         </div>
//       ) : (
//         <div className="history-grid" role="list">
//           {history.slice().reverse().map(session => {
//             // KEEPING your avgScore logic as provided
//             const avgScore = session.scores.reduce((acc, s) => acc + Object.values(s).reduce((a, b) => a + b, 0) / 5 / session.scores.length, 0);
//             const miniChartData = [{ name: 'Avg', value: Math.round((avgScore || 0) * 10) / 10 }];

//             return (
//               <div key={session.id} className="session-card" role="listitem" aria-label={`Session ${session.date}`}>
//                 <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
//                   <div style={{
//                     width:56, height:56, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center',
//                     background: 'linear-gradient(180deg,#fff,#fbfdff)', border: '1px solid rgba(99,102,241,0.04)'
//                   }}>
//                     {/* small avatar/initial */}
//                     <div style={{ width:40, height:40, borderRadius:8, background: vars.primary, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800 }}>
//                       {String(new Date(session.date).getFullYear()).slice(-2)}
//                     </div>
//                   </div>

//                   <div className="session-meta">
//                     <div className="session-date">{session.date}</div>
//                     <div className="session-role">
//                       <div className="badges">
//                         <div className="badge">{session.role}</div>
//                         <div className="badge" style={{ background: '#f1f5f9', color: '#334155' }}>{session.difficulty}</div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
//                   <div className="chart-wrap" aria-hidden>
//                     <ResponsiveContainer width="100%" height="100%">
//                       <BarChart data={miniChartData}>
//                         <XAxis dataKey="name" hide />
//                         <YAxis hide domain={[0, 10]} />
//                         <Bar dataKey="value" fill={vars.primary} radius={[6,6,0,0]} />
//                       </BarChart>
//                     </ResponsiveContainer>
//                   </div>

//                   <div style={{ textAlign: 'right', minWidth: 120 }}>
//                     <div style={{ fontWeight: 800, color: '#111827', fontSize: 16 }}>{(avgScore || 0).toFixed(1)} / 10</div>
//                     <div style={{ color: vars.muted, fontSize: 13, marginTop: 6 }}>
//                       {session.scores.length} answers
//                     </div>
//                   </div>

//                   <div className="session-actions" style={{ marginLeft: 8 }}>
//                     <Link to={`/summary/${session.id}`} className="ghost-link" aria-label={`Review session ${session.date}`}>Review</Link>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// // simple page-level style object used for container
// const page = {
//   padding: 20,
//   fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
//   background: 'linear-gradient(180deg,#f8fbff,#f6f8fb)',
//   minHeight: '100vh'
// };


























// src/pages/HistoryPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

export default function HistoryPage() {
  const history = JSON.parse(localStorage.getItem('history') || '[]');

  return (
    <div className="hp-page">
      <style>{`
        /* Page base */
        .hp-page {
          padding: 22px;
          min-height: 100vh;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
          background: linear-gradient(180deg,#f8fbff,#f6f8fb);
          box-sizing: border-box;
        }

        .hp-hero {
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:12px;
          margin-bottom:18px;
          padding:16px;
          border-radius:12px;
          background: linear-gradient(90deg, rgba(79,70,229,0.06), rgba(6,182,212,0.02));
          border: 1px solid rgba(79,70,229,0.05);
          box-shadow: 0 10px 28px rgba(16,24,40,0.04);
        }

        .hp-hero h2 { margin:0; font-size:20px; font-weight:800; }
        .hp-hero p { margin:0; color:#6b7280; font-size:0.95rem; }

        /* Grid */
        .history-grid {
          display:grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap:14px;
        }

        /* Entire card is a Link so it's fully clickable */
        .session-link {
          display:block;
          text-decoration:none;
          color:inherit;
        }

        .session-card {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:12px;
          padding:14px;
          border-radius:12px;
          background: rgba(255,255,255,0.96);
          border:1px solid rgba(79,70,229,0.04);
          box-shadow: 0 10px 30px rgba(16,24,40,0.04);
          transition: transform .14s ease, box-shadow .14s ease;
        }

        .session-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 48px rgba(16,24,40,0.08);
        }

        .session-left {
          display:flex;
          gap:12px;
          align-items:center;
          min-width:0; /* allow ellipsis */
        }

        .session-avatar {
          width:56px;
          height:56px;
          border-radius:10px;
          display:flex;
          align-items:center;
          justify-content:center;
          background: linear-gradient(180deg,#fff,#fbfdff);
          border:1px solid rgba(99,102,241,0.04);
          flex-shrink:0;
        }

        .session-meta { min-width:0; display:flex; flex-direction:column; gap:6px; }

        .session-date {
          font-weight:700;
          font-size:0.98rem;
          white-space:nowrap;
          overflow:hidden;
          text-overflow:ellipsis;
        }

        .session-badges { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }

        .badge {
          padding:6px 10px;
          border-radius:999px;
          font-weight:700;
          font-size:0.82rem;
          background:#fff;
          border:1px solid rgba(14,21,60,0.04);
          box-shadow: 0 6px 18px rgba(16,24,40,0.03);
          color:#4f46e5;
        }

        .mini-chart {
          width:120px;
          height:56px;
          min-width:120px;
        }

        .session-stats {
          text-align:right;
          min-width:110px;
        }

        .session-score {
          font-weight:800;
          font-size:1rem;
          color:#111827;
        }

        .session-sub {
          color:#6b7280;
          font-size:0.9rem;
          margin-top:6px;
        }

        /* Empty state */
        .empty {
          padding:28px;
          border-radius:12px;
          text-align:center;
          color:#6b7280;
          border:1px dashed rgba(99,102,241,0.06);
          background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(250,250,255,0.96));
        }

        /* Buttons in hero */
        .hero-actions { display:flex; gap:8px; }
        .btn-primary {
          padding:10px 14px;
          border-radius:10px;
          background: linear-gradient(180deg, #4f46e5, #6b46c1);
          color:#fff;
          text-decoration:none;
          font-weight:700;
          border:0;
          box-shadow: 0 10px 28px rgba(79,70,229,0.08);
        }

        .btn-ghost {
          padding:10px 12px;
          border-radius:10px;
          background:transparent;
          border:1px solid rgba(14,21,60,0.06);
          color:#111827;
          font-weight:700;
          text-decoration:none;
        }

        @media (max-width:720px) {
          .mini-chart { min-width:96px; width:96px; height:48px; }
          .session-stats { min-width:80px; text-align:right; }
        }
      `}</style>

      <div className="hp-hero" role="banner">
        <div>
          <h2>Past Sessions</h2>
          <p>Review previous interviews, scores and performance snapshots.</p>
        </div>

        <div className="hero-actions" role="group" aria-label="actions">
          <Link className="btn-primary" to="/interview">New Interview</Link>
          <Link className="btn-ghost" to="/summary">All Summaries</Link>
        </div>
      </div>

      {!history.length ? (
        <div className="empty">No sessions yet — complete an interview and it will appear here.</div>
      ) : (
        <div className="history-grid" role="list">
          {history.slice().reverse().map(session => {
            // keep your avgScore logic (unchanged)
            const avgScore = session.scores.length
              ? session.scores.reduce((acc, s) => acc + Object.values(s).reduce((a, b) => a + b, 0) / 5 / session.scores.length, 0)
              : 0;
            const miniChartData = [{ name: 'Avg', value: Math.round((avgScore || 0) * 10) / 10 }];

            return (
              <Link key={session.id} to={`/summary/${session.id}`} className="session-link" aria-label={`Open session ${session.date}`} role="listitem">
                <div className="session-card" aria-hidden="false">
                  <div className="session-left">
                    <div className="session-avatar" aria-hidden>
                      <div style={{
                        width:40, height:40, borderRadius:8, background:'#4f46e5', color:'#fff',
                        display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:14
                      }}>
                        {String(new Date(session.date).getFullYear()).slice(-2)}
                      </div>
                    </div>

                    <div className="session-meta">
                      <div className="session-date">{session.date}</div>
                      <div className="session-badges">
                        <div className="badge">{session.role}</div>
                        <div className="badge" style={{ background: '#f1f5f9', color: '#334155' }}>{session.difficulty}</div>
                      </div>
                    </div>
                  </div>

                  <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <div className="mini-chart" aria-hidden>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={miniChartData}>
                          <XAxis dataKey="name" hide />
                          <YAxis hide domain={[0,10]} />
                          <Bar dataKey="value" fill="#4f46e5" radius={[6,6,0,0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="session-stats">
                      <div className="session-score">{(avgScore || 0).toFixed(1)} / 10</div>
                      <div className="session-sub">{session.scores.length} answers</div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
