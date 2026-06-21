import React, { useState } from 'react';
import { Layers, CheckCircle2, AlertTriangle, Trophy, AlertCircle } from 'lucide-react';
import { AVAILABLE_ROLES } from '../data/rolesData';
import { generateAtsScore } from '../utils/careerEngine';

export default function ComparisonHub({ profile, jdKeywords }) {
  const [roleA, setRoleA] = useState('QA Engineer');
  const [roleB, setRoleB] = useState('Full Stack Developer');

  const atsA = generateAtsScore(profile, roleA, jdKeywords);
  const atsB = generateAtsScore(profile, roleB, jdKeywords);

  // Compare results
  const scoreA = atsA.score;
  const scoreB = atsB.score;
  
  let winner = '';
  if (scoreA > scoreB) winner = 'A';
  else if (scoreB > scoreA) winner = 'B';
  else winner = 'Tie';

  return (
    <div className="fade-in">
      <div className="welcome-widget">
        <h1>Resume Version Comparison</h1>
        <p>Compare how your master profile optimizes for different target roles. Identify which version is strongest for your application strategy.</p>
      </div>

      <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
        <h3 className="glass-card-title">
          <Layers size={18} color="var(--color-brand)" />
          Select Roles to Compare
        </h3>
        <div className="form-row">
          <div className="form-group">
            <label>Resume Version A</label>
            <select 
              className="form-input" 
              value={roleA} 
              onChange={(e) => setRoleA(e.target.value)}
            >
              {AVAILABLE_ROLES.filter(r => r !== roleB).map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Resume Version B</label>
            <select 
              className="form-input" 
              value={roleB} 
              onChange={(e) => setRoleB(e.target.value)}
            >
              {AVAILABLE_ROLES.filter(r => r !== roleA).map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="comparison-grid">
        {/* Version A Card */}
        <div className={`glass-card comparison-card ${winner === 'A' ? 'winner' : ''}`}>
          {winner === 'A' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-success)', fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.9rem' }}>
              <Trophy size={16} /> Strongest Version Recommended
            </div>
          )}
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Version A: {roleA}</h2>
          
          <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="circular-progress" style={{ width: '80px', height: '80px' }}>
              <svg>
                <circle className="bg" cx="40" cy="40" r="32" />
                <circle 
                  className="fg" 
                  cx="40" 
                  cy="40" 
                  r="32" 
                  style={{
                    strokeDasharray: 201,
                    strokeDashoffset: 201 - (201 * scoreA) / 100,
                    stroke: scoreA >= 80 ? 'var(--color-success)' : 'var(--color-warning)'
                  }}
                />
              </svg>
              <div className="progress-value" style={{ fontSize: '1.1rem' }}>{scoreA}</div>
            </div>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ATS Compatibility</p>
              <p style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                {scoreA >= 80 ? 'High Compliance' : scoreA >= 60 ? 'Moderate Compliance' : 'Low Compliance'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Skills Match Rate</p>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsA.breakdown.skills}%`, background: 'var(--color-brand)' }}></div>
              </div>
            </div>
            
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Keyword Density</p>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsA.breakdown.keywords}%`, background: 'var(--color-info)' }}></div>
              </div>
            </div>

            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Role Alignment Relevance</p>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsA.breakdown.roleAlignment}%`, background: 'var(--color-success)' }}></div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Key Keywords Detected:</p>
            <p style={{ fontSize: '0.8rem', color: 'white', marginTop: '0.25rem' }}>
              {atsA.breakdown.keywords >= 60 ? 'Optimal density. Focus verbs and core tech labels matches industry queries.' : 'Few industry standard terms found. Recommend loading rewriter.'}
            </p>
          </div>
        </div>

        {/* Version B Card */}
        <div className={`glass-card comparison-card ${winner === 'B' ? 'winner' : ''}`}>
          {winner === 'B' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-success)', fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.9rem' }}>
              <Trophy size={16} /> Strongest Version Recommended
            </div>
          )}
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Version B: {roleB}</h2>

          <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="circular-progress" style={{ width: '80px', height: '80px' }}>
              <svg>
                <circle className="bg" cx="40" cy="40" r="32" />
                <circle 
                  className="fg" 
                  cx="40" 
                  cy="40" 
                  r="32" 
                  style={{
                    strokeDasharray: 201,
                    strokeDashoffset: 201 - (201 * scoreB) / 100,
                    stroke: scoreB >= 80 ? 'var(--color-success)' : 'var(--color-warning)'
                  }}
                />
              </svg>
              <div className="progress-value" style={{ fontSize: '1.1rem' }}>{scoreB}</div>
            </div>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ATS Compatibility</p>
              <p style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                {scoreB >= 80 ? 'High Compliance' : scoreB >= 60 ? 'Moderate Compliance' : 'Low Compliance'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Skills Match Rate</p>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsB.breakdown.skills}%`, background: 'var(--color-brand)' }}></div>
              </div>
            </div>

            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Keyword Density</p>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsB.breakdown.keywords}%`, background: 'var(--color-info)' }}></div>
              </div>
            </div>

            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Role Alignment Relevance</p>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${atsB.breakdown.roleAlignment}%`, background: 'var(--color-success)' }}></div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Key Keywords Detected:</p>
            <p style={{ fontSize: '0.8rem', color: 'white', marginTop: '0.25rem' }}>
              {atsB.breakdown.keywords >= 60 ? 'Optimal density. Focus verbs and core tech labels matches industry queries.' : 'Few industry standard terms found. Recommend loading rewriter.'}
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Analytical Summary */}
      <div className="glass-card" style={{ marginTop: '1.5rem' }}>
        <h3 className="glass-card-title">
          <AlertCircle size={18} color="var(--color-info)" />
          Analytical Suitability Summary
        </h3>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
              <th style={{ textAlign: 'left', padding: '0.75rem 0' }}>Metric Factor</th>
              <th style={{ textAlign: 'center', padding: '0.75rem 0' }}>{roleA}</th>
              <th style={{ textAlign: 'center', padding: '0.75rem 0' }}>{roleB}</th>
              <th style={{ textAlign: 'right', padding: '0.75rem 0' }}>Variance</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
              <td style={{ padding: '0.75rem 0', fontWeight: 500 }}>Overall ATS Score</td>
              <td style={{ textAlign: 'center', padding: '0.75rem 0', color: scoreA > scoreB ? 'var(--color-success)' : 'white' }}>{scoreA}/100</td>
              <td style={{ textAlign: 'center', padding: '0.75rem 0', color: scoreB > scoreA ? 'var(--color-success)' : 'white' }}>{scoreB}/100</td>
              <td style={{ textAlign: 'right', padding: '0.75rem 0', fontWeight: 'bold', color: scoreA === scoreB ? 'white' : 'var(--color-info)' }}>
                {Math.abs(scoreA - scoreB)} points
              </td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
              <td style={{ padding: '0.75rem 0', fontWeight: 500 }}>Technical Skills Fit</td>
              <td style={{ textAlign: 'center', padding: '0.75rem 0' }}>{atsA.breakdown.skills}%</td>
              <td style={{ textAlign: 'center', padding: '0.75rem 0' }}>{atsB.breakdown.skills}%</td>
              <td style={{ textAlign: 'right', padding: '0.75rem 0' }}>{Math.abs(atsA.breakdown.skills - atsB.breakdown.skills)}%</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
              <td style={{ padding: '0.75rem 0', fontWeight: 500 }}>Keyword Densities</td>
              <td style={{ textAlign: 'center', padding: '0.75rem 0' }}>{atsA.breakdown.keywords}%</td>
              <td style={{ textAlign: 'center', padding: '0.75rem 0' }}>{atsB.breakdown.keywords}%</td>
              <td style={{ textAlign: 'right', padding: '0.75rem 0' }}>{Math.abs(atsA.breakdown.keywords - atsB.breakdown.keywords)}%</td>
            </tr>
            <tr>
              <td style={{ padding: '0.75rem 0', fontWeight: 500 }}>Role Relevance Factor</td>
              <td style={{ textAlign: 'center', padding: '0.75rem 0' }}>{atsA.breakdown.roleAlignment}%</td>
              <td style={{ textAlign: 'center', padding: '0.75rem 0' }}>{atsB.breakdown.roleAlignment}%</td>
              <td style={{ textAlign: 'right', padding: '0.75rem 0' }}>{Math.abs(atsA.breakdown.roleAlignment - atsB.breakdown.roleAlignment)}%</td>
            </tr>
          </tbody>
        </table>

        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', padding: '0.75rem', background: 'var(--border-glow)', borderRadius: 'var(--radius-md)' }}>
          <CheckCircle2 size={16} color="var(--color-brand)" />
          <span style={{ fontSize: '0.85rem' }}>
            {winner === 'Tie' ? (
              `Both resume versions score equally at ${scoreA}/100. Choose based on your immediate career path interest.`
            ) : (
              `Recommendation: Your profile matches the standards of ${winner === 'A' ? roleA : roleB} better by a margin of ${Math.abs(scoreA - scoreB)} points. You have more relevant projects and keyword counts active for this sector.`
            )}
          </span>
        </div>
      </div>

    </div>
  );
}
