import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import InterviewPage from './pages/InterviewPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import SummaryPage from './pages/SummaryPage';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import './App.css';


function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Interview Simulator</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link" to="/interview">Interview</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/history">History</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/settings">Settings</Link></li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<InterviewPage />} />
          <Route path="/interview" element={<InterviewPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/summary/:sessionId" element={<SummaryPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;