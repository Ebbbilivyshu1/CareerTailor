import React from 'react';
import { TrendingUp, Plus, Calendar, Star, Milestone } from 'lucide-react';

export default function EvolutionTracker({ profile, snapshots, onTakeSnapshot }) {
  // Get active stats
  const currentSkillsCount = profile.skills.length;
  const currentProjectsCount = profile.projects.length;
  const currentCertsCount = profile.certifications.length;
  const currentInternshipsCount = profile.internships.length;

  // Let's get the earliest snapshot to compare long-term growth
  const baseSnapshot = snapshots[0] || {
    date: 'Base Profile',
    skillsCount: currentSkillsCount,
    projectsCount: currentProjectsCount,
    certsCount: currentCertsCount,
    internshipsCount: currentInternshipsCount
  };

  // Compare to the immediately previous snapshot
  const prevSnapshot = snapshots[snapshots.length - 2] || baseSnapshot;

  // Calculate Growth Percentages from base snapshot
  const calculateGrowth = (current, base) => {
    if (base === 0) return current > 0 ? current * 100 : 0;
    return Math.round(((current - base) / base) * 100);
  };

  const skillsGrowth = calculateGrowth(currentSkillsCount, baseSnapshot.skillsCount);
  const projectsGrowth = calculateGrowth(currentProjectsCount, baseSnapshot.projectsCount);
  const certsGrowth = calculateGrowth(currentCertsCount, baseSnapshot.certsCount);
  const internshipsGrowth = calculateGrowth(currentInternshipsCount, baseSnapshot.internshipsCount);

  // Overall Growth
  const baseSum = baseSnapshot.skillsCount + baseSnapshot.projectsCount + baseSnapshot.certsCount + baseSnapshot.internshipsCount;
  const currentSum = currentSkillsCount + currentProjectsCount + currentCertsCount + currentInternshipsCount;
  const overallGrowth = calculateGrowth(currentSum, baseSum);

  return (
    <div className="fade-in">
      <div className="welcome-widget">
        <h1>Profile Evolution Tracker</h1>
        <p>Monitor your technical portfolio growth over time. Watch your qualifications expand as you complete projects and earn credentials.</p>
      </div>

      <div className="dashboard-grid">
        {/* Growth Overview card */}
        <div className="col-4 glass-card" style={{ display: 'flex', flexDirection: 'column', justifyBetween: 'center' }}>
          <h3 className="glass-card-title">
            <TrendingUp size={18} color="var(--color-success)" />
            Overall Growth Rate
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '1.5rem 0' }}>
            <span style={{ fontSize: '3.2rem', fontWeight: 800, background: 'var(--gradient-brand)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              +{overallGrowth}%
            </span>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem', textAlign: 'center' }}>
              Cumulative portfolio expansion since starting your career track.
            </p>
          </div>
          <button onClick={onTakeSnapshot} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={16} /> Take Progress Snapshot
          </button>
        </div>

        {/* Section Metrics comparison cards */}
        <div className="col-8 glass-card">
          <h3 className="glass-card-title">Comparative Performance Growth</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            
            {/* Skills growth */}
            <div style={{ background: 'rgba(15,23,42,0.3)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Technical Skills</span>
                <span style={{ color: 'var(--color-success)', fontWeight: 'bold', fontSize: '0.9rem' }}>+{skillsGrowth}%</span>
              </div>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.25rem 0' }}>{currentSkillsCount} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>vs {baseSnapshot.skillsCount} initially</span></p>
              <div className="progress-bar-outer" style={{ height: '6px' }}>
                <div className="progress-bar-inner" style={{ width: `${Math.min(100, (currentSkillsCount / Math.max(1, currentSkillsCount + baseSnapshot.skillsCount)) * 100)}%`, background: 'var(--color-brand)' }}></div>
              </div>
            </div>

            {/* Projects growth */}
            <div style={{ background: 'rgba(15,23,42,0.3)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Projects Completed</span>
                <span style={{ color: 'var(--color-success)', fontWeight: 'bold', fontSize: '0.9rem' }}>+{projectsGrowth}%</span>
              </div>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.25rem 0' }}>{currentProjectsCount} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>vs {baseSnapshot.projectsCount} initially</span></p>
              <div className="progress-bar-outer" style={{ height: '6px' }}>
                <div className="progress-bar-inner" style={{ width: `${Math.min(100, (currentProjectsCount / Math.max(1, currentProjectsCount + baseSnapshot.projectsCount)) * 100)}%`, background: 'var(--color-info)' }}></div>
              </div>
            </div>

            {/* Certifications growth */}
            <div style={{ background: 'rgba(15,23,42,0.3)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Certifications Earned</span>
                <span style={{ color: 'var(--color-success)', fontWeight: 'bold', fontSize: '0.9rem' }}>+{certsGrowth}%</span>
              </div>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.25rem 0' }}>{currentCertsCount} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>vs {baseSnapshot.certsCount} initially</span></p>
              <div className="progress-bar-outer" style={{ height: '6px' }}>
                <div className="progress-bar-inner" style={{ width: `${Math.min(100, (currentCertsCount / Math.max(1, currentCertsCount + baseSnapshot.certsCount)) * 100)}%`, background: 'var(--color-warning)' }}></div>
              </div>
            </div>

            {/* Internships growth */}
            <div style={{ background: 'rgba(15,23,42,0.3)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Internship Experience</span>
                <span style={{ color: 'var(--color-success)', fontWeight: 'bold', fontSize: '0.9rem' }}>+{internshipsGrowth}%</span>
              </div>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.25rem 0' }}>{currentInternshipsCount} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>vs {baseSnapshot.internshipsCount} initially</span></p>
              <div className="progress-bar-outer" style={{ height: '6px' }}>
                <div className="progress-bar-inner" style={{ width: `${Math.min(100, (currentInternshipsCount / Math.max(1, currentInternshipsCount + baseSnapshot.internshipsCount)) * 100)}%`, background: 'var(--color-success)' }}></div>
              </div>
            </div>

          </div>
        </div>

        {/* Snapshot history timeline */}
        <div className="col-12 glass-card">
          <h3 className="glass-card-title">
            <Milestone size={18} color="var(--color-brand)" />
            Profile Snapshot History Timeline
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px dashed var(--bg-tertiary)' }}>
            
            {/* Live profile snapshot */}
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '-29px', top: '4px', background: 'var(--color-brand)', width: '10px', height: '10px', borderRadius: '50%', border: '2px solid var(--bg-primary)' }}></div>
              <div>
                <span className="badge badge-high" style={{ background: 'var(--border-glow)', color: 'white' }}>Current Active Profile</span>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Active State</p>
                <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem', fontSize: '0.85rem' }}>
                  <span>Skills: <strong>{currentSkillsCount}</strong></span>
                  <span>Projects: <strong>{currentProjectsCount}</strong></span>
                  <span>Certifications: <strong>{currentCertsCount}</strong></span>
                  <span>Internships: <strong>{currentInternshipsCount}</strong></span>
                </div>
              </div>
            </div>

            {/* Saved snapshots */}
            {snapshots.slice().reverse().map((snap, idx) => (
              <div key={idx} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-29px', top: '4px', background: 'var(--text-muted)', width: '10px', height: '10px', borderRadius: '50%', border: '2px solid var(--bg-primary)' }}></div>
                <div>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Snapshot on {snap.date}</span>
                  <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <span>Skills: <strong>{snap.skillsCount}</strong></span>
                    <span>Projects: <strong>{snap.projectsCount}</strong></span>
                    <span>Certifications: <strong>{snap.certsCount}</strong></span>
                    <span>Internships: <strong>{snap.internshipsCount}</strong></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
