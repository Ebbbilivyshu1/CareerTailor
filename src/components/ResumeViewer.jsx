import React, { useState } from 'react';
import { FileText, Download, Printer, ToggleLeft, ToggleRight, Check } from 'lucide-react';
import { rankItemsByRelevance, generateCoverLetter } from '../utils/careerEngine';
import { ROLE_METADATA } from '../data/rolesData';

export default function ResumeViewer({ profile, selectedRole, jdText, acceptedSkills }) {
  const [activeTab, setActiveTab] = useState('resume'); // 'resume' | 'coverletter'
  const [activeTemplate, setActiveTemplate] = useState('modern'); // 'modern' | 'minimal' | 'executive'
  const [includeLowRelevance, setIncludeLowRelevance] = useState(false);
  const [coverLetterText, setCoverLetterText] = useState('');
  const [isLetterInitialized, setIsLetterInitialized] = useState(false);

  // Initialize cover letter once when loading or changing roles
  if (!isLetterInitialized || (activeTab === 'coverletter' && !coverLetterText)) {
    const letter = generateCoverLetter(profile, selectedRole, jdText);
    setCoverLetterText(letter);
    setIsLetterInitialized(true);
  }

  // Force cover letter recalculation when role or profile changes
  React.useEffect(() => {
    const letter = generateCoverLetter(profile, selectedRole, jdText);
    setCoverLetterText(letter);
  }, [selectedRole, profile, jdText]);

  // Rank profile items by relevance to selected role
  const rankedProjects = rankItemsByRelevance(profile.projects || [], selectedRole);
  const rankedInternships = rankItemsByRelevance(profile.internships || [], selectedRole);
  const rankedCerts = rankItemsByRelevance(profile.certifications || [], selectedRole);
  const rankedAchs = rankItemsByRelevance(profile.achievements || [], selectedRole);

  // Filter based on relevance flag
  const projectsToDisplay = includeLowRelevance 
    ? rankedProjects 
    : rankedProjects.filter(p => p.relevanceRank !== 'Low');

  const internshipsToDisplay = includeLowRelevance 
    ? rankedInternships 
    : rankedInternships.filter(i => i.relevanceRank !== 'Low');

  const certsToDisplay = includeLowRelevance 
    ? rankedCerts 
    : rankedCerts.filter(c => c.relevanceRank !== 'Low');

  const achsToDisplay = includeLowRelevance 
    ? rankedAchs 
    : rankedAchs.filter(a => a.relevanceRank !== 'Low');

  // Group user skills by relevance
  const roleMetadata = ROLE_METADATA[selectedRole];
  const roleKeywords = roleMetadata ? [...roleMetadata.requiredSkills, ...roleMetadata.secondarySkills].map(s => s.toLowerCase()) : [];

  const matchedSkills = [];
  const otherSkills = [];

  profile.skills.forEach(skill => {
    const normalized = skill.toLowerCase();
    const isMatched = roleKeywords.some(kw => normalized.includes(kw) || kw.includes(normalized));
    if (isMatched) {
      matchedSkills.push(skill);
    } else {
      otherSkills.push(skill);
    }
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fade-in">
      <div className="welcome-widget">
        <h1>Generated Role Documents</h1>
        <p>Preview and export your optimized resume and cover letter for the <strong>{selectedRole}</strong> position.</p>
      </div>

      <div className="template-controls">
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className={`tab-btn ${activeTab === 'resume' ? 'active' : ''}`}
            onClick={() => setActiveTab('resume')}
          >
            ATS Resume
          </button>
          <button 
            className={`tab-btn ${activeTab === 'coverletter' ? 'active' : ''}`}
            onClick={() => setActiveTab('coverletter')}
          >
            Cover Letter
          </button>
        </div>

        {activeTab === 'resume' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Relevance toggle */}
            <div 
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
              onClick={() => setIncludeLowRelevance(!includeLowRelevance)}
            >
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Include Low Relevance Items</span>
              {includeLowRelevance ? <ToggleRight size={24} color="var(--color-brand)" /> : <ToggleLeft size={24} color="var(--text-muted)" />}
            </div>

            {/* Template Selector */}
            <div className="template-selector">
              <button 
                className={`template-btn ${activeTemplate === 'modern' ? 'active' : ''}`}
                onClick={() => setActiveTemplate('modern')}
              >
                Modern Professional
              </button>
              <button 
                className={`template-btn ${activeTemplate === 'minimal' ? 'active' : ''}`}
                onClick={() => setActiveTemplate('minimal')}
              >
                ATS Minimal
              </button>
              <button 
                className={`template-btn ${activeTemplate === 'executive' ? 'active' : ''}`}
                onClick={() => setActiveTemplate('executive')}
              >
                Corporate Executive
              </button>
            </div>
          </div>
        )}

        <button onClick={handlePrint} className="btn btn-primary">
          <Printer size={16} /> Export PDF
        </button>
      </div>

      <div className="dashboard-grid" style={{ marginTop: '1.5rem' }}>
        
        {/* Render Cover Letter Tab */}
        {activeTab === 'coverletter' && (
          <>
            <div className="col-5 glass-card" style={{ height: 'max-content' }}>
              <h3 className="glass-card-title">Edit Cover Letter</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                You can customize or rewrite the generated copy below. Changes will be preserved for export.
              </p>
              <div className="form-group">
                <textarea 
                  className="form-input" 
                  rows="15" 
                  value={coverLetterText}
                  onChange={(e) => setCoverLetterText(e.target.value)}
                  style={{ fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: '1.4' }}
                />
              </div>
            </div>

            <div className="col-7">
              <div className="resume-paper-shadow" style={{ minHeight: '800px', whiteSpace: 'pre-wrap', fontFamily: 'Georgia, serif', fontSize: '0.95rem', lineHeight: '1.6', color: '#334155' }}>
                {coverLetterText}
              </div>
            </div>
          </>
        )}

        {/* Render Resume Tab */}
        {activeTab === 'resume' && (
          <div className="col-12">
            <div className={`resume-paper-shadow ${
              activeTemplate === 'modern' ? 'tmpl-modern-prof' : 
              activeTemplate === 'minimal' ? 'tmpl-ats-minimal' : 'tmpl-corp-exec'
            }`}>
              
              {/* --- MODERN PROFESSIONAL TEMPLATE --- */}
              {activeTemplate === 'modern' && (
                <div className="tmpl-modern-prof">
                  <div className="header-accent">
                    <h1>{profile.personalInfo?.fullName || 'Your Name'}</h1>
                    <div className="contact-grid">
                      {profile.personalInfo?.email && <span>{profile.personalInfo.email}</span>}
                      {profile.personalInfo?.phone && <span>{profile.personalInfo.phone}</span>}
                      {profile.personalInfo?.linkedIn && <a href={profile.personalInfo.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
                      {profile.personalInfo?.github && <a href={profile.personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
                      {profile.personalInfo?.portfolio && <a href={profile.personalInfo.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a>}
                    </div>
                  </div>

                  {/* Education */}
                  {profile.education?.degree && (
                    <div>
                      <h2>Education</h2>
                      <div className="resume-item-block">
                        <div className="resume-item-header">
                          <span>{profile.education.degree} in {profile.education.specialization || 'N/A'}</span>
                          <span>{profile.education.graduationYear || 'N/A'}</span>
                        </div>
                        <div className="resume-item-sub">
                          <span>{profile.education.collegeName || 'College Name'}</span>
                          <span>CGPA: {profile.education.cgpa || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Skills */}
                  {(profile.skills.length > 0 || acceptedSkills.length > 0) && (
                    <div>
                      <h2>Skills</h2>
                      <div className="skills-cloud">
                        {matchedSkills.map(s => <span key={s} style={{ borderBottom: '2px solid #6366f1' }}>{s}</span>)}
                        {otherSkills.map(s => <span key={s}>{s}</span>)}
                        {acceptedSkills.map(s => <span key={s} className="rec-tag">{s} (Rec)</span>)}
                      </div>
                    </div>
                  )}

                  {/* Internships */}
                  {internshipsToDisplay.length > 0 && (
                    <div>
                      <h2>Internship Experience</h2>
                      {internshipsToDisplay.map((i) => (
                        <div key={i.id} className="resume-item-block">
                          <div className="resume-item-header">
                            <span>{i.role}</span>
                            <span>{i.duration}</span>
                          </div>
                          <div className="resume-item-sub">
                            <span>{i.company}</span>
                          </div>
                          <ul className="resume-item-description">
                            {i.description.split('\n').filter(Boolean).map((line, idx) => (
                              <li key={idx}>{line.startsWith('•') ? line.slice(1).trim() : line}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Projects */}
                  {projectsToDisplay.length > 0 && (
                    <div>
                      <h2>Projects</h2>
                      {projectsToDisplay.map((p) => (
                        <div key={p.id} className="resume-item-block">
                          <div className="resume-item-header">
                            <span>{p.title}</span>
                            <span style={{ fontSize: '0.8rem', color: '#6366f1' }}>{p.technologies.join(', ')}</span>
                          </div>
                          <ul className="resume-item-description">
                            <li>{p.description}</li>
                            {(p.github || p.live) && (
                              <li style={{ listStyle: 'none', marginLeft: '-1rem', marginTop: '0.25rem', fontSize: '0.8rem', color: '#64748b' }}>
                                {p.github && <span style={{ marginRight: '1rem' }}>Code: {p.github}</span>}
                                {p.live && <span>Live: {p.live}</span>}
                              </li>
                            )}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Achievements */}
                  {achsToDisplay.length > 0 && (
                    <div>
                      <h2>Achievements</h2>
                      <ul className="resume-item-description" style={{ marginLeft: '1.25rem' }}>
                        {achsToDisplay.map((a) => (
                          <li key={a.id} style={{ marginBottom: '0.35rem' }}>{a.content}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Extracurriculars */}
                  {profile.extracurriculars && profile.extracurriculars.length > 0 && (
                    <div>
                      <h2>Extracurricular Activities</h2>
                      <ul className="resume-item-description" style={{ marginLeft: '1.25rem' }}>
                        {profile.extracurriculars.map((ex) => (
                          <li key={ex.id} style={{ marginBottom: '0.35rem' }}>{ex.content}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* --- ATS MINIMALIST TEMPLATE --- */}
              {activeTemplate === 'minimal' && (
                <div className="tmpl-ats-minimal">
                  <h1>{profile.personalInfo?.fullName || 'Your Name'}</h1>
                  <div className="contact-line">
                    {[
                      profile.personalInfo?.email,
                      profile.personalInfo?.phone,
                      profile.personalInfo?.linkedIn,
                      profile.personalInfo?.github
                    ].filter(Boolean).join('  |  ')}
                  </div>

                  {/* Education */}
                  {profile.education?.degree && (
                    <div>
                      <h2>Education</h2>
                      <div className="resume-item-block">
                        <div className="resume-item-header">
                          <span>{profile.education.collegeName || 'College Name'}</span>
                          <span>Graduation: {profile.education.graduationYear || 'N/A'}</span>
                        </div>
                        <div className="resume-item-sub">
                          <span>{profile.education.degree} - Specialization: {profile.education.specialization || 'N/A'}</span>
                          <span>CGPA: {profile.education.cgpa || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Skills */}
                  {(profile.skills.length > 0 || acceptedSkills.length > 0) && (
                    <div>
                      <h2>Skills</h2>
                      <div className="skills-text">
                        <strong>Technical Skills:</strong> {matchedSkills.join(', ')} 
                        {otherSkills.length > 0 && ` | ${otherSkills.join(', ')}`}
                        {acceptedSkills.length > 0 && ` | `}
                        {acceptedSkills.map(s => <span key={s} className="rec-tag">{s}</span>)}
                      </div>
                    </div>
                  )}

                  {/* Internships */}
                  {internshipsToDisplay.length > 0 && (
                    <div>
                      <h2>Professional Experience</h2>
                      {internshipsToDisplay.map((i) => (
                        <div key={i.id} className="resume-item-block">
                          <div className="resume-item-header">
                            <span>{i.company}</span>
                            <span>{i.duration}</span>
                          </div>
                          <div className="resume-item-sub">
                            <span>{i.role}</span>
                          </div>
                          <ul className="resume-item-description">
                            {i.description.split('\n').filter(Boolean).map((line, idx) => (
                              <li key={idx}>{line.replace(/^[•\s\-\*]+/, '')}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Projects */}
                  {projectsToDisplay.length > 0 && (
                    <div>
                      <h2>Technical Projects</h2>
                      {projectsToDisplay.map((p) => (
                        <div key={p.id} className="resume-item-block">
                          <div className="resume-item-header">
                            <span>{p.title} ({p.technologies.join(', ')})</span>
                          </div>
                          <ul className="resume-item-description">
                            <li>{p.description}</li>
                            {(p.github || p.live) && (
                              <li style={{ listStyle: 'none', marginLeft: '-1rem', fontSize: '0.8rem', color: '#444' }}>
                                Link: {[p.github, p.live].filter(Boolean).join(' | ')}
                              </li>
                            )}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Achievements */}
                  {achsToDisplay.length > 0 && (
                    <div>
                      <h2>Key Achievements</h2>
                      <ul className="resume-item-description" style={{ marginLeft: '1rem' }}>
                        {achsToDisplay.map((a) => (
                          <li key={a.id}>{a.content}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* --- CORPORATE EXECUTIVE TEMPLATE --- */}
              {activeTemplate === 'executive' && (
                <div className="tmpl-corp-exec">
                  <h1>{profile.personalInfo?.fullName || 'Your Name'}</h1>
                  <div className="subtitle">{selectedRole} Professional</div>
                  
                  <div className="contact-banner">
                    {profile.personalInfo?.email && <span>{profile.personalInfo.email}</span>}
                    {profile.personalInfo?.phone && <span>{profile.personalInfo.phone}</span>}
                    {profile.personalInfo?.linkedIn && <span>LinkedIn: {profile.personalInfo.linkedIn.replace(/^https?:\/\/(www\.)?/, '')}</span>}
                    {profile.personalInfo?.github && <span>GitHub: {profile.personalInfo.github.replace(/^https?:\/\/(www\.)?/, '')}</span>}
                  </div>

                  {/* Education */}
                  {profile.education?.degree && (
                    <div>
                      <h2>Educational Background</h2>
                      <div className="resume-item-block">
                        <div className="resume-item-header">
                          <span>{profile.education.collegeName || 'College Name'}</span>
                          <span>Class of {profile.education.graduationYear || 'N/A'}</span>
                        </div>
                        <div className="resume-item-sub">
                          <span>{profile.education.degree} in {profile.education.specialization || 'N/A'}</span>
                          <span>Cumulative GPA: {profile.education.cgpa || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Skills */}
                  {(profile.skills.length > 0 || acceptedSkills.length > 0) && (
                    <div>
                      <h2>Area of Expertise</h2>
                      <div className="skills-comma">
                        {matchedSkills.map((s, idx) => <span key={s} style={{ fontWeight: 'bold' }}>{s}{idx < matchedSkills.length - 1 || otherSkills.length > 0 || acceptedSkills.length > 0 ? ', ' : ''}</span>)}
                        {otherSkills.map((s, idx) => <span key={s}>{s}{idx < otherSkills.length - 1 || acceptedSkills.length > 0 ? ', ' : ''}</span>)}
                        {acceptedSkills.map((s, idx) => <span key={s} className="rec-tag">{s} (verified){idx < acceptedSkills.length - 1 ? ', ' : ''}</span>)}
                      </div>
                    </div>
                  )}

                  {/* Internships */}
                  {internshipsToDisplay.length > 0 && (
                    <div>
                      <h2>Professional Experience</h2>
                      {internshipsToDisplay.map((i) => (
                        <div key={i.id} className="resume-item-block">
                          <div className="resume-item-header">
                            <span>{i.company}</span>
                            <span>{i.duration}</span>
                          </div>
                          <div className="resume-item-sub">
                            <span>{i.role}</span>
                          </div>
                          <ul className="resume-item-description">
                            {i.description.split('\n').filter(Boolean).map((line, idx) => (
                              <li key={idx} style={{ marginBottom: '0.25rem' }}>{line}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Projects */}
                  {projectsToDisplay.length > 0 && (
                    <div>
                      <h2>Core Engineering Projects</h2>
                      {projectsToDisplay.map((p) => (
                        <div key={p.id} className="resume-item-block">
                          <div className="resume-item-header">
                            <span>{p.title}</span>
                            <span style={{ fontWeight: 'normal', fontStyle: 'italic', fontSize: '0.8rem' }}>Tech Stack: {p.technologies.join(', ')}</span>
                          </div>
                          <ul className="resume-item-description">
                            <li style={{ listStyleType: 'none', marginLeft: '-1rem' }}>{p.description}</li>
                            {p.github && <li style={{ listStyleType: 'none', marginLeft: '-1rem', fontSize: '0.75rem', color: '#1e3a8a' }}>Repository: {p.github}</li>}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Achievements */}
                  {achsToDisplay.length > 0 && (
                    <div>
                      <h2>Honors & Achievements</h2>
                      <ul className="resume-item-description" style={{ marginLeft: '1.25rem' }}>
                        {achsToDisplay.map((a) => (
                          <li key={a.id} style={{ marginBottom: '0.35rem' }}>{a.content}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
