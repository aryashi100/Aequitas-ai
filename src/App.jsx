import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import RecruiterPortal from './pages/RecruiterPortal';
import CandidateInterface from './pages/CandidateInterface';
import AuditDashboard from './pages/AuditDashboard';
import AIEngine from './pages/AIEngine';
import Login from './pages/Login';

function App() {
  const [role, setRole] = useState(sessionStorage.getItem('role') || null);
  const navigate = useNavigate();

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    sessionStorage.setItem('role', selectedRole);
    if (selectedRole === 'candidate') navigate('/candidate');
    else if (selectedRole === 'auditor') navigate('/audit');
    else navigate('/');
  };

  const handleLogout = () => {
    setRole(null);
    sessionStorage.removeItem('role');
    navigate('/');
  };

  if (!role) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Sidebar role={role} onLogout={handleLogout} />
      <main className="main-content">
        <Routes>
          {role === 'recruiter' && (
            <>
              <Route path="/" element={<RecruiterPortal />} />
              <Route path="/candidate" element={<CandidateInterface />} />
              <Route path="/audit" element={<AuditDashboard />} />
              <Route path="/engine" element={<AIEngine />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          )}
          {role === 'auditor' && (
            <>
              <Route path="/" element={<RecruiterPortal />} />
              <Route path="/candidate" element={<CandidateInterface />} />
              <Route path="/audit" element={<AuditDashboard />} />
              <Route path="/engine" element={<AIEngine />} />
              <Route path="*" element={<Navigate to="/audit" replace />} />
            </>
          )}
          {role === 'candidate' && (
            <>
              <Route path="/candidate" element={<CandidateInterface />} />
              <Route path="*" element={<Navigate to="/candidate" replace />} />
            </>
          )}
        </Routes>
      </main>
    </div>
  );
}

export default App;
