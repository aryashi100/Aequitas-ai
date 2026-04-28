import React from 'react';
import { Users, LayoutDashboard, ShieldAlert } from 'lucide-react';
import './Login.css';

const Login = ({ onLogin }) => {
  return (
    <div className="login-container">
      <div className="login-box glass-panel animate-slide-in">
        <div className="login-header">
          <div className="logo-glow-center"></div>
          <h2>Aequitas AI</h2>
          <p className="text-muted">Ethical Hiring Platform</p>
        </div>

        <div className="role-selection">
          <p className="select-text mb-4">Select your role to continue:</p>

          <button className="role-card glass-panel-hover" onClick={() => onLogin('recruiter')}>
            <div className="role-icon bg-primary-light">
              <Users className="text-primary" size={24} />
            </div>
            <div className="role-info">
              <h3>Recruiter</h3>
              <p>View candidates, AI scores, and manage hiring.</p>
            </div>
          </button>

          <button className="role-card glass-panel-hover" onClick={() => onLogin('candidate')}>
            <div className="role-icon bg-success-light">
              <LayoutDashboard className="text-success" size={24} />
            </div>
            <div className="role-info">
              <h3>Candidate</h3>
              <p>Upload resume and track application status.</p>
            </div>
          </button>

          <button className="role-card glass-panel-hover" onClick={() => onLogin('auditor')}>
            <div className="role-icon bg-danger-light">
              <ShieldAlert className="text-danger" size={24} />
            </div>
            <div className="role-info">
              <h3>Ethics Auditor</h3>
              <p>Monitor bias, Four-Fifths rule, and AI Engine.</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
