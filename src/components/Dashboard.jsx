import React, { useState } from 'react';
import { 
  Award, 
  BookOpen, 
  ChevronRight, 
  HelpCircle, 
  TrendingUp, 
  FileText, 
  ThumbsUp, 
  ThumbsDown,
  AlertTriangle,
  Sparkles,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { AVAILABLE_ROLES } from '../data/rolesData';
import { 
  calculateSuitability, 
  generateAtsScore, 
  calculateOpportunityReadiness, 
  getResumeImpactLevel 
} from '../utils/careerEngine';

export default function Dashboard({ 
  profile, 
  selectedRole, 
  onChangeRole, 
  jdText, 
  onChangeJdText, 
  jdKeywords,
  setActiveTab 
}) {
  const [showJdPanel, setShowJdPanel] = useState(false);
  const [expandedRoleExpl, setExpandedRoleExpl] = useState('QA Engineer');

  // Calculations for currently selected role
  const atsResult = generateAtsScore(profile, selectedRole, jdKeywords);
  const suitabilityResult = calculateSuitability(profile, selectedRole, jdKeywords);
  const readinessResult = calculateOpportunityReadiness(profile, atsResult.score, suitabilityResult.score);
  const impact = getResumeImpactLevel(atsResult.score, 85, suitabilityResult.score);

  // Calculate suitability for all other roles to list in the dashboard
  const allRoleScores = AVAILABLE_ROLES.map(role => {
    const res = calculateSuitability(profile, role, jdKeywords);
    return {
      role,
      score: res.score,
      strengths: res.strengths,
      weaknesses: res.weaknesses,
      explanations: res.explanations
    };
  }).sort((a, b) => b.score - a.score);

  return (
    <div className="fade-in">
      {/* Dashboard Top Header */}
      <div className="dashboard-header">
        <div className="welcome-widget">
          <h1>Welcome to CareerTailor AI</h1>
          <p>Optimize your master profile once. Automatically build high-yield portfolios and resumes for target roles.</p>
        </div>
        
        {/* Role Selector Card */}
        <div className="glass-card" style={{ padding: '0.75rem 1.5rem', width: '320px' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Selected Target Role</label>
          <select 
            className="form-input" 
            value={selectedRole}
            onChange={(e) => onChangeRole(e.target.value)}
            style={{ marginTop: '0.25rem', background: 'var(--bg-primary)' }}
          >
            {AVAILABLE_ROLES.map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>
      </div>

      {/* JD Support Toggle and Text Input */}
      <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontWeight: 600 }}>Do you want to paste a Job Description?</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Using JD details aligns ATS keywords and improves resume score by up to 15%.</p>
          </div>
          <button 
            onClick={() => setShowJdPanel(!showJdPanel)}
            className="btn btn-secondary btn-small"
            style={{ borderColor: showJdPanel ? 'var(--color-brand)' : 'var(--border-color)' }}
          >
            {showJdPanel ? 'Skip / Deactivate' : 'Yes, Paste JD'}
          </button>
        </div>

        {showJdPanel && (
          <div className="jd-panel fade-in" style={{ marginTop: '1.25rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Paste target Job Description text below:</label>
            <textarea 
              className="form-input" 
              rows="5"
              value={jdText}
              onChange={(e) => onChangeJdText(e.target.value)}
              placeholder="e.g. We are seeking a QA Engineer with 0-2 years of experience. Must have experience with Selenium, Cypress, Postman, manual testing, regression testing, and logging defects in JIRA..."
              style={{ marginTop: '0.5rem', background: 'var(--bg-primary)' }}
            />
            {jdKeywords.length > 0 && (
              <div style={{ marginTop: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Extracted JD Keywords: </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.25rem' }}>
                  {jdKeywords.map(kw => (
                    <span key={kw} className="badge badge-low" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#a5b4fc' }}>{kw}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        
        {/* Opportunity Readiness Score */}
        <div className="col-4 glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 className="glass-card-title">
            <Award size={18} color="var(--color-brand)" />
            Opportunity Readiness
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '1.5rem 0' }}>
            <div className="circular-progress" style={{ width: '120px', height: '120px' }}>
              <svg>
                <circle className="bg" cx="60" cy="60" r="50" />
                <circle 
                  className="fg" 
                  cx="60" 
                  cy="60" 
                  r="50" 
                  style={{
                    strokeDasharray: 314,
                    strokeDashoffset: 314 - (314 * readinessResult.score) / 100,
                    stroke: 'url(#brandGrad)'
                  }}
                />
                <defs>
                  <linearGradient id="brandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="progress-value" style={{ fontSize: '1.6rem' }}>{readinessResult.score}%</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: '1' }}>
            <div>
              <div className="progress-bar-header">
                <span>Skills Inventory</span>
                <span>{readinessResult.breakdown.skills}%</span>
              </div>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${readinessResult.breakdown.skills}%`, background: 'var(--color-brand)' }}></div>
              </div>
            </div>
            <div>
              <div className="progress-bar-header">
                <span>Projects Coverage</span>
                <span>{readinessResult.breakdown.projects}%</span>
              </div>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${readinessResult.breakdown.projects}%`, background: 'var(--color-info)' }}></div>
              </div>
            </div>
            <div>
              <div className="progress-bar-header">
                <span>Experience Score</span>
                <span>{readinessResult.breakdown.experience}%</span>
              </div>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${readinessResult.breakdown.experience}%`, background: 'var(--color-success)' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Readiness Strengths & Weaknesses */}
        <div className="col-8 glass-card" style={{ display: 'flex', flexDirection: 'column', justifyBetween: 'stretch' }}>
          <h3 className="glass-card-title">
            <TrendingUp size={18} color="var(--color-success)" />
            Career Strengths & Weaknesses
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', flex: '1' }}>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-success)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Primary Strengths</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {readinessResult.strengths.map((str, idx) => (
                  <div key={idx} className="checklist-item">
                    <ThumbsUp size={14} color="var(--color-success)" style={{ marginTop: '0.15rem' }} />
                    <span style={{ fontSize: '0.85rem' }}>{str}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-danger)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Areas to Optimize</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {readinessResult.weaknesses.map((weak, idx) => (
                  <div key={idx} className="checklist-item">
                    <AlertTriangle size={14} color="var(--color-danger)" style={{ marginTop: '0.15rem' }} />
                    <span style={{ fontSize: '0.85rem' }}>{weak}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <button className="btn btn-secondary btn-small" onClick={() => setActiveTab('profile')}>
              Edit Master Profile
            </button>
            <button className="btn btn-primary btn-small" onClick={() => setActiveTab('optimization')}>
              <Sparkles size={14} /> Optimize Target Resume
            </button>
          </div>
        </div>

        {/* Suitability Engine - Multi-role Analysis */}
        <div className="col-12 glass-card">
          <h3 className="glass-card-title">
            <BookOpen size={18} color="var(--color-info)" />
            Role Suitability Matrix
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            CareerTailor AI processes your Master Profile against various job families dynamically. Expand any role to see detailed suitability explanations and required adjustments.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '2rem' }}>
            {/* Left Column: Progress List of Suitability */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '420px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {allRoleScores.map((item) => (
                <div 
                  key={item.role} 
                  onClick={() => setExpandedRoleExpl(item.role)}
                  style={{ 
                    padding: '0.75rem 1rem', 
                    borderRadius: 'var(--radius-md)', 
                    background: expandedRoleExpl === item.role ? 'var(--border-glow)' : 'rgba(15,23,42,0.2)',
                    border: '1px solid',
                    borderColor: expandedRoleExpl === item.role ? 'var(--color-brand)' : 'var(--border-color)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    <span>{item.role}</span>
                    <span style={{ color: item.score >= 80 ? 'var(--color-success)' : item.score >= 60 ? 'var(--color-warning)' : 'var(--color-danger)' }}>
                      {item.score}% Match
                    </span>
                  </div>
                  <div className="progress-bar-outer" style={{ height: '6px' }}>
                    <div 
                      className="progress-bar-inner" 
                      style={{ 
                        width: `${item.score}%`, 
                        background: item.score >= 80 ? 'var(--color-success)' : item.score >= 60 ? 'var(--color-warning)' : 'var(--color-danger)' 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Explanations Detail Panel */}
            <div style={{ background: 'rgba(15,23,42,0.3)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                Why {expandedRoleExpl} Scored {allRoleScores.find(x => x.role === expandedRoleExpl)?.score}%:
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Positives */}
                <div>
                  <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-success)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Positive Indicators</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {allRoleScores.find(x => x.role === expandedRoleExpl)?.strengths.map((s, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem' }}>
                        <ThumbsUp size={12} color="var(--color-success)" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                        <span>{s}</span>
                      </div>
                    ))}
                    {allRoleScores.find(x => x.role === expandedRoleExpl)?.explanations.filter(e => e.includes('+')).map((e, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem' }}>
                        <ChevronRight size={12} color="var(--text-muted)" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                        <span>{e}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Negatives / Adjustments */}
                <div>
                  <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-danger)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Potential Gaps / Discrepancies</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {allRoleScores.find(x => x.role === expandedRoleExpl)?.weaknesses.map((w, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem' }}>
                        <ThumbsDown size={12} color="var(--color-danger)" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                        <span>{w}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
