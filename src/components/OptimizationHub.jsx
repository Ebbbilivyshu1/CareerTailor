import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  Sparkles, 
  TrendingUp, 
  FileCheck, 
  ArrowRight,
  RefreshCw,
  Plus
} from 'lucide-react';
import { ROLE_METADATA } from '../data/rolesData';
import { 
  generateAtsScore, 
  getAchievementRewrites,
  getResumeImpactLevel
} from '../utils/careerEngine';

export default function OptimizationHub({ 
  profile, 
  selectedRole, 
  jdKeywords, 
  acceptedSkills, 
  onAcceptSkill, 
  onRejectSkill,
  onUpdateProfile 
}) {
  const [rewriteInput, setRewriteInput] = useState('');
  const [selectedSource, setSelectedSource] = useState({ type: '', id: null, index: null });
  const [rewrittenBullets, setRewrittenBullets] = useState([]);
  const [editingRewrite, setEditingRewrite] = useState('');
  const [selectedRewriteIndex, setSelectedRewriteIndex] = useState(null);

  const metadata = ROLE_METADATA[selectedRole];
  const atsResult = generateAtsScore(profile, selectedRole, jdKeywords);
  const impact = getResumeImpactLevel(atsResult.score, 80, atsResult.breakdown.roleAlignment);

  // Get missing skills (Skill Gap Analysis)
  const allRoleSkills = metadata 
    ? [...metadata.requiredSkills, ...metadata.secondarySkills] 
    : [];

  const userSkillsNormalized = profile.skills.map(s => s.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const missingSkills = allRoleSkills.filter(skill => {
    const norm = skill.toLowerCase().replace(/[^a-z0-9]/g, '');
    return !userSkillsNormalized.includes(norm) && !acceptedSkills.includes(skill);
  });

  // Load a text bullet from user's current achievements or projects to rewrite
  const loadBulletToRewrite = (text, type, id, index = null) => {
    setRewriteInput(text);
    setSelectedSource({ type, id, index });
    setRewrittenBullets([]);
    setSelectedRewriteIndex(null);
    setEditingRewrite('');
  };

  const handleGenerateRewrites = () => {
    if (!rewriteInput.trim()) return;
    const suggestions = getAchievementRewrites(rewriteInput, selectedRole);
    setRewrittenBullets(suggestions);
    setSelectedRewriteIndex(0);
    setEditingRewrite(suggestions[0]);
  };

  const handleAcceptRewrite = () => {
    if (!editingRewrite.trim()) return;

    if (selectedSource.type === 'achievement') {
      const updatedAchs = profile.achievements.map(ach => 
        ach.id === selectedSource.id ? { ...ach, content: editingRewrite } : ach
      );
      onUpdateProfile({ ...profile, achievements: updatedAchs });
    } else if (selectedSource.type === 'project') {
      const updatedProjects = profile.projects.map(proj => 
        proj.id === selectedSource.id ? { ...proj, description: editingRewrite } : proj
      );
      onUpdateProfile({ ...profile, projects: updatedProjects });
    } else if (selectedSource.type === 'internship') {
      const updatedInterns = profile.internships.map(intern => 
        intern.id === selectedSource.id ? { ...intern, description: editingRewrite } : intern
      );
      onUpdateProfile({ ...profile, internships: updatedInterns });
    }

    // Reset rewriter
    setRewriteInput('');
    setSelectedSource({ type: '', id: null, index: null });
    setRewrittenBullets([]);
    setEditingRewrite('');
    setSelectedRewriteIndex(null);
    alert('Statement successfully optimized and saved to Master Profile!');
  };

  return (
    <div className="fade-in">
      <div className="welcome-widget">
        <h1>AI Optimization Hub</h1>
        <p>Enhance your career competitiveness for <strong>{selectedRole}</strong>. Tailor resume content, address skill gaps, and maximize ATS score.</p>
      </div>

      <div className="dashboard-grid">
        
        {/* ATS Score & Resume Impact */}
        <div className="col-4 glass-card" style={{ display: 'flex', flexDirection: 'column', justifyBetween: 'center' }}>
          <h3 className="glass-card-title">
            <FileCheck size={18} color="var(--color-brand)" />
            ATS Optimization Score
          </h3>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0' }}>
            <div className="circular-progress" style={{ width: '130px', height: '130px' }}>
              <svg>
                <circle className="bg" cx="65" cy="65" r="55" />
                <circle 
                  className="fg" 
                  cx="65" 
                  cy="65" 
                  r="55" 
                  style={{
                    strokeDasharray: 346,
                    strokeDashoffset: 346 - (346 * atsResult.score) / 100,
                    stroke: atsResult.score >= 80 ? 'var(--color-success)' : atsResult.score >= 60 ? 'var(--color-warning)' : 'var(--color-danger)'
                  }}
                />
              </svg>
              <div className="progress-value" style={{ fontSize: '1.8rem' }}>{atsResult.score}</div>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Resume Impact Status:</p>
            <div 
              style={{ 
                display: 'inline-block', 
                padding: '0.25rem 1rem', 
                borderRadius: '50px', 
                backgroundColor: impact.color + '22',
                color: impact.color, 
                fontWeight: 700, 
                fontSize: '0.9rem',
                marginTop: '0.25rem'
              }}
            >
              {impact.level}
            </div>
          </div>

          <div className="impact-meter" style={{ height: '10px', margin: '1.25rem 0 0.5rem 0' }}>
            <div className="impact-meter-pin" style={{ left: `${atsResult.score}%`, width: '10px', height: '22px', top: '-6px' }} />
          </div>
          <div className="impact-meter-labels">
            <span>Weak</span>
            <span>Average</span>
            <span>Strong</span>
            <span>Excellent</span>
          </div>
        </div>

        {/* ATS Score Factor Breakdown */}
        <div className="col-8 glass-card">
          <h3 className="glass-card-title">ATS Metric Analysis</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem 2rem' }}>
            <div>
              <div className="progress-bar-header">
                <span>Core Skill Coverage</span>
                <span>{atsResult.breakdown.skills}%</span>
              </div>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsResult.breakdown.skills}%`, background: 'var(--color-brand)' }}></div>
              </div>
            </div>
            <div>
              <div className="progress-bar-header">
                <span>Target Role Alignment</span>
                <span>{atsResult.breakdown.roleAlignment}%</span>
              </div>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsResult.breakdown.roleAlignment}%`, background: 'var(--color-success)' }}></div>
              </div>
            </div>
            <div>
              <div className="progress-bar-header">
                <span>Description Keyword Density</span>
                <span>{atsResult.breakdown.keywords}%</span>
              </div>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsResult.breakdown.keywords}%`, background: 'var(--color-info)' }}></div>
              </div>
            </div>
            <div>
              <div className="progress-bar-header">
                <span>Portfolio Completeness</span>
                <span>{atsResult.breakdown.formatting}%</span>
              </div>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsResult.breakdown.formatting}%`, background: 'var(--color-warning)' }}></div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', background: 'rgba(0,0,0,0.15)', padding: '1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-brand)' }}>
            <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>How to optimize this score:</p>
            <div style={{ maxHeight: '120px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {atsResult.suggestions.map((s, index) => (
                <div key={index} className="checklist-item">
                  <ArrowRight size={14} color="var(--color-brand)" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skill Gap Analysis */}
        <div className="col-12 glass-card">
          <h3 className="glass-card-title">
            <TrendingUp size={18} color="var(--color-info)" />
            Skill Gap Analysis (Current vs Market Demand)
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            The following skills are standard market requirements for a <strong>{selectedRole}</strong> but are missing from your master profile. Review suggestions and add them if you have equivalent competence.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {missingSkills.length === 0 ? (
              <div style={{ color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.5rem', background: 'var(--color-success-bg)', borderRadius: 'var(--radius-md)' }}>
                <CheckCircle size={16} />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Zero skill gaps detected! Your technical profile completely satisfies industry requirements.</span>
              </div>
            ) : (
              missingSkills.map((skill) => (
                <div 
                  key={skill} 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'rgba(15, 23, 42, 0.5)',
                    border: '1px solid var(--border-color)',
                    padding: '0.4rem 0.8rem',
                    borderRadius: 'var(--radius-md)'
                  }}
                >
                  <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{skill}</span>
                  <button 
                    onClick={() => onAcceptSkill(skill)}
                    className="btn btn-secondary btn-small" 
                    style={{ padding: '0.2rem', background: 'var(--color-success-bg)', borderColor: 'rgba(16,185,129,0.3)', color: 'var(--color-success)' }}
                    title="Accept Skill suggestion"
                  >
                    <CheckCircle size={12} />
                  </button>
                  <button 
                    onClick={() => onRejectSkill(skill)}
                    className="btn btn-secondary btn-small" 
                    style={{ padding: '0.2rem', background: 'var(--color-danger-bg)', borderColor: 'rgba(244,63,94,0.3)', color: 'var(--color-danger)' }}
                    title="Ignore suggestion"
                  >
                    <XCircle size={12} />
                  </button>
                </div>
              ))
            )}
          </div>

          {acceptedSkills.length > 0 && (
            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Accepted Recommendations (will appear in a "Recommended Skills" section on resumes):</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {acceptedSkills.map((skill) => (
                  <span 
                    key={skill} 
                    className="badge badge-high" 
                    style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                  >
                    {skill} (Recommended)
                    <XCircle 
                      size={12} 
                      style={{ cursor: 'pointer', opacity: 0.8 }} 
                      onClick={() => onRejectSkill(skill)} 
                    />
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Achievement Rewriter */}
        <div className="col-12 glass-card">
          <h3 className="glass-card-title">
            <Sparkles size={18} color="var(--color-warning)" />
            Resume Bullet Point / Achievement Rewriter
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Transform weak statements like <em>"worked on website"</em> into high-impact, metrics-driven professional bullet points. Load an existing item from your profile below or paste a custom phrase.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '1.5rem' }}>
            
            {/* Left: Loadable statements list */}
            <div style={{ borderRight: '1px solid var(--border-color)', paddingRight: '1rem', maxHeight: '420px', overflowY: 'auto' }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Click a statement to optimize:</p>
              
              {/* Projects Descriptions */}
              {profile.projects.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-brand)' }}>Project Descriptions</p>
                  {profile.projects.map((proj) => (
                    <div 
                      key={proj.id} 
                      onClick={() => loadBulletToRewrite(proj.description, 'project', proj.id)}
                      style={{ 
                        padding: '0.4rem', 
                        fontSize: '0.8rem', 
                        cursor: 'pointer', 
                        borderBottom: '1px solid rgba(255,255,255,0.03)', 
                        color: selectedSource.id === proj.id ? 'white' : 'var(--text-secondary)',
                        background: selectedSource.id === proj.id ? 'var(--border-glow)' : 'transparent',
                        borderRadius: '4px'
                      }}
                    >
                      <strong>{proj.title}</strong>: {proj.description.slice(0, 75)}...
                    </div>
                  ))}
                </div>
              )}

              {/* Internships Descriptions */}
              {profile.internships.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-info)' }}>Internships Descriptions</p>
                  {profile.internships.map((i) => (
                    <div 
                      key={i.id} 
                      onClick={() => loadBulletToRewrite(i.description, 'internship', i.id)}
                      style={{ 
                        padding: '0.4rem', 
                        fontSize: '0.8rem', 
                        cursor: 'pointer', 
                        borderBottom: '1px solid rgba(255,255,255,0.03)', 
                        color: selectedSource.id === i.id ? 'white' : 'var(--text-secondary)',
                        background: selectedSource.id === i.id ? 'var(--border-glow)' : 'transparent',
                        borderRadius: '4px'
                      }}
                    >
                      <strong>{i.role} at {i.company}</strong>: {i.description.slice(0, 75)}...
                    </div>
                  ))}
                </div>
              )}

              {/* Achievements list */}
              {profile.achievements.length > 0 && (
                <div>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-success)' }}>General Achievements</p>
                  {profile.achievements.map((ach) => (
                    <div 
                      key={ach.id} 
                      onClick={() => loadBulletToRewrite(ach.content, 'achievement', ach.id)}
                      style={{ 
                        padding: '0.4rem', 
                        fontSize: '0.8rem', 
                        cursor: 'pointer', 
                        borderBottom: '1px solid rgba(255,255,255,0.03)', 
                        color: selectedSource.id === ach.id ? 'white' : 'var(--text-secondary)',
                        background: selectedSource.id === ach.id ? 'var(--border-glow)' : 'transparent',
                        borderRadius: '4px'
                      }}
                    >
                      • {ach.content.slice(0, 75)}...
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Rewriter Sandbox */}
            <div>
              <div className="form-group">
                <label>Input Bullet / Achievement Statement</label>
                <textarea 
                  className="form-input" 
                  rows="3" 
                  value={rewriteInput}
                  onChange={(e) => setRewriteInput(e.target.value)}
                  placeholder="Enter a description e.g., 'worked on testing website'"
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <button 
                  onClick={handleGenerateRewrites} 
                  className="btn btn-primary"
                  disabled={!rewriteInput.trim()}
                >
                  <RefreshCw size={16} /> Generate AI Suggestions
                </button>
              </div>

              {rewrittenBullets.length > 0 && (
                <div className="fade-in">
                  <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>AI Suggested Optimizations (Select one to load/edit):</p>
                  <div className="rewrite-options">
                    {rewrittenBullets.map((suggestion, index) => (
                      <button 
                        key={index} 
                        className={`rewrite-option ${selectedRewriteIndex === index ? 'active' : ''}`}
                        onClick={() => { setSelectedRewriteIndex(index); setEditingRewrite(suggestion); }}
                        style={{
                          borderColor: selectedRewriteIndex === index ? 'var(--color-brand)' : 'var(--border-color)',
                          background: selectedRewriteIndex === index ? 'rgba(99,102,241,0.08)' : 'rgba(15, 23, 42, 0.4)',
                          color: 'white'
                        }}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>

                  <div className="form-group" style={{ marginTop: '1.5rem' }}>
                    <label>Selected Statement Sandbox (Edit before saving if desired)</label>
                    <textarea 
                      className="form-input" 
                      rows="3" 
                      value={editingRewrite}
                      onChange={(e) => setEditingRewrite(e.target.value)}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <button 
                      onClick={() => { setRewrittenBullets([]); setEditingRewrite(''); setSelectedRewriteIndex(null); }}
                      className="btn btn-secondary"
                    >
                      Reject
                    </button>
                    <button 
                      onClick={handleAcceptRewrite}
                      className="btn btn-primary"
                      disabled={!selectedSource.id}
                      title={selectedSource.id ? "Overwrite in profile" : "Select an achievement from the left list first"}
                    >
                      Accept & Overwrite Profile
                    </button>
                  </div>
                  {!selectedSource.id && (
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-warning)', textAlign: 'right', marginTop: '0.35rem' }}>
                      * Note: To overwrite directly, select a project/achievement from the left sidebar before optimizing.
                    </p>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
