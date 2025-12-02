// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { questions } from '../data/questions';
// import { evaluateAnswer } from '../utils/evaluateAnswer';

// export default function InterviewPage() {
//   const settings = JSON.parse(localStorage.getItem('settings')) || { role: 'SDE', difficulty: 'Medium' };
//   const [chat, setChat] = useState([]);
//   const [answer, setAnswer] = useState('');
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [scores, setScores] = useState([]);
//   const [progress, setProgress] = useState(0);

//   const navigate = useNavigate();
//   const questionList = questions[settings.role]?.[settings.difficulty] || [];
//   const currentQuestion = questionList[currentQuestionIndex];

//   useEffect(() => {
//     if (currentQuestion && chat.length === 0) {
//       setTimeout(() => setChat([{ type: 'question', text: currentQuestion }]), 600);
//     }
//   }, [currentQuestion]);

//   const nextQuestion = () => {
//     const nextIndex = currentQuestionIndex + 1;
//     if (nextIndex < questionList.length) {
//       setCurrentQuestionIndex(nextIndex);
//       setProgress((nextIndex / questionList.length) * 100);
//       setTimeout(() => {
//         setChat(prev => [...prev, { type: 'question', text: questionList[nextIndex] }]);
//       }, 700);
//     } else {
//       endInterview();
//     }
//   };

//   const handleSubmit = async () => {
//     if (!answer.trim()) return;

//     // 1. Show your answer ONCE
//     setChat(prev => [...prev, { type: 'answer', text: answer }]);

//     // 2. Get AI judgment
//     const result = await evaluateAnswer(answer, currentQuestion, settings.apiKey || '');

//     // 3. Save score
//     setScores(prev => [...prev, result.scores]);

//     // 4. Show AI feedback BEFORE next question
//     setTimeout(() => {
//       setChat(prev => [...prev, { type: 'feedback', text: result.feedback }]);
//     }, 800);

//     // 5. Clear and go to next question
//     setAnswer('');
//     setTimeout(nextQuestion, 2000); // Wait 2 seconds so user sees feedback
//   };

//   const endInterview = () => {
//     const session = {
//       id: Date.now(),
//       chat,
//       scores,
//       date: new Date().toLocaleString(),
//       role: settings.role,
//       difficulty: settings.difficulty,
//       questionsAnswered: scores.length,
//       totalQuestions: questionList.length,
//     };
//     const history = JSON.parse(localStorage.getItem('history') || '[]');
//     localStorage.setItem('history', JSON.stringify([...history, session]));
//     navigate(`/summary/${session.id}`);
//   };

//   // REAL AVERAGE SCORE
//   const avgScore = scores.length > 0
//     ? scores.reduce((sum, s) => sum + Object.values(s).reduce((a, b) => a + b, 0) / 5, 0) / scores.length
//     : 0;

//   const filledStars = Math.round(avgScore / 2);

//   return (
//     <div className="container py-4">
//       <div className="row g-4">
//         {/* Chat */}
//         <div className="col-lg-8">
//           <div className="card shadow-sm h-100">
//             <div className="card-body d-flex flex-column">
//               <div className="d-flex align-items-center mb-4">
//                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Interviewer" className="rounded-circle me-3" width="60" height="60" />
//                 <div>
//                   <h5 className="mb-0">Alex Chen</h5>
//                   <small className="text-muted">Senior {settings.role} Engineer</small>
//                 </div>
//               </div>

//               <div className="flex-grow-1 overflow-auto mb-4" style={{ maxHeight: '520px' }}>
//                 {chat.map((msg, i) => (
//                   <div key={i} className={`d-flex mb-4 ${msg.type === 'answer' ? 'justify-content-end' : 'justify-content-start'}`}>
//                     <div
//                       className={`p-3 rounded-3 shadow-sm ${
//                         msg.type === 'answer' ? 'bg-primary text-white' :
//                         msg.type === 'feedback' ? 'bg-success text-white' :
//                         'bg-light border'
//                       }`}
//                       style={{ maxWidth: '80%', borderRadius: '18px' }}
//                     >
//                       {msg.type === 'question' && <><strong>Q:</strong> {msg.text}</>}
//                  {msg.type === 'answer' && <><strong>You:</strong> {msg.text}</>}
//                    {msg.type === 'feedback' && <><strong>AI:</strong> {msg.text}</>}
                    
                    
                    
                    
//                     </div>




//                   </div>
//                 ))}
//               </div>

//               <div className="border-top pt-3">
//                 <textarea
//                   className="form-control mb-3"
//                   rows="3"
//                   value={answer}
//                   onChange={e => setAnswer(e.target.value)}
//                   placeholder="Type your answer here..."
//                   style={{ resize: 'none' }}
//                 />
//                 <div className="d-flex gap-2">
//                   <button className="btn btn-primary" onClick={handleSubmit} disabled={!answer.trim()}>Submit</button>
//                   <button className="btn btn-outline-info" onClick={() => setChat(prev => [...prev, { type: 'question', text: currentQuestion }])}>
//                     Repeat
//                   </button>
//                   <button className="btn btn-outline-warning" onClick={() => { setAnswer(''); nextQuestion(); }}>Skip</button>
//                   <button className="btn btn-danger" onClick={endInterview}>End Interview</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Sidebar */}
//         <div className="col-lg-4">
//           <div className="card shadow-sm text-center mb-3">
//             <div className="card-body">
//               <h5>Progress</h5>
//               <div style={{
//                 width: 100, height: 100, borderRadius: '50%',
//                 background: `conic-gradient(#4f46e5 ${progress}%, #e0e7ff 0)`,
//                 margin: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 fontSize: '1.5rem', fontWeight: 'bold', color: '#4f46e5'
//               }}>
//                 {Math.round(progress)}%
//               </div>
//             </div>
//           </div>
 
// <div className="card shadow text-center">
//   <div className="card-body">
//     <h5>Current Score</h5>
//     <div className="display-1 mb-3">
//       <span className="text-warning">
//         {"★".repeat(filledStars)}
//       </span>
//       <span className="text-secondary">
//         {"☆".repeat(5 - filledStars)}
//       </span>
//     </div>
//     <p className="fs-2 mb-0 text-primary fw-bold">{avgScore.toFixed(1)} / 10.0</p>
//   </div>
// </div>






//         </div>
//       </div>
//     </div>
//   );
// }













// // InterviewPage.jsx
// import React, { useEffect, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { questions } from '../data/questions';
// import { evaluateAnswer } from '../utils/evaluateAnswer';

// export default function InterviewPage() {
//   const settings = JSON.parse(localStorage.getItem('settings')) || { role: 'SDE', difficulty: 'Medium' };
//   const [chat, setChat] = useState([]);
//   const [answer, setAnswer] = useState('');
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [scores, setScores] = useState([]);
//   const [progress, setProgress] = useState(0);
//   const [loadingFeedback, setLoadingFeedback] = useState(false);

//   const navigate = useNavigate();
//   const questionList = questions[settings.role]?.[settings.difficulty] || [];
//   const currentQuestion = questionList[currentQuestionIndex];
//   const chatRef = useRef(null);
//   const avatarRef = useRef(null);

//   // Use a ref for unique message IDs (no state mutation)
//   const idRef = useRef(1);

//   // auto-scroll chat
//   useEffect(() => {
//     if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight + 100;
//   }, [chat]);

//   // initial question: show first question once
//   useEffect(() => {
//     if (currentQuestion && chat.length === 0) {
//       const t = setTimeout(() => {
//         const id = idRef.current++;
//         setChat([{ id, type: 'question', text: currentQuestion }]);
//         // progress remains 0 for the first question
//       }, 600);
//       return () => clearTimeout(t);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [currentQuestion]);

//   // small avatar glow when loading
//   useEffect(() => {
//     if (!avatarRef.current) return;
//     if (loadingFeedback) {
//       avatarRef.current.classList.add('avatar--active');
//     } else {
//       avatarRef.current.classList.remove('avatar--active');
//     }
//   }, [loadingFeedback]);

//   const nextQuestion = () => {
//     const nextIndex = currentQuestionIndex + 1;
//     if (nextIndex < questionList.length) {
//       setCurrentQuestionIndex(nextIndex);
//       setProgress(((nextIndex) / questionList.length) * 100);
//       setTimeout(() => {
//         const id = idRef.current++;
//         setChat(prev => [...prev, { id, type: 'question', text: questionList[nextIndex] }]);
//       }, 700);
//     } else {
//       endInterview();
//     }
//   };

//   const handleSubmit = async () => {
//     if (!answer.trim()) return;

//     // 1) show answer
//     const myId = idRef.current++;
//     setChat(prev => [...prev, { id: myId, type: 'answer', text: answer }]);

//     // 2) evaluate
//     setLoadingFeedback(true);
//     try {
//       const result = await evaluateAnswer(answer, currentQuestion, settings.apiKey || '');

//       // 3) save score
//       setScores(prev => [...prev, result.scores]);

//       // 4) show feedback
//       setTimeout(() => {
//         const fbId = idRef.current++;
//         setChat(prev => [...prev, { id: fbId, type: 'feedback', text: result.feedback }]);
//         setLoadingFeedback(false);
//       }, 700);

//       // 5) clear and next
//       setAnswer('');
//       setTimeout(nextQuestion, 2000);
//     } catch (err) {
//       setLoadingFeedback(false);
//       const errId = idRef.current++;
//       setChat(prev => [...prev, { id: errId, type: 'feedback', text: 'Error evaluating answer. Please try again.' }]);
//     }
//   };

//   const endInterview = () => {
//     const session = {
//       id: Date.now(),
//       chat,
//       scores,
//       date: new Date().toLocaleString(),
//       role: settings.role,
//       difficulty: settings.difficulty,
//       questionsAnswered: scores.length,
//       totalQuestions: questionList.length,
//     };
//     const history = JSON.parse(localStorage.getItem('history') || '[]');
//     localStorage.setItem('history', JSON.stringify([...history, session]));
//     navigate(`/summary/${session.id}`);
//   };

//   // average score calculation (keeps your original logic)
//   const avgScore = scores.length > 0
//     ? scores.reduce((sum, s) => sum + Object.values(s).reduce((a, b) => a + b, 0) / 5, 0) / scores.length
//     : 0;
//   const filledStars = Math.round(avgScore / 2);

//   // injected CSS (so you don't need a separate file)
//   const styles = `
//   :root{
//     --bg:#f6f8fb;
//     --card:#ffffff;
//     --muted:#6b7280;
//     --primary:#4f46e5;
//     --accent:#06b6d4;
//     --glass: rgba(255,255,255,0.6);
//     --glass-2: rgba(255,255,255,0.85);
//   }
//   /* page background */
//   .interview-container{
//     min-height:100vh;
//     background:
//       radial-gradient(800px 400px at 10% 10%, rgba(79,70,229,0.06), transparent 8%),
//       radial-gradient(700px 350px at 95% 90%, rgba(6,182,212,0.04), transparent 8%),
//       linear-gradient(180deg, #f8fbff 0%, #f6f8fb 60%);
//     padding:32px;
//     box-sizing:border-box;
//     font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
//     -webkit-font-smoothing:antialiased;
//     -moz-osx-font-smoothing:grayscale;
//   }
//   .layout{
//     display:grid;
//     grid-template-columns: 1fr 360px;
//     gap:26px;
//     max-width:1200px;
//     margin:0 auto;
//   }
//   /* glass card */
//   .card-soft{
//     background: linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.95));
//     border-radius:16px;
//     box-shadow: 0 10px 30px rgba(21,24,40,0.08);
//     padding:18px;
//     border: 1px solid rgba(99,102,241,0.06);
//     backdrop-filter: blur(6px);
//   }

//   .chat-panel{
//     display:flex;
//     flex-direction:column;
//     height:82vh;
//     overflow:hidden;
//     position:relative;
//   }

//   .interviewer{
//     display:flex;
//     gap:14px;
//     align-items:center;
//     padding-bottom:10px;
//     border-bottom:1px solid rgba(14,21,60,0.04);
//     margin-bottom:14px;
//   }
//   .avatar{
//     width:62px;
//     height:62px;
//     border-radius:50%;
//     box-shadow:0 8px 20px rgba(79,70,229,0.12);
//     transition: transform .18s ease, box-shadow .25s ease, filter .25s ease;
//     border: 2px solid rgba(79,70,229,0.06);
//   }
//   .avatar--active{
//     transform: scale(1.03);
//     box-shadow: 0 14px 38px rgba(79,70,229,0.18);
//     filter: drop-shadow(0 8px 30px rgba(79,70,229,0.08));
//   }
//   .name{margin:0;font-size:1.05rem}
//   .meta{color:var(--muted);font-size:0.85rem}

//   .chat-window{
//     flex:1 1 auto;
//     overflow:auto;
//     padding:16px 10px;
//     display:flex;
//     flex-direction:column;
//     gap:12px;
//   }

//   .message-row{display:flex}
//   .align-end{justify-content:flex-end}
//   .align-start{justify-content:flex-start}

//   /* bubble base */
//   .bubble{
//     max-width:78%;
//     padding:12px 14px;
//     border-radius:14px;
//     line-height:1.35;
//     box-shadow: 0 8px 26px rgba(16,24,40,0.05);
//     transform-origin: left top;
//     transition: transform .18s cubic-bezier(.2,.9,.3,1), box-shadow .18s ease;
//     opacity:0;
//     transform: translateY(8px) scale(.995);
//     animation: msgIn .36s forwards;
//   }

//   @keyframes msgIn {
//     to { opacity:1; transform: translateY(0) scale(1); }
//   }

//   .bubble:hover{ transform: translateY(-4px) scale(1.01); box-shadow: 0 12px 34px rgba(16,24,40,0.07) }

//   .bubble--q{
//     background: linear-gradient(180deg,#fbfdff,#ffffff);
//     border:1px solid rgba(14,21,60,0.03);
//     color:#0f172a;
//   }

//   .bubble--you{
//     background: linear-gradient(180deg,#4f46e5,#6b5df2);
//     color:white;
//     border:1px solid rgba(96,78,255,0.12);
//     border-top-right-radius:6px;
//     box-shadow: 0 10px 30px rgba(79,70,229,0.12);
//   }

//   .bubble--feedback{
//     background: linear-gradient(180deg,#10b981,#059669);
//     color:white;
//     border:1px solid rgba(16,185,129,0.12);
//     box-shadow: 0 10px 28px rgba(6,95,70,0.08);
//   }

//   .bubble--loading{
//     background: linear-gradient(180deg,#fff7ed,#fff6ea);
//     border:1px solid #fde3bf;
//     color:#92400e;
//     display:flex;
//     align-items:center;
//     gap:8px;
//   }

//   .msg-text{display:inline-block;margin-left:8px;white-space:pre-wrap}

//   /* little typing dots */
//   .dots{display:inline-block;height:14px;line-height:14px}
//   .dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#cbd5e1;margin:0 3px;opacity:.6;transform: translateY(0);animation: dots 1s infinite;}
//   .dot:nth-child(2){animation-delay:.12s}
//   .dot:nth-child(3){animation-delay:.24s}
//   @keyframes dots {
//     0%{transform:translateY(0);opacity:.5}
//     50%{transform:translateY(-6px);opacity:1}
//     100%{transform:translateY(0);opacity:.5}
//   }

//   /* input area */
//   .input-area{border-top:1px solid rgba(14,21,60,0.04);padding-top:12px;display:flex;flex-direction:column;gap:10px}
//   .answer-input{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(14,21,60,0.04);resize:none;outline:none;background:var(--glass-2);box-shadow: inset 0 1px 0 rgba(16,24,40,0.02);font-size:0.95rem;transition: box-shadow .12s ease, transform .08s ease}
//   .answer-input:focus{box-shadow: 0 8px 20px rgba(79,70,229,0.08);transform: translateY(-2px)}

//   .controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
//   .btn{padding:10px 14px;border-radius:12px;border:none;cursor:pointer;font-weight:700;transition: transform .12s ease, box-shadow .12s ease;box-shadow: 0 6px 18px rgba(16,24,40,0.06)}
//   .btn:active{transform: translateY(1px) scale(.997)}
//   .btn-primary{background:linear-gradient(180deg,var(--primary), #6b5df2);color:white}
//   .btn-outline{background:transparent;border:1px solid rgba(14,21,60,0.06);color:#0f172a}
//   .btn-warning{background:#ffedd5;color:#92400e}
//   .btn-danger{background:#fee2e2;color:#991b1b}
//   .btn:disabled{opacity:.55;cursor:not-allowed;transform:none}

//   /* sidebar */
//   .sidebar{display:flex;flex-direction:column;gap:16px;height:82vh}
//   .progress-card{display:flex;flex-direction:column;align-items:center;padding:12px}
//   .progress-ring{position:relative;width:140px;height:140px}
//   .progress-svg{width:140px;height:140px;transform:rotate(-90deg)}
//   .progress-bg{fill:none;stroke:#eef2ff;stroke-width:3.8}
//   .progress-bar{fill:none;stroke:var(--primary);stroke-width:3.8;stroke-linecap:round;transition:stroke-dasharray .8s cubic-bezier(.2,.9,.3,1)}
//   .progress-center{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--primary);font-size:1.1rem}

//   .score-card{padding:14px;text-align:center}
//   .stars{font-size:1.4rem;margin-bottom:6px;filter: drop-shadow(0 8px 20px rgba(79,70,229,0.06))}
//   .score-number{font-weight:800;font-size:1.05rem;color:var(--primary)}
//   .info-card{padding:12px;border-radius:12px;background:linear-gradient(180deg,rgba(79,70,229,0.04),rgba(6,182,212,0.02));color:#374151}
//   .muted{color:var(--muted);margin:6px 0}

//   /* subtle responsive */
//   @media (max-width:980px){
//     .layout{grid-template-columns:1fr}
//     .sidebar{height:auto}
//     .chat-panel{height:72vh}
//   }
//   `;

//   // progress stroke value (circumference represented)
//   const dash = `${Math.round(progress)}, 100`;

//   // keyboard: Enter to submit, Shift+Enter for newline
//   const onKeyDown = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       if (answer.trim()) handleSubmit();
//     }
//   };

//   return (
//     <div className="interview-container">
//       <style>{styles}</style>

//       <div className="layout">
//         <main className="chat-panel card-soft">
//           <header className="interviewer">
//             <img
//               ref={avatarRef}
//               src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
//               alt="Interviewer"
//               className="avatar"
//             />
//             <div>
//               <h4 className="name">Alex Chen</h4>
//               <div className="meta">Senior {settings.role} Engineer</div>
//             </div>
//           </header>

//           <section className="chat-window" ref={chatRef} aria-live="polite">
//             {chat.map((msg, i) => (
//               <div
//                 key={msg.id ?? i}
//                 className={`message-row ${msg.type === 'answer' ? 'align-end' : 'align-start'}`}
//                 style={{ animationDelay: `${i * 45}ms` }} // stagger
//               >
//                 <div
//                   className={`bubble ${msg.type === 'answer' ? 'bubble--you' : msg.type === 'feedback' ? 'bubble--feedback' : 'bubble--q'}`}
//                   style={{ animationDelay: `${i * 45}ms` }}
//                 >
//                   {msg.type === 'question' && <><strong>Q:</strong> <span className="msg-text">{msg.text}</span></>}
//                   {msg.type === 'answer' && <><strong>You:</strong> <span className="msg-text">{msg.text}</span></>}
//                   {msg.type === 'feedback' && <><strong>AI:</strong> <span className="msg-text">{msg.text}</span></>}
//                 </div>
//               </div>
//             ))}

//             {loadingFeedback && (
//               <div className="message-row align-start">
//                 <div className="bubble bubble--loading">
//                   <div className="dots" aria-hidden>
//                     <span className="dot" />
//                     <span className="dot" />
//                     <span className="dot" />
//                   </div>
//                   <span className="msg-text">AI is reviewing your answer</span>
//                 </div>
//               </div>
//             )}
//           </section>

//           <footer className="input-area">
//             <textarea
//               className="answer-input"
//               rows={3}
//               value={answer}
//               onChange={e => setAnswer(e.target.value)}
//               placeholder="Type your answer here... (Enter to submit, Shift+Enter for newline)"
//               onKeyDown={onKeyDown}
//             />

//             <div className="controls">
//               <button className="btn btn-primary" onClick={handleSubmit} disabled={!answer.trim()}>Submit</button>
//               <button className="btn btn-outline" onClick={() => {
//                 const id = idRef.current++;
//                 setChat(prev => [...prev, { id, type: 'question', text: currentQuestion }]);
//               }}>Repeat</button>
//               <button className="btn btn-warning" onClick={() => { setAnswer(''); nextQuestion(); }}>Skip</button>
//               <button className="btn btn-danger" onClick={endInterview}>End Interview</button>
//             </div>
//           </footer>
//         </main>

//         <aside className="sidebar card-soft" aria-hidden={false}>
//           <div className="progress-card">
//             <h5 style={{marginBottom:12}}>Progress</h5>
//             <div className="progress-ring" aria-hidden>
//               <svg viewBox="0 0 36 36" className="progress-svg" role="img" aria-label={`Progress ${Math.round(progress)} percent`}>
//                 <path className="progress-bg" d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831A15.9155 15.9155 0 1 1 18 2.0845" />
//                 <path className="progress-bar" strokeDasharray={dash} d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831A15.9155 15.9155 0 1 1 18 2.0845" />
//               </svg>
//               <div className="progress-center">{Math.round(progress)}%</div>
//             </div>
//           </div>

//           <div className="score-card">
//             <h5 style={{marginBottom:10}}>Current Score</h5>
//             <div className="stars" aria-hidden>
//               <span className="filled">{"★".repeat(filledStars)}</span>
//               <span className="empty">{"☆".repeat(5 - filledStars)}</span>
//             </div>
//             <div className="score-number">{avgScore.toFixed(1)} / 10</div>
//           </div>

//           <div className="info-card">
//             <p className="muted">Role: <strong>{settings.role}</strong></p>
//             <p className="muted">Difficulty: <strong>{settings.difficulty}</strong></p>
//             <p className="muted">Answered: <strong>{scores.length}/{questionList.length}</strong></p>
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// }



















// import React, { useEffect, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { questions } from '../data/questions';
// import { evaluateAnswer } from '../utils/evaluateAnswer';

// export default function InterviewPage() {
//   const settings = JSON.parse(localStorage.getItem('settings')) || { role: 'SDE', difficulty: 'Medium' };
//   const [chat, setChat] = useState([]);
//   const [answer, setAnswer] = useState('');
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [scores, setScores] = useState([]);
//   const [progress, setProgress] = useState(0);
//   const [loadingFeedback, setLoadingFeedback] = useState(false);

//   const navigate = useNavigate();
//   const questionList = questions[settings.role]?.[settings.difficulty] || [];
//   const currentQuestion = questionList[currentQuestionIndex];
//   const chatRef = useRef(null);
//   const avatarRef = useRef(null);

//   // Use a ref for unique message IDs (no state mutation)
//   const idRef = useRef(1);

//   // keep progress synced to currentQuestionIndex
//   useEffect(() => {
//     const pct = questionList.length ? Math.round((currentQuestionIndex / questionList.length) * 100) : 0;
//     setProgress(pct);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [currentQuestionIndex]);

//   // auto-scroll chat (smooth)
//   useEffect(() => {
//     if (chatRef.current) {
//       chatRef.current.scrollTo({ top: chatRef.current.scrollHeight + 200, behavior: 'smooth' });
//     }
//   }, [chat]);

//   // initial question: show first question once
//   useEffect(() => {
//     if (currentQuestion && chat.length === 0) {
//       const t = setTimeout(() => {
//         const id = idRef.current++;
//         setChat([{ id, type: 'question', text: currentQuestion }]);
//       }, 480);
//       return () => clearTimeout(t);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [currentQuestion]);

//   // subtle avatar glow when loading
//   useEffect(() => {
//     if (!avatarRef.current) return;
//     if (loadingFeedback) {
//       avatarRef.current.classList.add('avatar--active');
//     } else {
//       avatarRef.current.classList.remove('avatar--active');
//     }
//   }, [loadingFeedback]);

//   const nextQuestion = () => {
//     const nextIndex = currentQuestionIndex + 1;
//     if (nextIndex < questionList.length) {
//       setCurrentQuestionIndex(nextIndex);
//       setTimeout(() => {
//         const id = idRef.current++;
//         setChat(prev => [...prev, { id, type: 'question', text: questionList[nextIndex] }]);
//       }, 540);
//     } else {
//       endInterview();
//     }
//   };

//   const handleSubmit = async () => {
//     if (!answer.trim()) return;

//     // 1) show answer
//     const myId = idRef.current++;
//     setChat(prev => [...prev, { id: myId, type: 'answer', text: answer }] );

//     // 2) evaluate
//     setLoadingFeedback(true);
//     try {
//       const result = await evaluateAnswer(answer, currentQuestion, settings.apiKey || '');

//       // 3) save score
//       setScores(prev => [...prev, result.scores]);

//       // 4) show feedback
//       setTimeout(() => {
//         const fbId = idRef.current++;
//         setChat(prev => [...prev, { id: fbId, type: 'feedback', text: result.feedback }]);
//         setLoadingFeedback(false);
//       }, 640);

//       // 5) clear and next
//       setAnswer('');
//       setTimeout(nextQuestion, 1400);
//     } catch (err) {
//       setLoadingFeedback(false);
//       const errId = idRef.current++;
//       setChat(prev => [...prev, { id: errId, type: 'feedback', text: 'Error evaluating answer. Please try again.' }]);
//     }
//   };

//   const endInterview = () => {
//     const session = {
//       id: Date.now(),
//       chat,
//       scores,
//       date: new Date().toLocaleString(),
//       role: settings.role,
//       difficulty: settings.difficulty,
//       questionsAnswered: scores.length,
//       totalQuestions: questionList.length,
//     };
//     const history = JSON.parse(localStorage.getItem('history') || '[]');
//     localStorage.setItem('history', JSON.stringify([...history, session]));
//     navigate(`/summary/${session.id}`);
//   };

//   // average score calculation
//   const avgScore = scores.length > 0
//     ? scores.reduce((sum, s) => sum + Object.values(s).reduce((a, b) => a + b, 0) / 5, 0) / scores.length
//     : 0;
//   const filledStars = Math.round(avgScore / 2);

//   // polish: SVG progress ring math
//   const R = 15.9155; // matches viewBox math
//   const circumference = Math.round(2 * Math.PI * R * 100) / 100; // small rounding
//   const offset = Math.round(circumference - (progress / 100) * circumference * 100) / 100;

//   // injected CSS (all in-file, no tailwind)
//   const styles = `
//   :root{
//     --bg-1: #eef2ff;
//     --bg-2: #f0f9ff;
//     --card: rgba(255,255,255,0.9);
//     --muted:#6b7280;
//     --primary:#5b21b6;
//     --accent:#06b6d4;
//     --glass: rgba(255,255,255,0.65);
//     --glass-2: rgba(255,255,255,0.95);
//     --glass-border: rgba(91,33,182,0.06);
//   }

//   /* body frame */
//   .interview-container{
//     min-height:100vh;
//     background: radial-gradient(600px 300px at 10% 10%, rgba(91,33,182,0.06), transparent 10%),
//                 radial-gradient(500px 260px at 95% 90%, rgba(6,182,212,0.04), transparent 8%),
//                 linear-gradient(180deg, var(--bg-1) 0%, var(--bg-2) 60%);
//     padding:36px;
//     box-sizing:border-box;
//     font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
//     -webkit-font-smoothing:antialiased;
//     -moz-osx-font-smoothing:grayscale;
//     display:flex;align-items:center;justify-content:center;
//   }

//   .layout{
//     display:grid;
//     grid-template-columns: 1fr 380px;
//     gap:28px;
//     max-width:1200px;
//     width:100%;
//   }

//   /* floating glass panel */
//   .card-soft{
//     background: linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.95));
//     border-radius:16px;
//     box-shadow: 0 12px 40px rgba(16,24,40,0.08);
//     padding:18px;
//     border: 1px solid var(--glass-border);
//     backdrop-filter: blur(8px) saturate(110%);
//   }

//   .chat-panel{
//     display:flex;flex-direction:column;height:82vh;overflow:hidden;position:relative;
//     border-radius:16px;
//   }

//   /* header */
//   .interviewer{
//     display:flex;gap:14px;align-items:center;padding-bottom:12px;border-bottom:1px solid rgba(14,21,60,0.04);margin-bottom:14px;
//   }

//   .avatar{
//     width:68px;height:68px;border-radius:50%;box-shadow:0 12px 34px rgba(91,33,182,0.12);transition: transform .18s ease, box-shadow .25s ease, filter .25s ease;border:2px solid rgba(91,33,182,0.06);overflow:hidden;background:linear-gradient(45deg,#f8fbff,#eef2ff);
//   }
//   .avatar img{width:100%;height:100%;display:block}
//   .avatar--active{transform: scale(1.04);box-shadow: 0 20px 50px rgba(91,33,182,0.16);filter: drop-shadow(0 12px 40px rgba(91,33,182,0.06));}

//   .name{margin:0;font-size:1.05rem}
//   .meta{color:var(--muted);font-size:0.88rem}

//   /* chat window */
//   .chat-window{flex:1 1 auto;overflow:auto;padding:18px 12px;display:flex;flex-direction:column;gap:12px}

//   .message-row{display:flex}
//   .align-end{justify-content:flex-end}
//   .align-start{justify-content:flex-start}

//   .bubble{max-width:78%;padding:12px 16px;border-radius:14px;line-height:1.45;box-shadow: 0 10px 30px rgba(16,24,40,0.05);transform-origin: left top;transition: transform .18s cubic-bezier(.2,.9,.3,1), box-shadow .18s ease, opacity .18s;opacity:0;transform: translateY(8px) scale(.995);animation: msgIn .36s forwards}
//   @keyframes msgIn { to { opacity:1; transform: translateY(0) scale(1); } }
//   .bubble:hover{ transform: translateY(-3px) scale(1.01); box-shadow: 0 14px 36px rgba(16,24,40,0.08) }

//   .bubble--q{ background: linear-gradient(180deg,#fff,#fbfdff); border:1px solid rgba(14,21,60,0.04); color:#0f172a; border-top-left-radius:6px }
//   .bubble--you{ background: linear-gradient(180deg,#6b46c1,#5b21b6); color: white; border:1px solid rgba(96,78,255,0.12); border-top-right-radius:6px }
//   .bubble--feedback{ background: linear-gradient(180deg,#059669,#10b981); color:white; border:1px solid rgba(16,185,129,0.12) }
//   .bubble--loading{ background: linear-gradient(180deg,#fff7ed,#fff6ea); border:1px solid #fde3bf; color:#92400e; display:flex;align-items:center;gap:10px }

//   .msg-text{display:inline-block;margin-left:8px;white-space:pre-wrap}

//   /* typing dots */
//   .dots{display:inline-block;height:14px;line-height:14px}
//   .dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#cbd5e1;margin:0 3px;opacity:.6;transform: translateY(0);animation: dots 1s infinite}
//   .dot:nth-child(2){animation-delay:.12s}
//   .dot:nth-child(3){animation-delay:.24s}
//   @keyframes dots { 0%{transform:translateY(0);opacity:.5} 50%{transform:translateY(-6px);opacity:1} 100%{transform:translateY(0);opacity:.5} }

//   /* input area */
//   .input-area{border-top:1px solid rgba(14,21,60,0.04);padding-top:12px;display:flex;flex-direction:column;gap:12px}
//   .answer-input{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(14,21,60,0.05);resize:none;outline:none;background:var(--glass-2);box-shadow: inset 0 1px 0 rgba(16,24,40,0.02);font-size:0.95rem;transition: box-shadow .12s ease, transform .08s ease}
//   .answer-input:focus{box-shadow: 0 14px 40px rgba(91,33,182,0.08);transform: translateY(-2px)}

//   .controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
//   .btn{padding:10px 14px;border-radius:12px;border:none;cursor:pointer;font-weight:700;transition: transform .12s ease, box-shadow .12s ease;box-shadow: 0 8px 24px rgba(16,24,40,0.06)}
//   .btn:active{transform: translateY(1px) scale(.997)}
//   .btn-primary{background:linear-gradient(180deg,var(--primary), #6b46c1);color:white}
//   .btn-outline{background:transparent;border:1px solid rgba(14,21,60,0.06);color:#0f172a}
//   .btn-warning{background:#ffedd5;color:#92400e}
//   .btn-danger{background:#fee2e2;color:#991b1b}
//   .btn:disabled{opacity:.55;cursor:not-allowed;transform:none}

//   /* sidebar */
//   .sidebar{display:flex;flex-direction:column;gap:18px;height:82vh}
//   .progress-card{display:flex;flex-direction:column;align-items:center;padding:14px}
//   .progress-ring{position:relative;width:150px;height:150px}
//   .progress-svg{width:150px;height:150px;transform:rotate(-90deg)}
//   .progress-bg{fill:none;stroke:#eef2ff;stroke-width:3.8}
//   .progress-bar{fill:none;stroke:var(--primary);stroke-width:3.8;stroke-linecap:round;transition:stroke-dashoffset .9s cubic-bezier(.2,.9,.3,1)}
//   .progress-center{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--primary);font-size:1.1rem}

//   .score-card{padding:14px;text-align:center}
//   .stars{font-size:1.4rem;margin-bottom:6px;filter: drop-shadow(0 12px 34px rgba(91,33,182,0.06))}
//   .score-number{font-weight:800;font-size:1.05rem;color:var(--primary)}
//   .info-card{padding:12px;border-radius:12px;background:linear-gradient(180deg,rgba(91,33,182,0.04),rgba(6,182,212,0.02));color:#374151}
//   .muted{color:var(--muted);margin:6px 0}

//   /* responsive */
//   @media (max-width:980px){ .layout{grid-template-columns:1fr} .sidebar{height:auto} .chat-panel{height:72vh} }

//   `;

//   // keyboard: Enter to submit, Shift+Enter for newline
//   const onKeyDown = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       if (answer.trim()) handleSubmit();
//     }
//   };

//   return (
//     <div className="interview-container">
//       <style>{styles}</style>

//       <div className="layout">
//         <main className="chat-panel card-soft" aria-label="Interview chat panel">
//           <header className="interviewer">
//             <div ref={avatarRef} className="avatar" aria-hidden>
//               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Interview-${settings.role}-${settings.difficulty}`} alt="Interviewer avatar" />
//             </div>
//             <div>
//               <h4 className="name">Alex Chen</h4>
//               <div className="meta">Senior {settings.role} Engineer</div>
//             </div>
//           </header>

//           <section className="chat-window" ref={chatRef} aria-live="polite">
//             {chat.map((msg, i) => (
//               <div
//                 key={msg.id ?? i}
//                 className={`message-row ${msg.type === 'answer' ? 'align-end' : 'align-start'}`}
//                 style={{ animationDelay: `${i * 40}ms` }}
//               >
//                 <div
//                   className={`bubble ${msg.type === 'answer' ? 'bubble--you' : msg.type === 'feedback' ? 'bubble--feedback' : 'bubble--q'}`}
//                   style={{ animationDelay: `${i * 40}ms` }}
//                 >
//                   {msg.type === 'question' && <><strong>Q:</strong> <span className="msg-text">{msg.text}</span></>}
//                   {msg.type === 'answer' && <><strong>You:</strong> <span className="msg-text">{msg.text}</span></>}
//                   {msg.type === 'feedback' && <><strong>AI:</strong> <span className="msg-text">{msg.text}</span></>}
//                 </div>
//               </div>
//             ))}

//             {loadingFeedback && (
//               <div className="message-row align-start">
//                 <div className="bubble bubble--loading" role="status" aria-live="polite">
//                   <div className="dots" aria-hidden>
//                     <span className="dot" />
//                     <span className="dot" />
//                     <span className="dot" />
//                   </div>
//                   <span className="msg-text">AI is reviewing your answer</span>
//                 </div>
//               </div>
//             )}
//           </section>

//           <footer className="input-area">
//             <textarea
//               className="answer-input"
//               rows={3}
//               value={answer}
//               onChange={e => setAnswer(e.target.value)}
//               placeholder="Type your answer here... (Enter to submit, Shift+Enter for newline)"
//               onKeyDown={onKeyDown}
//               aria-label="Your answer"
//             />

//             <div className="controls">
//               <button className="btn btn-primary" onClick={handleSubmit} disabled={!answer.trim()}>Submit</button>
//               <button className="btn btn-outline" onClick={() => {
//                 const id = idRef.current++;
//                 setChat(prev => [...prev, { id, type: 'question', text: currentQuestion }]);
//               }}>Repeat</button>
//               <button className="btn btn-warning" onClick={() => { setAnswer(''); nextQuestion(); }}>Skip</button>
//               <button className="btn btn-danger" onClick={endInterview}>End Interview</button>
//             </div>
//           </footer>
//         </main>

//         <aside className="sidebar card-soft" aria-hidden={false}>
//           <div className="progress-card">
//             <h5 style={{marginBottom:12}}>Progress</h5>
//             <div className="progress-ring" aria-hidden>
//               <svg viewBox="0 0 36 36" className="progress-svg" role="img" aria-label={`Progress ${Math.round(progress)} percent`}>
//                 <path className="progress-bg" d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831A15.9155 15.9155 0 1 1 18 2.0845" />
//                 <path
//                   className="progress-bar"
//                   strokeDasharray={`${circumference}`}
//                   strokeDashoffset={`${offset}`}
//                   d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831A15.9155 15.9155 0 1 1 18 2.0845"
//                 />
//               </svg>
//               <div className="progress-center">{Math.round(progress)}%</div>
//             </div>
//           </div>

//           <div className="score-card">
//             <h5 style={{marginBottom:10}}>Current Score</h5>
//             <div className="stars" aria-hidden>
//               <span className="filled">{"★".repeat(filledStars)}</span>
//               <span className="empty">{"☆".repeat(5 - filledStars)}</span>
//             </div>
//             <div className="score-number">{avgScore.toFixed(1)} / 10</div>
//           </div>

//           <div className="info-card">
//             <p className="muted">Role: <strong>{settings.role}</strong></p>
//             <p className="muted">Difficulty: <strong>{settings.difficulty}</strong></p>
//             <p className="muted">Answered: <strong>{scores.length}/{questionList.length}</strong></p>
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// }





















// src/pages/InterviewPage.jsx
// import VoiceInput from '../components/VoiceInput';

// //the above line added for voice recording

// import React, { useEffect, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { questions } from '../data/questions';
// import { evaluateAnswer } from '../utils/evaluateAnswer';

// export default function InterviewPage() {
//   const settings = JSON.parse(localStorage.getItem('settings')) || { role: 'SDE', difficulty: 'Medium' };
//   const [chat, setChat] = useState([]);
//   const [answer, setAnswer] = useState('');
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [scores, setScores] = useState([]);
//   const [progress, setProgress] = useState(0);
//   const [loadingFeedback, setLoadingFeedback] = useState(false);

//   const navigate = useNavigate();
//   const questionList = questions[settings.role]?.[settings.difficulty] || [];
//   const currentQuestion = questionList[currentQuestionIndex];
//   const chatRef = useRef(null);
//   const avatarRef = useRef(null);

//   // Use a ref for unique message IDs (no state mutation)
//   const idRef = useRef(1);

//   // keep progress synced to currentQuestionIndex
//   useEffect(() => {
//     const pct = questionList.length ? Math.round((currentQuestionIndex / questionList.length) * 100) : 0;
//     setProgress(pct);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [currentQuestionIndex]);

//   // auto-scroll chat (smooth)
//   useEffect(() => {
//     if (chatRef.current) {
//       chatRef.current.scrollTo({ top: chatRef.current.scrollHeight + 200, behavior: 'smooth' });
//     }
//   }, [chat]);

//   // initial question: show first question once
//   useEffect(() => {
//     if (currentQuestion && chat.length === 0) {
//       const t = setTimeout(() => {
//         const id = idRef.current++;
//         setChat([{ id, type: 'question', text: currentQuestion }]);
//       }, 480);
//       return () => clearTimeout(t);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [currentQuestion]);

//   // subtle avatar glow when loading
//   useEffect(() => {
//     if (!avatarRef.current) return;
//     if (loadingFeedback) {
//       avatarRef.current.classList.add('avatar--active');
//     } else {
//       avatarRef.current.classList.remove('avatar--active');
//     }
//   }, [loadingFeedback]);

//   const nextQuestion = () => {
//     const nextIndex = currentQuestionIndex + 1;
//     if (nextIndex < questionList.length) {
//       setCurrentQuestionIndex(nextIndex);
//       setTimeout(() => {
//         const id = idRef.current++;
//         setChat(prev => [...prev, { id, type: 'question', text: questionList[nextIndex] }]);
//       }, 540);
//     } else {
//       endInterview();
//     }
//   };

//   const handleSubmit = async () => {
//     if (!answer.trim()) return;

//     // 1) show answer
//     const myId = idRef.current++;
//     setChat(prev => [...prev, { id: myId, type: 'answer', text: answer }] );

//     // 2) evaluate
//     setLoadingFeedback(true);
//     try {
//       const result = await evaluateAnswer(answer, currentQuestion, settings.apiKey || '');

//       // 3) save score
//       setScores(prev => [...prev, result.scores]);

//       // 4) show feedback
//       setTimeout(() => {
//         const fbId = idRef.current++;
//         setChat(prev => [...prev, { id: fbId, type: 'feedback', text: result.feedback }]);
//         setLoadingFeedback(false);
//       }, 640);

//       // 5) clear and next
//       setAnswer('');
//       setTimeout(nextQuestion, 1400);
//     } catch (err) {
//       setLoadingFeedback(false);
//       const errId = idRef.current++;
//       setChat(prev => [...prev, { id: errId, type: 'feedback', text: 'Error evaluating answer. Please try again.' }]);
//     }
//   };

//   const endInterview = () => {
//     const session = {
//       id: Date.now(),
//       chat,
//       scores,
//       date: new Date().toLocaleString(),
//       role: settings.role,
//       difficulty: settings.difficulty,
//       questionsAnswered: scores.length,
//       totalQuestions: questionList.length,
//     };
//     const history = JSON.parse(localStorage.getItem('history') || '[]');
//     localStorage.setItem('history', JSON.stringify([...history, session]));
//     navigate(`/summary/${session.id}`);
//   };

//   // average score calculation
//   const avgScore = scores.length > 0
//     ? scores.reduce((sum, s) => sum + Object.values(s).reduce((a, b) => a + b, 0) / 5, 0) / scores.length
//     : 0;
//   const filledStars = Math.round(avgScore / 2);

//   // polish: SVG progress ring math
//   const R = 15.9155;
//   const circumference = Math.round(2 * Math.PI * R * 100) / 100;
//   const offset = Math.round(circumference - (progress / 100) * circumference * 100) / 100;

//   // injected CSS (all in-file, no tailwind)
//   const styles = `
//   :root{
//     --bg-1: #eef2ff;
//     --bg-2: #f8fbff;
//     --muted:#6b7280;
//     --primary:#4f46e5;
//     --accent:#06b6d4;
//     --card:#ffffff;
//   }

//   /* page base */
//   .interview-container{
//     min-height:100vh;
//     background:
//       radial-gradient(700px 300px at 12% 8%, rgba(79,70,229,0.06), transparent 10%),
//       radial-gradient(500px 240px at 92% 88%, rgba(6,182,212,0.04), transparent 8%),
//       linear-gradient(180deg, var(--bg-1) 0%, var(--bg-2) 60%);
//     padding:20px;
//     box-sizing:border-box;
//     font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
//     -webkit-font-smoothing:antialiased;
//     -moz-osx-font-smoothing:grayscale;
//     display:flex;
//     justify-content:center;
//   }

//   /* container grid tighter - more content, less empty header space */
//   .layout{
//     display:grid;
//     grid-template-columns: 1fr 360px;
//     gap:20px;
//     max-width:1200px;
//     width:100%;
//   }

//   /* header hero inside chat panel - compact */
//   .panel-hero{
//     display:flex;
//     align-items:center;
//     justify-content:space-between;
//     gap:12px;
//     padding:12px 10px;
//     border-radius:12px;
//     background: linear-gradient(90deg, rgba(79,70,229,0.06), rgba(6,182,212,0.03));
//     margin-bottom:12px;
//     border: 1px solid rgba(79,70,229,0.05);
//   }

//   .hero-left{
//     display:flex;
//     gap:12px;
//     align-items:center;
//   }

//   .avatar{
//     width:56px;height:56px;border-radius:12px;overflow:hidden;
//     display:flex;align-items:center;justify-content:center;
//     background:linear-gradient(135deg,#ffffff,#f3f4ff);
//     box-shadow: 0 10px 30px rgba(79,70,229,0.08);
//     border: 1px solid rgba(79,70,229,0.06);
//     transition: transform .18s ease, box-shadow .25s, filter .25s;
//   }
//   .avatar img{width:100%;height:100%;object-fit:cover;display:block}
//   .avatar--active{transform: scale(1.06); box-shadow: 0 20px 48px rgba(79,70,229,0.14); filter: drop-shadow(0 12px 40px rgba(79,70,229,0.06));}

//   .hero-title{font-size:1rem;font-weight:800;margin:0}
//   .hero-sub{font-size:0.86rem;color:var(--muted);margin:0}

//   .hero-right{display:flex;gap:8px;align-items:center}

//   .pill{
//     padding:6px 10px;border-radius:999px;background:rgba(255,255,255,0.8);border:1px solid rgba(14,21,60,0.04);font-weight:700;font-size:0.85rem;
//   }

//   /* chat panel */
//   .card-soft{
//     background: linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.98));
//     border-radius:12px;
//     padding:12px;
//     box-shadow: 0 12px 36px rgba(16,24,40,0.06);
//     border: 1px solid rgba(99,102,241,0.04);
//     backdrop-filter: blur(6px) saturate(110%);
//   }

//   .chat-panel{display:flex;flex-direction:column;height:82vh;overflow:hidden;border-radius:12px}

//   .chat-window{flex:1 1 auto;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:12px}

//   .message-row{display:flex}
//   .align-end{justify-content:flex-end}
//   .align-start{justify-content:flex-start}

//   .bubble{max-width:78%;padding:12px 14px;border-radius:12px;line-height:1.45;box-shadow: 0 8px 26px rgba(16,24,40,0.05);transition: transform .18s cubic-bezier(.2,.9,.3,1), box-shadow .18s ease, opacity .12s;opacity:0;transform: translateY(8px) scale(.995);animation: msgIn .32s forwards}
//   @keyframes msgIn { to { opacity:1; transform: translateY(0) scale(1); } }
//   .bubble:hover{ transform: translateY(-3px) scale(1.01); box-shadow: 0 12px 34px rgba(16,24,40,0.07) }

//   .bubble--q{ background: linear-gradient(180deg,#fff,#fbfdff); border:1px solid rgba(14,21,60,0.04); color:#0f172a; border-top-left-radius:6px }
//   .bubble--you{ background: linear-gradient(180deg,#6b46c1,#5b21b6); color: white; border:1px solid rgba(96,78,255,0.10); border-top-right-radius:6px }
//   .bubble--feedback{ background: linear-gradient(180deg,#059669,#10b981); color:white; border:1px solid rgba(16,185,129,0.12) }
//   .bubble--loading{ background: linear-gradient(180deg,#fff7ed,#fff6ea); border:1px solid #fde3bf; color:#92400e; display:flex;align-items:center;gap:10px }

//   .msg-text{display:inline-block;margin-left:8px;white-space:pre-wrap}

//   .dots{display:inline-block;height:14px;line-height:14px}
//   .dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#cbd5e1;margin:0 3px;opacity:.6;transform: translateY(0);animation: dots 1s infinite}
//   .dot:nth-child(2){animation-delay:.12s}
//   .dot:nth-child(3){animation-delay:.24s}
//   @keyframes dots { 0%{transform:translateY(0);opacity:.5} 50%{transform:translateY(-6px);opacity:1} 100%{transform:translateY(0);opacity:.5} }

//   /* input area */
//   .input-area{border-top:1px solid rgba(14,21,60,0.04);padding-top:10px;display:flex;flex-direction:column;gap:10px}
//   .answer-input{width:100%;padding:10px;border-radius:10px;border:1px solid rgba(14,21,60,0.05);resize:none;outline:none;background:rgba(255,255,255,0.96);box-shadow: inset 0 1px 0 rgba(16,24,40,0.02);font-size:0.94rem;transition: box-shadow .12s ease, transform .08s ease}
//   .answer-input:focus{box-shadow: 0 10px 30px rgba(79,70,229,0.06);transform: translateY(-2px)}

//   .controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
//   .btn{padding:9px 12px;border-radius:10px;border:none;cursor:pointer;font-weight:700;transition: transform .12s ease, box-shadow .12s ease;box-shadow: 0 8px 24px rgba(16,24,40,0.05)}
//   .btn:active{transform: translateY(1px) scale(.997)}
//   .btn-primary{background:linear-gradient(180deg,var(--primary), #6b46c1);color:white}
//   .btn-outline{background:transparent;border:1px solid rgba(14,21,60,0.06);color:#0f172a}
//   .btn-warning{background:#ffedd5;color:#92400e}
//   .btn-danger{background:#fee2e2;color:#991b1b}
//   .btn:disabled{opacity:.55;cursor:not-allowed;transform:none}

//   /* sidebar/dashboard */
//   .sidebar{display:flex;flex-direction:column;gap:14px;height:82vh;padding:10px}
//   .progress-card{display:flex;flex-direction:column;align-items:center;padding:8px}
//   .progress-ring{position:relative;width:132px;height:132px}
//   .progress-svg{width:132px;height:132px;transform:rotate(-90deg)}
//   .progress-bg{fill:none;stroke:#eef2ff;stroke-width:3.8}
//   .progress-bar{fill:none;stroke:var(--primary);stroke-width:3.8;stroke-linecap:round;transition:stroke-dashoffset .9s cubic-bezier(.2,.9,.3,1)}
//   .progress-center{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--primary);font-size:1rem}

//   .score-card{padding:10px;text-align:center}
//   .stars{font-size:1.2rem;margin-bottom:6px;filter: drop-shadow(0 8px 30px rgba(79,70,229,0.06))}
//   .score-number{font-weight:800;font-size:1rem;color:var(--primary)}
//   .info-card{padding:10px;border-radius:10px;background:linear-gradient(180deg,rgba(79,70,229,0.04),rgba(6,182,212,0.02));color:#374151}
//   .muted{color:var(--muted);margin:6px 0;font-size:0.95rem}

//   /* responsive */
//   @media (max-width:980px){
//     .layout{grid-template-columns:1fr}
//     .sidebar{height:auto}
//     .chat-panel{height:72vh}
//   }
//   `;

//   const onKeyDown = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       if (answer.trim()) handleSubmit();
//     }
//   };

//   return (
//     <div className="interview-container">
//       <style>{styles}</style>

//       <div className="layout">
//         <main className="chat-panel card-soft" aria-label="Interview chat panel">
//           {/* Compact hero header with SVG motif */}
//           <div className="panel-hero" role="region" aria-label="Interview header">
//             <div className="hero-left">
//               <div ref={avatarRef} className="avatar" aria-hidden>
//                 {/* avatar from dicebear but wrapped */}
//                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Interview-${settings.role}-${settings.difficulty}`} alt="Interviewer avatar" />
//               </div>
//               <div>
//                 <div className="hero-title">Alex Chen</div>
//                 <div className="hero-sub">Senior {settings.role} Engineer — {settings.difficulty}</div>
//               </div>
//             </div>

//             <div className="hero-right">
//               <div className="pill" title="Current progress">{Math.round(progress)}% complete</div>
//               {/* small decorative svg */}
//               <svg width="68" height="36" viewBox="0 0 68 36" aria-hidden focusable="false">
//                 <defs>
//                   <linearGradient id="g1" x1="0" x2="1">
//                     <stop offset="0" stopColor="#60a5fa" />
//                     <stop offset="1" stopColor="#7c3aed" />
//                   </linearGradient>
//                 </defs>
//                 <rect x="0" y="8" rx="8" width="68" height="20" fill="url(#g1)" opacity="0.12"></rect>
//                 <circle cx="20" cy="18" r="8" fill="#fff" opacity="0.3"></circle>
//                 <circle cx="44" cy="18" r="6" fill="#fff" opacity="0.22"></circle>
//               </svg>
//             </div>
//           </div>

//           {/* chat area */}
//           <section className="chat-window" ref={chatRef} aria-live="polite">
//             {chat.map((msg, i) => (
//               <div
//                 key={msg.id ?? i}
//                 className={`message-row ${msg.type === 'answer' ? 'align-end' : 'align-start'}`}
//                 style={{ animationDelay: `${i * 40}ms` }}
//               >
//                 <div
//                   className={`bubble ${msg.type === 'answer' ? 'bubble--you' : msg.type === 'feedback' ? 'bubble--feedback' : 'bubble--q'}`}
//                   style={{ animationDelay: `${i * 40}ms` }}
//                 >
//                   {msg.type === 'question' && <><strong>Q:</strong> <span className="msg-text">{msg.text}</span></>}
//                   {msg.type === 'answer' && <><strong>You:</strong> <span className="msg-text">{msg.text}</span></>}
//                   {msg.type === 'feedback' && <><strong>AI:</strong> <span className="msg-text">{msg.text}</span></>}
//                 </div>
//               </div>
//             ))}

//             {loadingFeedback && (
//               <div className="message-row align-start">
//                 <div className="bubble bubble--loading" role="status" aria-live="polite">
//                   <div className="dots" aria-hidden>
//                     <span className="dot" />
//                     <span className="dot" />
//                     <span className="dot" />
//                   </div>
//                   <span className="msg-text">AI is reviewing your answer</span>
//                 </div>
//               </div>
//             )}
//           </section>

//           {/* <footer className="input-area">
//             <textarea
//               className="answer-input"
//               rows={3}
//               value={answer}
//               onChange={e => setAnswer(e.target.value)}
//               placeholder="Type your answer here... (Enter to submit, Shift+Enter for newline)"
//               onKeyDown={onKeyDown}
//               aria-label="Your answer"
//             />

//             <div className="controls">
//               <button className="btn btn-primary" onClick={handleSubmit} disabled={!answer.trim()}>Submit</button>
//               <button className="btn btn-outline" onClick={() => {
//                 const id = idRef.current++;
//                 setChat(prev => [...prev, { id, type: 'question', text: currentQuestion }]);
//               }}>Repeat</button>
//               <button className="btn btn-warning" onClick={() => { setAnswer(''); nextQuestion(); }}>Skip</button>
//               <button className="btn btn-danger" onClick={endInterview}>End Interview</button>
//             </div>
//           </footer> */}

//            {/* new feature test  */}
          
//           <footer className="input-area">
//   <div className="relative">
//     <textarea
//       className="answer-input pr-48"
//       rows={4}
//       value={answer}
//       onChange={e => setAnswer(e.target.value)}
//       placeholder="Type or speak your answer... (Press Enter to submit)"
//       onKeyDown={onKeyDown}
//       aria-label="Your answer"
//     />
//     <div className="absolute bottom-3 right-3">
//       <VoiceInput onTranscript={(text) => setAnswer(prev => prev ? prev + ' ' + text : text)} />
//     </div>


//   </div>

//   <div className="controls mt-3">
//     <button className="btn btn-primary" onClick={handleSubmit} disabled={!answer.trim()}>
//       Submit Answer
//     </button>
//     <button className="btn btn-outline" onClick={() => {
//       const id = idRef.current++;
//       setChat(prev => [...prev, { id, type: 'question', text: currentQuestion }]);
//     }}>
//       Repeat Question
//     </button>
//     <button className="btn btn-warning" onClick={() => { setAnswer(''); nextQuestion(); }}>
//       Skip →
//     </button>
//     <button className="btn btn-danger" onClick={endInterview}>
//       End Interview
//     </button>
//   </div>
// </footer>

//  {/* new feature test ends */}














//         </main>

//         <aside className="sidebar card-soft" aria-hidden={false}>
//           <div className="progress-card">
//             <h5 style={{marginBottom:8}}>Progress</h5>
//             <div className="progress-ring" aria-hidden>
//               <svg viewBox="0 0 36 36" className="progress-svg" role="img" aria-label={`Progress ${Math.round(progress)} percent`}>
//                 <path className="progress-bg" d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831A15.9155 15.9155 0 1 1 18 2.0845" />
//                 <path
//                   className="progress-bar"
//                   strokeDasharray={`${circumference}`}
//                   strokeDashoffset={`${offset}`}
//                   d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831A15.9155 15.9155 0 1 1 18 2.0845"
//                 />
//               </svg>
//               <div className="progress-center">{Math.round(progress)}%</div>
//             </div>
//           </div>

//           <div className="score-card" style={{marginTop:6}}>
//             <h5 style={{marginBottom:8}}>Current Score</h5>
//             <div className="stars" aria-hidden>
//               <span className="filled">{"★".repeat(filledStars)}</span>
//               <span className="empty">{"☆".repeat(5 - filledStars)}</span>
//             </div>
//             <div className="score-number">{avgScore.toFixed(1)} / 10</div>
//           </div>

//           <div className="info-card" style={{marginTop:8}}>
//             <p className="muted">Role: <strong>{settings.role}</strong></p>
//             <p className="muted">Difficulty: <strong>{settings.difficulty}</strong></p>
//             <p className="muted">Answered: <strong>{scores.length}/{questionList.length}</strong></p>
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// }

















import VoiceInput from '../components/VoiceInput';

//the above line added for voice recording

import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { questions } from '../data/questions';
import { evaluateAnswer } from '../utils/evaluateAnswer';

export default function InterviewPage() {
  const settings = JSON.parse(localStorage.getItem('settings')) || { role: 'SDE', difficulty: 'Medium' };
  const [chat, setChat] = useState([]);
  const [answer, setAnswer] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState([]);
  const [progress, setProgress] = useState(0);
  const [loadingFeedback, setLoadingFeedback] = useState(false);

  const navigate = useNavigate();
  const questionList = questions[settings.role]?.[settings.difficulty] || [];
  const currentQuestion = questionList[currentQuestionIndex];
  const chatRef = useRef(null);
  const avatarRef = useRef(null);

  // Use a ref for unique message IDs (no state mutation)
  const idRef = useRef(1);

  // keep progress synced to currentQuestionIndex
  useEffect(() => {
    const pct = questionList.length ? Math.round((currentQuestionIndex / questionList.length) * 100) : 0;
    setProgress(pct);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestionIndex]);

  // auto-scroll chat (smooth)
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({ top: chatRef.current.scrollHeight + 200, behavior: 'smooth' });
    }
  }, [chat]);

  // initial question: show first question once
  useEffect(() => {
    if (currentQuestion && chat.length === 0) {
      const t = setTimeout(() => {
        const id = idRef.current++;
        setChat([{ id, type: 'question', text: currentQuestion }]);
      }, 480);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion]);

  // subtle avatar glow when loading
  useEffect(() => {
    if (!avatarRef.current) return;
    if (loadingFeedback) {
      avatarRef.current.classList.add('avatar--active');
    } else {
      avatarRef.current.classList.remove('avatar--active');
    }
  }, [loadingFeedback]);

  const nextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questionList.length) {
      setCurrentQuestionIndex(nextIndex);
      setTimeout(() => {
        const id = idRef.current++;
        setChat(prev => [...prev, { id, type: 'question', text: questionList[nextIndex] }]);
      }, 540);
    } else {
      endInterview();
    }
  };

  /**
   * handleSubmit optionally accepts a textParam.
   * If provided, it will submit that text immediately (used for speech transcripts).
   * Otherwise it uses the current `answer` state (typed).
   */
  const handleSubmit = async (textParam) => {
    const textToSubmit = (typeof textParam === 'string') ? textParam.trim() : answer.trim();
    if (!textToSubmit) return;

    // 1) show answer in chat
    const myId = idRef.current++;
    setChat(prev => [...prev, { id: myId, type: 'answer', text: textToSubmit }] );

    // 2) evaluate
    setLoadingFeedback(true);
    try {
      const result = await evaluateAnswer(textToSubmit, currentQuestion, settings.apiKey || '');

      // 3) save score
      setScores(prev => [...prev, result.scores]);

      // 4) show feedback
      setTimeout(() => {
        const fbId = idRef.current++;
        setChat(prev => [...prev, { id: fbId, type: 'feedback', text: result.feedback }]);
        setLoadingFeedback(false);
      }, 640);

      // 5) clear composer and proceed
      setAnswer('');
      setTimeout(nextQuestion, 1400);
    } catch (err) {
      setLoadingFeedback(false);
      const errId = idRef.current++;
      setChat(prev => [...prev, { id: errId, type: 'feedback', text: 'Error evaluating answer. Please try again.' }]);
    }
  };

  const endInterview = () => {
    const session = {
      id: Date.now(),
      chat,
      scores,
      date: new Date().toLocaleString(),
      role: settings.role,
      difficulty: settings.difficulty,
      questionsAnswered: scores.length,
      totalQuestions: questionList.length,
    };
    const history = JSON.parse(localStorage.getItem('history') || '[]');
    localStorage.setItem('history', JSON.stringify([...history, session]));
    navigate(`/summary/${session.id}`);
  };

  // average score calculation
  const avgScore = scores.length > 0
    ? scores.reduce((sum, s) => sum + Object.values(s).reduce((a, b) => a + b, 0) / 5, 0) / scores.length
    : 0;
  const filledStars = Math.round(avgScore / 2);

  // polish: SVG progress ring math
  const R = 15.9155;
  const circumference = Math.round(2 * Math.PI * R * 100) / 100;
  const offset = Math.round(circumference - (progress / 100) * circumference * 100) / 100;

  // injected CSS (all in-file, no tailwind)
  const styles = `
  :root{
    --bg-1: #eef2ff;
    --bg-2: #f8fbff;
    --muted:#6b7280;
    --primary:#4f46e5;
    --accent:#06b6d4;
    --card:#ffffff;
  }

  /* page base */
  .interview-container{
    min-height:100vh;
    background:
      radial-gradient(700px 300px at 12% 8%, rgba(79,70,229,0.06), transparent 10%),
      radial-gradient(500px 240px at 92% 88%, rgba(6,182,212,0.04), transparent 8%),
      linear-gradient(180deg, var(--bg-1) 0%, var(--bg-2) 60%);
    padding:20px;
    box-sizing:border-box;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
    -webkit-font-smoothing:antialiased;
    -moz-osx-font-smoothing:grayscale;
    display:flex;
    justify-content:center;
  }

  /* container grid tighter - more content, less empty header space */
  .layout{
    display:grid;
    grid-template-columns: 1fr 360px;
    gap:20px;
    max-width:1200px;
    width:100%;
  }

  /* header hero inside chat panel - compact */
  .panel-hero{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:12px;
    padding:12px 10px;
    border-radius:12px;
    background: linear-gradient(90deg, rgba(79,70,229,0.06), rgba(6,182,212,0.03));
    margin-bottom:12px;
    border: 1px solid rgba(79,70,229,0.05);
  }

  .hero-left{
    display:flex;
    gap:12px;
    align-items:center;
  }

  .avatar{
    width:56px;height:56px;border-radius:12px;overflow:hidden;
    display:flex;align-items:center;justify-content:center;
    background:linear-gradient(135deg,#ffffff,#f3f4ff);
    box-shadow: 0 10px 30px rgba(79,70,229,0.08);
    border: 1px solid rgba(79,70,229,0.06);
    transition: transform .18s ease, box-shadow .25s, filter .25s;
  }
  .avatar img{width:100%;height:100%;object-fit:cover;display:block}
  .avatar--active{transform: scale(1.06); box-shadow: 0 20px 48px rgba(79,70,229,0.14); filter: drop-shadow(0 12px 40px rgba(79,70,229,0.06));}

  .hero-title{font-size:1rem;font-weight:800;margin:0}
  .hero-sub{font-size:0.86rem;color:var(--muted);margin:0}

  .hero-right{display:flex;gap:8px;align-items:center}

  .pill{
    padding:6px 10px;border-radius:999px;background:rgba(255,255,255,0.8);border:1px solid rgba(14,21,60,0.04);font-weight:700;font-size:0.85rem;
  }

  /* chat panel */
  .card-soft{
    background: linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.98));
    border-radius:12px;
    padding:12px;
    box-shadow: 0 12px 36px rgba(16,24,40,0.06);
    border: 1px solid rgba(99,102,241,0.04);
    backdrop-filter: blur(6px) saturate(110%);
  }

  .chat-panel{display:flex;flex-direction:column;height:82vh;overflow:hidden;border-radius:12px}

  .chat-window{flex:1 1 auto;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:12px}

  .message-row{display:flex}
  .align-end{justify-content:flex-end}
  .align-start{justify-content:flex-start}

  .bubble{max-width:78%;padding:12px 14px;border-radius:12px;line-height:1.45;box-shadow: 0 8px 26px rgba(16,24,40,0.05);transition: transform .18s cubic-bezier(.2,.9,.3,1), box-shadow .18s ease, opacity .12s;opacity:0;transform: translateY(8px) scale(.995);animation: msgIn .32s forwards}
  @keyframes msgIn { to { opacity:1; transform: translateY(0) scale(1); } }
  .bubble:hover{ transform: translateY(-3px) scale(1.01); box-shadow: 0 12px 34px rgba(16,24,40,0.07) }

  .bubble--q{ background: linear-gradient(180deg,#fff,#fbfdff); border:1px solid rgba(14,21,60,0.04); color:#0f172a; border-top-left-radius:6px }
  .bubble--you{ background: linear-gradient(180deg,#6b46c1,#5b21b6); color: white; border:1px solid rgba(96,78,255,0.10); border-top-right-radius:6px }
  .bubble--feedback{ background: linear-gradient(180deg,#059669,#10b981); color:white; border:1px solid rgba(16,185,129,0.12) }
  .bubble--loading{ background: linear-gradient(180deg,#fff7ed,#fff6ea); border:1px solid #fde3bf; color:#92400e; display:flex;align-items:center;gap:10px }

  .msg-text{display:inline-block;margin-left:8px;white-space:pre-wrap}

  .dots{display:inline-block;height:14px;line-height:14px}
  .dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#cbd5e1;margin:0 3px;opacity:.6;transform: translateY(0);animation: dots 1s infinite}
  .dot:nth-child(2){animation-delay:.12s}
  .dot:nth-child(3){animation-delay:.24s}
  @keyframes dots { 0%{transform:translateY(0);opacity:.5} 50%{transform:translateY(-6px);opacity:1} 100%{transform:translateY(0);opacity:.5} }

  /* input area */
  .input-area{border-top:1px solid rgba(14,21,60,0.04);padding-top:10px;display:flex;flex-direction:column;gap:10px}
  .answer-input{width:100%;padding:10px;border-radius:10px;border:1px solid rgba(14,21,60,0.05);resize:none;outline:none;background:rgba(255,255,255,0.96);box-shadow: inset 0 1px 0 rgba(16,24,40,0.02);font-size:0.94rem;transition: box-shadow .12s ease, transform .08s ease}
  .answer-input:focus{box-shadow: 0 10px 30px rgba(79,70,229,0.06);transform: translateY(-2px)}

  .controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  .btn{padding:9px 12px;border-radius:10px;border:none;cursor:pointer;font-weight:700;transition: transform .12s ease, box-shadow .12s ease;box-shadow: 0 8px 24px rgba(16,24,40,0.05)}
  .btn:active{transform: translateY(1px) scale(.997)}
  .btn-primary{background:linear-gradient(180deg,var(--primary), #6b46c1);color:white}
  .btn-outline{background:transparent;border:1px solid rgba(14,21,60,0.06);color:#0f172a}
  .btn-warning{background:#ffedd5;color:#92400e}
  .btn-danger{background:#fee2e2;color:#991b1b}
  .btn:disabled{opacity:.55;cursor:not-allowed;transform:none}

  /* sidebar/dashboard */
  .sidebar{display:flex;flex-direction:column;gap:14px;height:82vh;padding:10px}
  .progress-card{display:flex;flex-direction:column;align-items:center;padding:8px}
  .progress-ring{position:relative;width:132px;height:132px}
  .progress-svg{width:132px;height:132px;transform:rotate(-90deg)}
  .progress-bg{fill:none;stroke:#eef2ff;stroke-width:3.8}
  .progress-bar{fill:none;stroke:var(--primary);stroke-width:3.8;stroke-linecap:round;transition:stroke-dashoffset .9s cubic-bezier(.2,.9,.3,1)}
  .progress-center{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--primary);font-size:1rem}

  .score-card{padding:10px;text-align:center}
  .stars{font-size:1.2rem;margin-bottom:6px;filter: drop-shadow(0 8px 30px rgba(79,70,229,0.06))}
  .score-number{font-weight:800;font-size:1rem;color:var(--primary)}
  .info-card{padding:10px;border-radius:10px;background:linear-gradient(180deg,rgba(79,70,229,0.04),rgba(6,182,212,0.02));color:#374151}
  .muted{color:var(--muted);margin:6px 0;font-size:0.95rem}

  /* responsive */
  @media (max-width:980px){
    .layout{grid-template-columns:1fr}
    .sidebar{height:auto}
    .chat-panel{height:72vh}
  }
  `;

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (answer.trim()) handleSubmit();
    }
  };

  return (
    <div className="interview-container">
      <style>{styles}</style>

      <div className="layout">
        <main className="chat-panel card-soft" aria-label="Interview chat panel">
          {/* Compact hero header with SVG motif */}
          <div className="panel-hero" role="region" aria-label="Interview header">
            <div className="hero-left">
              <div ref={avatarRef} className="avatar" aria-hidden>
                {/* avatar from dicebear but wrapped */}
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Interview-${settings.role}-${settings.difficulty}`} alt="Interviewer avatar" />
              </div>
              <div>
                <div className="hero-title">Alex Chen</div>
                <div className="hero-sub">Senior {settings.role} Engineer — {settings.difficulty}</div>
              </div>
            </div>

            <div className="hero-right">
              <div className="pill" title="Current progress">{Math.round(progress)}% complete</div>
              {/* small decorative svg */}
              <svg width="68" height="36" viewBox="0 0 68 36" aria-hidden focusable="false">
                <defs>
                  <linearGradient id="g1" x1="0" x2="1">
                    <stop offset="0" stopColor="#60a5fa" />
                    <stop offset="1" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                <rect x="0" y="8" rx="8" width="68" height="20" fill="url(#g1)" opacity="0.12"></rect>
                <circle cx="20" cy="18" r="8" fill="#fff" opacity="0.3"></circle>
                <circle cx="44" cy="18" r="6" fill="#fff" opacity="0.22"></circle>
              </svg>
            </div>
          </div>

          {/* chat area */}
          <section className="chat-window" ref={chatRef} aria-live="polite">
            {chat.map((msg, i) => (
              <div
                key={msg.id ?? i}
                className={`message-row ${msg.type === 'answer' ? 'align-end' : 'align-start'}`}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div
                  className={`bubble ${msg.type === 'answer' ? 'bubble--you' : msg.type === 'feedback' ? 'bubble--feedback' : 'bubble--q'}`}
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  {msg.type === 'question' && <><strong>Q:</strong> <span className="msg-text">{msg.text}</span></>}
                  {msg.type === 'answer' && <><strong>You:</strong> <span className="msg-text">{msg.text}</span></>}
                  {msg.type === 'feedback' && <><strong>AI:</strong> <span className="msg-text">{msg.text}</span></>}
                </div>
              </div>
            ))}

            {loadingFeedback && (
              <div className="message-row align-start">
                <div className="bubble bubble--loading" role="status" aria-live="polite">
                  <div className="dots" aria-hidden>
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                  <span className="msg-text">AI is reviewing your answer</span>
                </div>
              </div>
            )}
          </section>

          {/* input / voice footer */}
          <footer className="input-area">
            <div className="relative">
              <textarea
                className="answer-input pr-48"
                rows={4}
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                placeholder="Type or speak your answer... (Press Enter to submit)"
                onKeyDown={onKeyDown}
                aria-label="Your answer"
              />
              <div className="absolute bottom-3 right-3">
                {/* VoiceInput: live interim updates go into textarea; final transcript is submitted */}
                <VoiceInput
                  className="btn btn-primary"
                  micIcon="🎙️"
                  onInterim={(live) => {
                    // show live interim in composer while speaking
                    setAnswer(live);
                  }}
                  onTranscript={(sentence) => {
                    // when final sentence arrives (user stopped or 20s silence), submit it
                    // We call handleSubmit with the sentence param to bypass state race conditions.
                    handleSubmit(sentence);
                  }}
                  silenceMs={20000}
                />
              </div>
            </div>

            <div className="controls mt-3">
              <button className="btn btn-primary" onClick={() => handleSubmit()} disabled={!answer.trim()}>
                Submit Answer
              </button>
              <button className="btn btn-outline" onClick={() => {
                const id = idRef.current++;
                setChat(prev => [...prev, { id, type: 'question', text: currentQuestion }]);
              }}>
                Repeat Question
              </button>
              <button className="btn btn-warning" onClick={() => { setAnswer(''); nextQuestion(); }}>
                Skip →
              </button>
              <button className="btn btn-danger" onClick={endInterview}>
                End Interview
              </button>
            </div>
          </footer>

        </main>

        <aside className="sidebar card-soft" aria-hidden={false}>
          <div className="progress-card">
            <h5 style={{marginBottom:8}}>Progress</h5>
            <div className="progress-ring" aria-hidden>
              <svg viewBox="0 0 36 36" className="progress-svg" role="img" aria-label={`Progress ${Math.round(progress)} percent`}>
                <path className="progress-bg" d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831A15.9155 15.9155 0 1 1 18 2.0845" />
                <path
                  className="progress-bar"
                  strokeDasharray={`${circumference}`}
                  strokeDashoffset={`${offset}`}
                  d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831A15.9155 15.9155 0 1 1 18 2.0845"
                />
              </svg>
              <div className="progress-center">{Math.round(progress)}%</div>
            </div>
          </div>

          <div className="score-card" style={{marginTop:6}}>
            <h5 style={{marginBottom:8}}>Current Score</h5>
            <div className="stars" aria-hidden>
              <span className="filled">{"★".repeat(filledStars)}</span>
              <span className="empty">{"☆".repeat(5 - filledStars)}</span>
            </div>
            <div className="score-number">{avgScore.toFixed(1)} / 10</div>
          </div>

          <div className="info-card" style={{marginTop:8}}>
            <p className="muted">Role: <strong>{settings.role}</strong></p>
            <p className="muted">Difficulty: <strong>{settings.difficulty}</strong></p>
            <p className="muted">Answered: <strong>{scores.length}/{questionList.length}</strong></p>
          </div>
        </aside>
      </div>
    </div>
  ); 
}
















