import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, Clock, Briefcase, ChevronRight } from 'lucide-react';
import { mockJobs } from '../services/mockData';
import './CandidateInterface.css';

const CandidateInterface = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState('pending'); // pending, uploaded, screened

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) processFile(droppedFile);
  };

  const processFile = (file) => {
    setFile(file);
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setStatus('uploaded');
    }, 1500);
  };

  const resetUpload = () => {
    setFile(null);
    setStatus('pending');
  };

  const steps = [
    { id: 1, label: 'Applied', state: status !== 'pending' ? 'completed' : 'active' },
    { id: 2, label: 'AI Screening', state: status === 'uploaded' ? 'active' : 'pending' },
    { id: 3, label: 'Interview', state: 'pending' },
    { id: 4, label: 'Decision', state: 'pending' }
  ];

  return (
    <div className="animate-slide-in">
      <h1 className="page-title">Candidate Portal</h1>
      <p className="page-subtitle">Track your application status and manage documents.</p>

      <div className="candidate-layout">
        <div className="glass-panel section-panel">
          <h2>Application Status</h2>
          
          <div className="status-tracker">
            {steps.map((step, index) => (
              <div key={step.id} className={`tracker-step ${step.state}`}>
                <div className="step-icon">
                  {step.state === 'completed' ? <CheckCircle size={20} /> : 
                   step.state === 'active' ? <Clock size={20} className="pulse" /> : 
                   <span>{step.id}</span>}
                </div>
                <div className="step-content">
                  <span className="step-label">{step.label}</span>
                  {step.state === 'active' && <span className="step-desc">In Progress</span>}
                </div>
                {index < steps.length - 1 && <div className="step-connector"></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="main-interaction-area">
          <div className="glass-panel section-panel mb-4">
            <h2>Resume Upload</h2>
            <p className="text-muted mb-4">Upload your latest resume (PDF or DOCX). Our AI will automatically parse and sanitize it for a fair review process.</p>
            
            <div 
              className={`upload-zone ${file ? 'has-file' : ''} ${status === 'uploaded' ? 'compact' : ''}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              {uploading ? (
                <div className="uploading-state">
                  <div className="spinner"></div>
                  <p>Securely analyzing document...</p>
                </div>
              ) : file && status === 'uploaded' ? (
                <div className="file-success flex-between w-100">
                  <div className="file-info flex-center" style={{gap: '12px'}}>
                    <FileText size={32} className="text-primary" />
                    <div style={{textAlign: 'left'}}>
                      <p className="filename m-0">{file.name}</p>
                      <p className="text-success m-0" style={{fontSize: '0.85rem'}}><CheckCircle size={14} className="inline" /> Parsed & Sanitized</p>
                    </div>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={resetUpload}>
                    Update Resume
                  </button>
                </div>
              ) : (
                <div className="upload-prompt">
                  <UploadCloud size={48} className="text-muted mb-4" />
                  <p>Drag and drop your resume here, or</p>
                  <label className="btn btn-primary mt-4">
                    Browse Files
                    <input 
                      type="file" 
                      hidden 
                      accept=".pdf,.doc,.docx" 
                      onChange={(e) => e.target.files[0] && processFile(e.target.files[0])}
                    />
                  </label>
                </div>
              )}
            </div>
          </div>

          {status === 'uploaded' && (
            <div className="glass-panel section-panel animate-slide-in">
              <div className="flex-between mb-4">
                <h2><Briefcase className="inline text-secondary" size={22} style={{marginRight: '8px'}} /> Recommended Roles</h2>
                <span className="badge badge-success">AI Matched</span>
              </div>
              <p className="text-muted mb-4">Based on your parsed skills, we found these high-match opportunities.</p>
              
              <div className="job-list">
                {mockJobs.map(job => (
                  <div key={job.id} className="job-card">
                    <div className="job-card-header">
                      <div>
                        <h3>{job.title}</h3>
                        <p className="text-muted" style={{fontSize: '0.85rem'}}>{job.department}</p>
                      </div>
                      <div className="match-score">
                        <span className="score-value">{job.match}%</span>
                        <span className="score-label">Match</span>
                      </div>
                    </div>
                    <div className="tags mt-2">
                      {job.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                    <button className="btn btn-primary mt-4 w-100 flex-between">
                      Apply Now <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateInterface;
