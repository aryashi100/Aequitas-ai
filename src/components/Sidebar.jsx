import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, ShieldAlert, Cpu, Settings, LogOut } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ role, onLogout }) => {
  const navItems = [
    { path: '/', label: 'Recruiter Portal', icon: <Users size={20} />, roles: ['recruiter', 'auditor'] },
    { path: '/candidate', label: 'Candidate App', icon: <LayoutDashboard size={20} />, roles: ['candidate', 'recruiter', 'auditor'] },
    { path: '/audit', label: 'Audit Dashboard', icon: <ShieldAlert size={20} />, roles: ['auditor', 'recruiter'] },
    { path: '/engine', label: 'AI Engine', icon: <Cpu size={20} />, roles: ['auditor', 'recruiter'] },
  ];

  // For a prototype, it's often helpful to show all links so the evaluator can click around easily.
  // But we can highlight the role explicitly.

  return (
    <div className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-glow"></div>
        <h2>Aequitas AI</h2>
        <span className="subtitle">Role: {role}</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.filter(item => item.roles.includes(role)).map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className="nav-item text-danger" onClick={onLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
