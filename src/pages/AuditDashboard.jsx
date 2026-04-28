import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { fairnessMetrics, auditLogs } from '../services/mockData';
import { ShieldAlert, Download, Activity, AlertTriangle } from 'lucide-react';
import './AuditDashboard.css';

const AuditDashboard = () => {
  return (
    <div className="animate-slide-in">
      <div className="flex-between mb-4">
        <div>
          <h1 className="page-title">Fairness Referee</h1>
          <p className="page-subtitle">Real-time bias detection and compliance monitoring.</p>
        </div>
        <button className="btn btn-secondary">
          <Download size={18} /> Export Audit Report
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Main Chart */}
        <div className="glass-panel chart-container col-span-2">
          <div className="flex-between mb-4">
            <h2>Four-Fifths Rule Monitoring (Selection Rate %)</h2>
            <div className="badge badge-warning"><AlertTriangle size={14}/> 1 Violation Detected</div>
          </div>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fairnessMetrics} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="group" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <ReferenceLine y={36} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'top', value: '80% Threshold (Four-Fifths Rule)', fill: '#ef4444', fontSize: 12 }} />
                <Bar dataKey="selectionRate" radius={[4, 4, 0, 0]}>
                  {
                    fairnessMetrics.map((entry, index) => (
                      <cell key={`cell-${index}`} fill={entry.selectionRate < 36 ? '#ef4444' : '#6366f1'} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="glass-panel stat-card">
          <div className="stat-icon bg-primary-light">
            <Activity className="text-primary" size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">System Health</span>
            <span className="stat-value">98.5%</span>
          </div>
        </div>

        <div className="glass-panel stat-card border-danger">
          <div className="stat-icon bg-danger-light alert-pulse">
            <ShieldAlert className="text-danger" size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Active Alerts</span>
            <span className="stat-value text-danger">1</span>
          </div>
        </div>

        {/* Audit Logs */}
        <div className="glass-panel col-span-2 logs-container">
          <h2>Compliance & Action Logs</h2>
          <div className="logs-list">
            {auditLogs.map((log, index) => (
              <div key={index} className="log-item">
                <span className="log-time">{log.time}</span>
                <span className="log-action">{log.action}</span>
                <span className={`badge badge-${log.status.toLowerCase() === 'warning' ? 'danger' : log.status.toLowerCase() === 'info' ? 'primary' : 'success'}`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditDashboard;
