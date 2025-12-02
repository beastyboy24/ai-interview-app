// src/pages/Settings.jsx

// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Settings() {
//   const navigate = useNavigate();

//   const [role, setRole] = useState('SDE');
//   const [difficulty, setDifficulty] = useState('Medium');
//   const [apiKey, setApiKey] = useState('');

//   // Load saved settings
//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem('settings') || '{}');
//     if (saved.role) setRole(saved.role);
//     if (saved.difficulty) setDifficulty(saved.difficulty);
//     if (saved.apiKey) setApiKey(saved.apiKey);
//   }, []);

//   const saveSettings = () => {
//     const settings = {
//       role,
//       difficulty,
//       apiKey: apiKey.trim(),  // ← This saves your OpenAI key
//     };
//     localStorage.setItem('settings', JSON.stringify(settings));
//     alert('Settings saved! AI judging is now active.');
//     navigate('/interview');
//   };

//   return (
//     <div className="container py-5">
//       <div className="row justify-content-center">
//         <div className="col-lg-6">
//           <div className="card shadow">
//             <div className="card-body">
//               <h3 className="mb-4">Interview Settings</h3>

//               <div className="mb-4">
//                 <label className="form-label fw-bold">Role</label>
//                 <select className="form-select" value={role} onChange={e => setRole(e.target.value)}>
//                   <option value="SDE">SDE (Frontend/React)</option>
//                   <option value="MERN">MERN Stack</option>
//                   <option value="JAVA">Java Backend</option>
//                   <option value="DSA">DSA / Algorithms</option>
//                   <option value="HR">HR / Behavioral</option>
//                 </select>
//               </div>

//               <div className="mb-4">
//                 <label className="form-label fw-bold">Difficulty</label>
//                 <select className="form-select" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
//                   <option>Easy</option>
//                   <option>Medium</option>
//                   <option>Hard</option>
//                 </select>
//               </div>

//               <div className="mb-4">
//                 <label className="form-label fw-bold">
//                   OpenAI API Key (for REAL AI scoring)
//                 </label>
//                 <input
//                   type="password"
//                   className="form-control"
//                   placeholder="sk-..."
//                   value={apiKey}
//                   onChange={(e) => setApiKey(e.target.value)}
//                 />
//                 <div className="form-text text-muted">
//                   Get free key → <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">
//                     platform.openai.com/api-keys
//                   </a>
//                   <br />
//                   <strong>Free $5–$18 credit</strong> = thousands of answers
//                 </div>
//               </div>

//               <div className="d-grid">
//                 <button className="btn btn-primary btn-lg" onClick={saveSettings}>
//                   Save Settings & Start Interview
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
























// src/pages/Settings.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const navigate = useNavigate();

  const [role, setRole] = useState('SDE');
  const [difficulty, setDifficulty] = useState('Medium');
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  // Load saved settings
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('settings') || '{}');
    if (saved.role) setRole(saved.role);
    if (saved.difficulty) setDifficulty(saved.difficulty);
    if (saved.apiKey) setApiKey(saved.apiKey);
  }, []);

  const saveSettings = () => {
    const settings = {
      role,
      difficulty,
      apiKey: apiKey.trim(), // ← This saves your OpenAI key
    };
    localStorage.setItem('settings', JSON.stringify(settings));
    // friendly inline confirmation instead of alert
    setSavedMessage('Settings saved — AI judging is now active.');
    setTimeout(() => {
      setSavedMessage('');
      navigate('/interview');
    }, 900);
  };

  // helper to mask API key for display
  const maskedKey = apiKey ? (showKey ? apiKey : `${apiKey.slice(0, 4)}…${apiKey.slice(-4)}`) : '';

  return (
    <div className="settings-page">
      <style>{`
        :root {
          --primary: #4f46e5;
          --muted: #6b7280;
          --glass: rgba(255,255,255,0.96);
        }

        .settings-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
          background: linear-gradient(180deg,#f8fbff,#f6f8fb);
        }

        .settings-hero {
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:16px;
          padding:18px;
          border-radius:12px;
          background: linear-gradient(90deg, rgba(79,70,229,0.06), rgba(6,182,212,0.02));
          border: 1px solid rgba(79,70,229,0.05);
          box-shadow: 0 12px 36px rgba(16,24,40,0.04);
          margin-bottom:20px;
        }
        .hero-left h1 { margin:0; font-size:20px; font-weight:800; }
        .hero-left p { margin:4px 0 0 0; color:var(--muted); }

        .settings-grid {
          display:grid;
          grid-template-columns: 1fr 380px;
          gap:20px;
          max-width:1100px;
          margin:0 auto;
        }

        /* card */
        .card {
          border-radius:12px;
          background: var(--glass);
          border:1px solid rgba(99,102,241,0.04);
          box-shadow: 0 14px 40px rgba(16,24,40,0.06);
          padding:18px;
        }

        .form-row { margin-bottom:16px; }
        label.form-label { display:block; margin-bottom:8px; font-weight:700; color:#0f172a; }
        select.form-select, input.form-control {
          width:100%;
          padding:10px 12px;
          border-radius:10px;
          border:1px solid rgba(14,21,60,0.06);
          background: #fff;
          outline:none;
          font-size:0.95rem;
          box-shadow: inset 0 1px 0 rgba(16,24,40,0.02);
        }
        input.form-control[type="password"] {
          letter-spacing: 0.12em;
        }

        .helper {
          margin-top:8px;
          color:var(--muted);
          font-size:0.9rem;
          line-height:1.35;
        }

        .actions { display:flex; gap:12px; align-items:center; margin-top:10px; }
        .btn-primary {
          background: linear-gradient(180deg, var(--primary), #6b46c1);
          color:#fff;
          padding:10px 14px;
          border-radius:10px;
          border:0;
          font-weight:800;
          cursor:pointer;
          box-shadow: 0 10px 28px rgba(79,70,229,0.08);
        }
        .btn-ghost {
          background:transparent;
          border:1px solid rgba(14,21,60,0.06);
          padding:8px 12px;
          border-radius:10px;
          cursor:pointer;
          font-weight:700;
        }

        .note {
          margin-top:12px;
          padding:10px 12px;
          border-radius:10px;
          background: linear-gradient(180deg, rgba(79,70,229,0.03), rgba(6,182,212,0.02));
          color:#374151;
          font-size:0.95rem;
        }

        .api-row { display:flex; gap:8px; align-items:center; }
        .show-key { font-size:0.9rem; color:var(--muted); cursor:pointer; border:0; background:transparent; }

        .preview {
          padding:10px 12px;
          border-radius:10px;
          background:#fff;
          border:1px dashed rgba(99,102,241,0.04);
          min-height:40px;
          display:flex;
          align-items:center;
          gap:8px;
          color:#111827;
          font-weight:700;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', monospace;
        }

        .right-panel { display:flex; flex-direction:column; gap:12px; }

        @media (max-width:980px) {
          .settings-grid { grid-template-columns: 1fr; padding:0 10px; }
        }
      `}</style>

      <div className="settings-hero" role="banner">
        <div className="hero-left">
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{
              width:56, height:56, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center',
              background:'linear-gradient(135deg,#fff,#eef2ff)', border:'1px solid rgba(99,102,241,0.04)', boxShadow:'0 8px 24px rgba(79,70,229,0.06)'
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 2v4" stroke="#4f46e5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5 8v6a7 7 0 007 7 7 7 0 007-7V8" stroke="#7c3aed" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            <div>
              <h1 style={{ margin: 0, fontSize: 18 }}>Interview Settings</h1>
              <p style={{ margin: '6px 0 0 0', color: 'var(--muted)' }}>Configure role, difficulty and (optional) OpenAI key for AI scoring.</p>
            </div>
          </div>
        </div>

        <div>
          <button className="btn-ghost" onClick={() => { localStorage.removeItem('settings'); setRole('SDE'); setDifficulty('Medium'); setApiKey(''); }}>
            Reset
          </button>
          <button className="btn-ghost" onClick={() => navigate('/interview')}>Back to Interview</button>
        </div>
      </div>

      <div className="settings-grid">
        {/* Left: form */}
        <div className="card" role="region" aria-label="Settings form">
          <div className="form-row">
            <label className="form-label">Role</label>
            <select className="form-select" value={role} onChange={e => setRole(e.target.value)}>
              <option value="SDE">SDE (Frontend/React)</option>
              <option value="MERN">MERN Stack</option>
              <option value="JAVA">Java Backend</option>
              <option value="DSA">DSA / Algorithms</option>
              <option value="HR">HR / Behavioral</option>
            </select>
          </div>

          <div className="form-row">
            <label className="form-label">Difficulty</label>
            <select className="form-select" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          <div className="form-row">
            <label className="form-label">OpenAI API Key (optional)</label>
            <div className="api-row">
              <input
                type={showKey ? 'text' : 'password'}
                className="form-control"
                placeholder="sk-..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                aria-label="OpenAI API key"
              />
              <button
                className="show-key"
                onClick={() => setShowKey(prev => !prev)}
                aria-pressed={showKey}
                title={showKey ? 'Hide key' : 'Show key'}
                type="button"
              >
                {showKey ? 'Hide' : 'Show'}
              </button>
            </div>

            <div style={{ marginTop: 10 }}>
              <div className="preview" aria-live="polite" aria-atomic="true">
                {maskedKey || <span style={{ color: 'var(--muted)', fontWeight: 600 }}>No key configured</span>}
              </div>

              <div className="helper" style={{ marginTop: 10 }}>
                Need a key? Visit
                {' '}
                <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">platform.openai.com/api-keys</a>
                . Your key is stored locally in your browser only.
              </div>
            </div>
          </div>

          <div className="actions" role="group" aria-label="Save actions">
            <button className="btn-primary" onClick={saveSettings}>Save Settings & Start Interview</button>
            <button className="btn-ghost" onClick={() => { navigator.clipboard?.writeText(localStorage.getItem('settings') || '') }}>
              Copy Settings JSON
            </button>
            <div style={{ marginLeft: 8, color: 'var(--muted)', fontWeight: 700 }}>{savedMessage}</div>
          </div>

          <div className="note" style={{ marginTop: 14 }}>
            <strong>Security note:</strong> Your API key is stored in your browser's localStorage and never sent to any server by this app. Keep it private.
          </div>
        </div>

        {/* Right: quick info / tips */}
        <aside className="right-panel" aria-label="Tips & info">
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Quick tips</h3>
            <ul style={{ margin: '8px 0 0 18px', color: 'var(--muted)' }}>
              <li>Choose the role to tailor questions to the tech area.</li>
              <li>Use <strong>Medium</strong> for balanced practice.</li>
              <li>Providing an API key enables AI scoring — optional but recommended.</li>
            </ul>
          </div>

          <div className="card">
            <h4 style={{ marginTop: 0 }}>Why the key?</h4>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              If you add an OpenAI API key, the app will use the model to evaluate answers and give helpful feedback. No key — the app will still run but without AI scoring.
            </p>
          </div>

          <div className="card">
            <h4 style={{ marginTop: 0 }}>Privacy</h4>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              Keys are stored locally and used only by your browser. If you clear site data or remove the key here, the app will stop using it.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
