import React, { useState, useEffect } from 'react';
import { Shield, RefreshCw, Cpu, CheckCircle } from 'lucide-react';
import './AIEngine.css';

const AIEngine = () => {
  const [isSanitizing, setIsSanitizing] = useState(false);
  const [sanitized, setSanitized] = useState(false);
  
  const [isBalancing, setIsBalancing] = useState(false);
  const [balanceProgress, setBalanceProgress] = useState(0);

  const runSanitizer = () => {
    setIsSanitizing(true);
    setSanitized(false);
    setTimeout(() => {
      setIsSanitizing(false);
      setSanitized(true);
    }, 2000);
  };

  const runBalancer = () => {
    setIsBalancing(true);
    setBalanceProgress(0);
  };

  useEffect(() => {
    if (isBalancing && balanceProgress < 100) {
      const timer = setTimeout(() => {
        setBalanceProgress(prev => Math.min(prev + 10, 100));
      }, 300);
      return () => clearTimeout(timer);
    } else if (balanceProgress === 100) {
      setTimeout(() => setIsBalancing(false), 1000);
    }
  }, [isBalancing, balanceProgress]);

  return (
    <div className="animate-slide-in">
      <h1 className="page-title">Processing Layer</h1>
      <p className="page-subtitle">Inside the black box: AI operations, debiasing, and explainability.</p>

      <div className="engine-grid">
        {/* Sanitizer */}
        <div className="glass-panel engine-module">
          <div className="module-header">
            <h3><Shield className="text-primary inline" size={20} /> Sanitizer API</h3>
            <button className="btn btn-primary btn-sm" onClick={runSanitizer} disabled={isSanitizing}>
              {isSanitizing ? 'Sanitizing...' : 'Run Sanitizer'}
            </button>
          </div>
          <p className="text-muted mb-4">Removes PII, gender, and socio-economic indicators from resumes.</p>
          
          <div className="before-after-grid">
            <div className="text-box">
              <h4>Before (Raw Data)</h4>
              <p className="raw-text">
                John Doe<br/>
                Beverly Hills, CA 90210<br/>
                Captain of the Men's Rowing Team<br/>
                Experience: 5 years at TechCorp
              </p>
            </div>
            <div className="text-box after">
              <h4>After (Sanitized)</h4>
              {isSanitizing ? (
                <div className="skeleton-loader"></div>
              ) : sanitized ? (
                <p className="clean-text">
                  [REDACTED]<br/>
                  [REDACTED_LOCATION]<br/>
                  Captain of the [REDACTED_GENDER] Rowing Team<br/>
                  Experience: 5 years at TechCorp
                </p>
              ) : (
                <p className="text-muted">Awaiting processing...</p>
              )}
            </div>
          </div>
        </div>

        {/* SMOTE Balancer */}
        <div className="glass-panel engine-module">
          <div className="module-header">
            <h3><RefreshCw className="text-secondary inline" size={20} /> SMOTE Balancer</h3>
            <button className="btn btn-secondary btn-sm" onClick={runBalancer} disabled={isBalancing}>
              Trigger Rebalance
            </button>
          </div>
          <p className="text-muted mb-4">Generates synthetic profiles for under-represented groups to prevent bias.</p>
          
          <div className="progress-container">
            <div className="progress-info">
              <span>Generating synthetic vectors...</span>
              <span>{balanceProgress}%</span>
            </div>
            <div className="progress-bar-bg">
              <div 
                className={`progress-bar-fill ${balanceProgress === 100 ? 'complete' : ''}`}
                style={{ width: `${balanceProgress}%` }}
              ></div>
            </div>
          </div>
          
          {balanceProgress === 100 && (
            <div className="success-msg mt-4 text-success">
              <CheckCircle size={16} className="inline" /> Dataset rebalanced successfully. +50 synthetic profiles added.
            </div>
          )}
        </div>

        {/* Adversarial Trainer */}
        <div className="glass-panel engine-module col-span-2">
          <div className="module-header">
            <h3><RefreshCw className="text-warning inline" size={20} /> Adversarial Debiasing</h3>
            <div className="badge badge-warning">Training Active</div>
          </div>
          <p className="text-muted mb-4">Two AI models competing: The <strong>Predictor</strong> tries to find the best candidate, while the <strong>Detective</strong> tries to guess their demographic. If the Detective succeeds, the Predictor is penalized.</p>
          
          <div className="adversarial-arena">
            <div className="ai-model predictor-model">
              <h4>Model A: Predictor</h4>
              <p className="goal">Goal: Optimize Hire Quality</p>
              <div className="stat">Accuracy: <span className="text-success">94%</span></div>
            </div>
            
            <div className="vs-badge">VS</div>
            
            <div className="ai-model detective-model">
              <h4>Model B: Detective</h4>
              <p className="goal">Goal: Guess Gender/Race</p>
              <div className="stat">Guess Rate: <span className="text-danger pulse-text">52% (Random)</span></div>
            </div>
          </div>
          <p className="mt-4 text-center text-muted" style={{fontSize: '0.85rem'}}>Status: <Shield className="inline text-accent" size={14}/> Predictor is successfully "Blind". Detective cannot find demographic proxies.</p>
        </div>

        {/* XAI Module */}
        <div className="glass-panel engine-module col-span-2">
          <div className="module-header">
            <h3><Cpu className="text-accent inline" size={20} /> Explainability (LIME XAI)</h3>
          </div>
          <p className="text-muted mb-4">Local Interpretable Model-agnostic Explanations highlight exactly <strong>why</strong> a candidate was ranked highly, eliminating the Black Box.</p>
          
          <div className="xai-breakdown">
            <div className="xai-candidate">
              <h4>Decision: CAND-001 (Selected)</h4>
              <div className="score-lg">92% Match</div>
              <div className="lime-highlighting mt-4">
                <h5>Resume Text Analysis:</h5>
                <p className="text-muted" style={{fontSize: '0.85rem', lineHeight: '1.6'}}>
                  Developed <span className="highlight-positive">scalable microservices</span> using <span className="highlight-positive">Node.js</span> and <span className="highlight-positive">React</span>. 
                  Led a team of 5 <span className="highlight-neutral">engineers</span>. Graduated from <span className="highlight-negative">University</span> in 2018.
                </p>
                <div className="legend mt-2 flex" style={{gap: '10px', fontSize: '0.75rem'}}>
                  <span style={{color: '#10b981'}}>■ High Weight (Skill)</span>
                  <span style={{color: '#94a3b8'}}>■ Neutral (Context)</span>
                  <span style={{color: '#ef4444'}}>■ Dropped (Proxy/Bias)</span>
                </div>
              </div>
            </div>
            
            <div className="xai-factors">
              <div className="factor">
                <div className="factor-label"><span>Technical Skills Match</span> <span>45%</span></div>
                <div className="factor-bar"><div className="fill" style={{width: '90%'}}></div></div>
              </div>
              <div className="factor">
                <div className="factor-label"><span>Experience Relevance</span> <span>35%</span></div>
                <div className="factor-bar"><div className="fill" style={{width: '80%'}}></div></div>
              </div>
              <div className="factor">
                <div className="factor-label"><span>Education Weight</span> <span>20%</span></div>
                <div className="factor-bar"><div className="fill" style={{width: '70%'}}></div></div>
              </div>
              <div className="factor mt-4">
                <div className="factor-label text-muted"><span>Demographic Bias Weight</span> <span>0%</span></div>
                <div className="factor-bar"><div className="fill bg-muted" style={{width: '0%'}}></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIEngine;
