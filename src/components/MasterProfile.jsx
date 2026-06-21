import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Check, X, Save, AlertCircle } from 'lucide-react';

export default function MasterProfile({ profile, onSaveProfile }) {
  const [activeSection, setActiveSection] = useState('personal');
  
  // Local state buffer for draft edits
  const [localProfile, setLocalProfile] = useState(profile);
  
  // Sync local state when parent profile prop changes (e.g. on mount/load)
  useEffect(() => {
    setLocalProfile(profile);
  }, [profile]);

  // Section forms states
  const [skillInput, setSkillInput] = useState({ name: '', category: 'Technical Skills' });
  
  // Modals / inline form states
  const [projectForm, setProjectForm] = useState({ id: null, title: '', description: '', technologies: '', github: '', live: '' });
  const [isEditingProject, setIsEditingProject] = useState(false);

  const [certForm, setCertForm] = useState({ id: null, name: '', issuer: '', date: '' });
  const [isEditingCert, setIsEditingCert] = useState(false);

  const [internForm, setInternForm] = useState({ id: null, company: '', role: '', duration: '', description: '' });
  const [isEditingIntern, setIsEditingIntern] = useState(false);

  const [achForm, setAchForm] = useState({ id: null, content: '' });
  const [isEditingAch, setIsEditingAch] = useState(false);

  const [extraForm, setExtraForm] = useState({ id: null, content: '' });
  const [isEditingExtra, setIsEditingExtra] = useState(false);

  // Error validations state
  const [validationError, setValidationError] = useState('');

  const updatePersonal = (field, value) => {
    setLocalProfile({
      ...localProfile,
      personalInfo: {
        ...localProfile.personalInfo,
        [field]: value
      }
    });
  };

  const updateEducation = (field, value) => {
    setLocalProfile({
      ...localProfile,
      education: {
        ...localProfile.education,
        [field]: value
      }
    });
  };

  // --- SKILLS HANDLERS ---
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!skillInput.name.trim()) return;
    
    const newSkill = skillInput.name.trim();
    if (!localProfile.skills.includes(newSkill)) {
      setLocalProfile({
        ...localProfile,
        skills: [...localProfile.skills, newSkill]
      });
    }
    setSkillInput({ ...skillInput, name: '' });
  };

  const handleRemoveSkill = (skillToRemove) => {
    setLocalProfile({
      ...localProfile,
      skills: localProfile.skills.filter(s => s !== skillToRemove)
    });
  };

  // --- PROJECTS CRUD ---
  const handleSaveProject = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;

    let updatedProjects = [];
    const technologiesArray = projectForm.technologies
      ? projectForm.technologies.split(',').map(t => t.trim()).filter(Boolean)
      : [];

    if (projectForm.id !== null) {
      updatedProjects = localProfile.projects.map(p => 
        p.id === projectForm.id 
          ? { ...projectForm, technologies: technologiesArray } 
          : p
      );
    } else {
      const newProj = {
        ...projectForm,
        id: Date.now(),
        technologies: technologiesArray
      };
      updatedProjects = [...localProfile.projects, newProj];
    }

    setLocalProfile({ ...localProfile, projects: updatedProjects });
    setProjectForm({ id: null, title: '', description: '', technologies: '', github: '', live: '' });
    setIsEditingProject(false);
  };

  const startEditProject = (proj) => {
    setProjectForm({
      id: proj.id,
      title: proj.title,
      description: proj.description,
      technologies: proj.technologies.join(', '),
      github: proj.github || '',
      live: proj.live || ''
    });
    setIsEditingProject(true);
  };

  const handleDeleteProject = (id) => {
    setLocalProfile({
      ...localProfile,
      projects: localProfile.projects.filter(p => p.id !== id)
    });
  };

  // --- CERTIFICATIONS CRUD ---
  const handleSaveCert = (e) => {
    e.preventDefault();
    if (!certForm.name.trim()) return;

    let updatedCerts = [];
    if (certForm.id !== null) {
      updatedCerts = localProfile.certifications.map(c => c.id === certForm.id ? certForm : c);
    } else {
      const newCert = { ...certForm, id: Date.now() };
      updatedCerts = [...localProfile.certifications, newCert];
    }

    setLocalProfile({ ...localProfile, certifications: updatedCerts });
    setCertForm({ id: null, name: '', issuer: '', date: '' });
    setIsEditingCert(false);
  };

  const startEditCert = (cert) => {
    setCertForm(cert);
    setIsEditingCert(true);
  };

  const handleDeleteCert = (id) => {
    setLocalProfile({
      ...localProfile,
      certifications: localProfile.certifications.filter(c => c.id !== id)
    });
  };

  // --- INTERNSHIPS CRUD ---
  const handleSaveIntern = (e) => {
    e.preventDefault();
    if (!internForm.company.trim() || !internForm.role.trim()) return;

    let updatedInterns = [];
    if (internForm.id !== null) {
      updatedInterns = localProfile.internships.map(i => i.id === internForm.id ? internForm : i);
    } else {
      const newIntern = { ...internForm, id: Date.now() };
      updatedInterns = [...localProfile.internships, newIntern];
    }

    setLocalProfile({ ...localProfile, internships: updatedInterns });
    setInternForm({ id: null, company: '', role: '', duration: '', description: '' });
    setIsEditingIntern(false);
  };

  const startEditIntern = (intern) => {
    setInternForm(intern);
    setIsEditingIntern(true);
  };

  const handleDeleteIntern = (id) => {
    setLocalProfile({
      ...localProfile,
      internships: localProfile.internships.filter(i => i.id !== id)
    });
  };

  // --- ACHIEVEMENTS CRUD ---
  const handleSaveAch = (e) => {
    e.preventDefault();
    if (!achForm.content.trim()) return;

    let updatedAchs = [];
    if (achForm.id !== null) {
      updatedAchs = localProfile.achievements.map(a => a.id === achForm.id ? achForm : a);
    } else {
      const newAch = { ...achForm, id: Date.now() };
      updatedAchs = [...localProfile.achievements, newAch];
    }

    setLocalProfile({ ...localProfile, achievements: updatedAchs });
    setAchForm({ id: null, content: '' });
    setIsEditingAch(false);
  };

  const startEditAch = (ach) => {
    setAchForm(ach);
    setIsEditingAch(true);
  };

  const handleDeleteAch = (id) => {
    setLocalProfile({
      ...localProfile,
      achievements: localProfile.achievements.filter(a => a.id !== id)
    });
  };

  // --- EXTRACURRICULAR CRUD ---
  const handleSaveExtra = (e) => {
    e.preventDefault();
    if (!extraForm.content.trim()) return;

    let updatedExtras = [];
    if (extraForm.id !== null) {
      updatedExtras = localProfile.extracurriculars.map(ex => ex.id === extraForm.id ? extraForm : ex);
    } else {
      const newExtra = { ...extraForm, id: Date.now() };
      updatedExtras = [...localProfile.extracurriculars, newExtra];
    }

    setLocalProfile({ ...localProfile, extracurriculars: updatedExtras });
    setExtraForm({ id: null, content: '' });
    setIsEditingExtra(false);
  };

  const startEditExtra = (ex) => {
    setExtraForm(ex);
    setIsEditingExtra(true);
  };

  const handleDeleteExtra = (id) => {
    setLocalProfile({
      ...localProfile,
      extracurriculars: localProfile.extracurriculars.filter(ex => ex.id !== id)
    });
  };

  // --- FINAL SAVE WORKFLOW WITH VALIDATION ---
  const handleSaveButtonClick = () => {
    const fullName = localProfile.personalInfo?.fullName?.trim();
    const email = localProfile.personalInfo?.email?.trim();
    const phone = localProfile.personalInfo?.phone?.trim();

    if (!fullName || !email || !phone) {
      setValidationError('Full Name, Email Address, and Phone Number are mandatory fields. Please enter values to proceed.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setValidationError('');
    onSaveProfile(localProfile);
  };

  return (
    <div>
      <div className="welcome-widget">
        <h1>Master Profile Creation</h1>
        <p>Complete your career parameters. Once saved, CareerTailor AI generates multiple role-specific resumes and cover letters.</p>
      </div>

      {validationError && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          background: 'var(--color-danger-bg)',
          color: 'var(--color-danger)',
          padding: '1rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid rgba(244, 63, 94, 0.2)',
          marginBottom: '1.5rem',
          fontSize: '0.9rem',
          fontWeight: 600
        }}>
          <AlertCircle size={18} />
          <span>{validationError}</span>
        </div>
      )}

      <div className="tabs-header">
        <button 
          className={`tab-btn ${activeSection === 'personal' ? 'active' : ''}`} 
          onClick={() => setActiveSection('personal')}
        >
          Personal & Education
        </button>
        <button 
          className={`tab-btn ${activeSection === 'skills' ? 'active' : ''}`} 
          onClick={() => setActiveSection('skills')}
        >
          Skills & Certifications
        </button>
        <button 
          className={`tab-btn ${activeSection === 'projects' ? 'active' : ''}`} 
          onClick={() => setActiveSection('projects')}
        >
          Projects & Internships
        </button>
        <button 
          className={`tab-btn ${activeSection === 'achievements' ? 'active' : ''}`} 
          onClick={() => setActiveSection('achievements')}
        >
          Achievements & Extras
        </button>
      </div>

      <div className="glass-card" style={{ marginTop: '1rem' }}>
        
        {/* --- PERSONAL & EDUCATION --- */}
        {activeSection === 'personal' && (
          <div className="fade-in">
            <h3 className="glass-card-title">Personal Contact Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={localProfile.personalInfo?.fullName || ''} 
                  onChange={(e) => updatePersonal('fullName', e.target.value)} 
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <input 
                  type="email" 
                  className="form-input" 
                  value={localProfile.personalInfo?.email || ''} 
                  onChange={(e) => updatePersonal('email', e.target.value)} 
                  placeholder="Enter your email address"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={localProfile.personalInfo?.phone || ''} 
                  onChange={(e) => updatePersonal('phone', e.target.value)} 
                  placeholder="Enter your phone number"
                  required
                />
              </div>
              <div className="form-group">
                <label>LinkedIn Portfolio Link</label>
                <input 
                  type="url" 
                  className="form-input" 
                  value={localProfile.personalInfo?.linkedIn || ''} 
                  onChange={(e) => updatePersonal('linkedIn', e.target.value)} 
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>GitHub Profile Link</label>
                <input 
                  type="url" 
                  className="form-input" 
                  value={localProfile.personalInfo?.github || ''} 
                  onChange={(e) => updatePersonal('github', e.target.value)} 
                  placeholder="https://github.com/yourusername"
                />
              </div>
              <div className="form-group">
                <label>Personal Portfolio URL</label>
                <input 
                  type="url" 
                  className="form-input" 
                  value={localProfile.personalInfo?.portfolio || ''} 
                  onChange={(e) => updatePersonal('portfolio', e.target.value)} 
                  placeholder="https://yourportfolio.com"
                />
              </div>
            </div>

            <h3 className="glass-card-title" style={{ marginTop: '2rem' }}>Academic Education Details</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Degree Level</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={localProfile.education?.degree || ''} 
                  onChange={(e) => updateEducation('degree', e.target.value)} 
                  placeholder="e.g. Bachelor of Technology"
                />
              </div>
              <div className="form-group">
                <label>Specialization / Major</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={localProfile.education?.specialization || ''} 
                  onChange={(e) => updateEducation('specialization', e.target.value)} 
                  placeholder="e.g. Computer Science and Engineering"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>College / University Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={localProfile.education?.collegeName || ''} 
                  onChange={(e) => updateEducation('collegeName', e.target.value)} 
                  placeholder="e.g. Stanford University"
                />
              </div>
              <div className="form-group">
                <label>CGPA / Percentage</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={localProfile.education?.cgpa || ''} 
                  onChange={(e) => updateEducation('cgpa', e.target.value)} 
                  placeholder="e.g. 9.2 or 85%"
                />
              </div>
              <div className="form-group">
                <label>Graduation Year</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={localProfile.education?.graduationYear || ''} 
                  onChange={(e) => updateEducation('graduationYear', e.target.value)} 
                  placeholder="e.g. 2026"
                />
              </div>
            </div>
          </div>
        )}

        {/* --- SKILLS & CERTIFICATIONS --- */}
        {activeSection === 'skills' && (
          <div className="fade-in">
            <h3 className="glass-card-title">Technical Skills & Competencies</h3>
            
            <form onSubmit={handleAddSkill} className="form-row" style={{ alignItems: 'end' }}>
              <div className="form-group" style={{ flex: '2', marginBottom: 0 }}>
                <label>Skill Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={skillInput.name} 
                  onChange={(e) => setSkillInput({ ...skillInput, name: e.target.value })} 
                  placeholder="e.g. React, Docker, Selenium, PostgreSQL, Figma"
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <button type="submit" className="btn btn-primary" style={{ height: '42px', width: '100%', justifyContent: 'center' }}>
                  <Plus size={18} /> Add Skill
                </button>
              </div>
            </form>

            <div style={{ marginTop: '1.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Current Profile Skills:</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {localProfile.skills.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No skills added yet. Type a skill and click Add.</p>
                ) : (
                  localProfile.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="nav-item active" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'default' }}
                    >
                      {skill}
                      <X 
                        size={14} 
                        style={{ cursor: 'pointer', color: 'var(--color-danger)' }} 
                        onClick={() => handleRemoveSkill(skill)} 
                      />
                    </span>
                  ))
                )}
              </div>
            </div>

            <h3 className="glass-card-title" style={{ marginTop: '3rem' }}>Professional Certifications</h3>
            
            {isEditingCert ? (
              <form onSubmit={handleSaveCert} className="glass-card" style={{ marginBottom: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Certification Name</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={certForm.name} 
                      onChange={(e) => setCertForm({ ...certForm, name: e.target.value })} 
                      placeholder="e.g. AWS Certified Developer"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Issuing Organization</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={certForm.issuer} 
                      onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })} 
                      placeholder="e.g. Amazon Web Services"
                      required
                    />
                  </div>
                </div>
                <div className="form-row" style={{ alignItems: 'end' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Date of Achievement</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={certForm.date} 
                      onChange={(e) => setCertForm({ ...certForm, date: e.target.value })} 
                      placeholder="e.g. March 2025"
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', width: '100%', justifyContent: 'flex-end' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => { setIsEditingCert(false); setCertForm({ id: null, name: '', issuer: '', date: '' }); }}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Save Credentials
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <button className="btn btn-secondary btn-small" onClick={() => setIsEditingCert(true)} style={{ marginBottom: '1rem' }}>
                <Plus size={16} /> Add Certification
              </button>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {localProfile.certifications.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No certifications added yet.</p>
              ) : (
                localProfile.certifications.map((c) => (
                  <div key={c.id} className="dynamic-list-item">
                    <div className="item-details">
                      <p style={{ fontWeight: 600 }}>{c.name}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{c.issuer} | {c.date}</p>
                    </div>
                    <div className="item-actions">
                      <button className="btn btn-secondary btn-small" onClick={() => startEditCert(c)}>
                        <Edit2 size={12} />
                      </button>
                      <button className="btn btn-danger btn-small" onClick={() => handleDeleteCert(c.id)}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* --- PROJECTS & INTERNSHIPS --- */}
        {activeSection === 'projects' && (
          <div className="fade-in">
            <h3 className="glass-card-title">Technical Projects</h3>

            {isEditingProject ? (
              <form onSubmit={handleSaveProject} className="glass-card" style={{ marginBottom: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Project Title</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={projectForm.title} 
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} 
                      placeholder="e.g. E-Commerce Backend System"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Technologies Used (Comma Separated)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={projectForm.technologies} 
                      onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })} 
                      placeholder="e.g. Node.js, Express, MongoDB, Jest"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Project Description & Core Achievements</label>
                  <textarea 
                    className="form-input" 
                    rows="4" 
                    value={projectForm.description} 
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} 
                    placeholder="Briefly explain what you built, problem solved, and output impact."
                    required
                  />
                </div>
                <div className="form-row" style={{ alignItems: 'end' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>GitHub Repository URL (Optional)</label>
                    <input 
                      type="url" 
                      className="form-input" 
                      value={projectForm.github} 
                      onChange={(e) => setProjectForm({ ...projectForm, github: e.target.value })} 
                      placeholder="https://github.com/yourusername/project"
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Live Production URL (Optional)</label>
                    <input 
                      type="url" 
                      className="form-input" 
                      value={projectForm.live} 
                      onChange={(e) => setProjectForm({ ...projectForm, live: e.target.value })} 
                      placeholder="https://yourportfolio.com"
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => { setIsEditingProject(false); setProjectForm({ id: null, title: '', description: '', technologies: '', github: '', live: '' }); }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Project
                  </button>
                </div>
              </form>
            ) : (
              <button className="btn btn-secondary btn-small" onClick={() => setIsEditingProject(true)} style={{ marginBottom: '1.5rem' }}>
                <Plus size={16} /> Add Project
              </button>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '3rem' }}>
              {localProfile.projects.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No projects added yet.</p>
              ) : (
                localProfile.projects.map((p) => (
                  <div key={p.id} className="dynamic-list-item" style={{ alignItems: 'flex-start' }}>
                    <div className="item-details" style={{ marginRight: '1rem' }}>
                      <p style={{ fontWeight: 700, fontSize: '1.05rem' }}>{p.title}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', margin: '0.35rem 0' }}>
                        {p.technologies.map(tech => (
                          <span key={tech} style={{ background: 'rgba(255,255,255,0.06)', padding: '0.15rem 0.4rem', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{tech}</span>
                        ))}
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>{p.description}</p>
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.75rem' }}>
                        {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-brand)' }}>Code Repo</a>}
                        {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-info)' }}>Live Site</a>}
                      </div>
                    </div>
                    <div className="item-actions">
                      <button className="btn btn-secondary btn-small" onClick={() => startEditProject(p)}>
                        <Edit2 size={12} />
                      </button>
                      <button className="btn btn-danger btn-small" onClick={() => handleDeleteProject(p.id)}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <h3 className="glass-card-title">Internship Experience</h3>

            {isEditingIntern ? (
              <form onSubmit={handleSaveIntern} className="glass-card" style={{ marginBottom: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Employer / Company</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={internForm.company} 
                      onChange={(e) => setInternForm({ ...internForm, company: e.target.value })} 
                      placeholder="e.g. Google India"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Internship Role</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={internForm.role} 
                      onChange={(e) => setInternForm({ ...internForm, role: e.target.value })} 
                      placeholder="e.g. QA Automation Intern"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={internForm.duration} 
                    onChange={(e) => setInternForm({ ...internForm, duration: e.target.value })} 
                    placeholder="e.g. Jun 2024 - Aug 2024"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Key Responsibilities & Projects</label>
                  <textarea 
                    className="form-input" 
                    rows="4" 
                    value={internForm.description} 
                    onChange={(e) => setInternForm({ ...internForm, description: e.target.value })} 
                    placeholder="Detail your contributions."
                    required
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => { setIsEditingIntern(false); setInternForm({ id: null, company: '', role: '', duration: '', description: '' }); }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Experience
                  </button>
                </div>
              </form>
            ) : (
              <button className="btn btn-secondary btn-small" onClick={() => setIsEditingIntern(true)} style={{ marginBottom: '1.5rem' }}>
                <Plus size={16} /> Add Internship
              </button>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {localProfile.internships.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No internship experiences added yet.</p>
              ) : (
                localProfile.internships.map((i) => (
                  <div key={i.id} className="dynamic-list-item" style={{ alignItems: 'flex-start' }}>
                    <div className="item-details">
                      <p style={{ fontWeight: 700, fontSize: '1.05rem' }}>{i.role}</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-brand)', fontWeight: 500 }}>{i.company} | {i.duration}</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>{i.description}</p>
                    </div>
                    <div className="item-actions">
                      <button className="btn btn-secondary btn-small" onClick={() => startEditIntern(i)}>
                        <Edit2 size={12} />
                      </button>
                      <button className="btn btn-danger btn-small" onClick={() => handleDeleteIntern(i.id)}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* --- ACHIEVEMENTS & EXTRACURRICULAR --- */}
        {activeSection === 'achievements' && (
          <div className="fade-in">
            <h3 className="glass-card-title">Key Career Achievements</h3>

            {isEditingAch ? (
              <form onSubmit={handleSaveAch} className="glass-card" style={{ marginBottom: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
                <div className="form-group">
                  <label>Achievement Description</label>
                  <textarea 
                    className="form-input" 
                    rows="3" 
                    value={achForm.content} 
                    onChange={(e) => setAchForm({ ...achForm, content: e.target.value })} 
                    placeholder="e.g. Secured 1st place in National Hackathon among 300+ participant squads."
                    required
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => { setIsEditingAch(false); setAchForm({ id: null, content: '' }); }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Achievement
                  </button>
                </div>
              </form>
            ) : (
              <button className="btn btn-secondary btn-small" onClick={() => setIsEditingAch(true)} style={{ marginBottom: '1.5rem' }}>
                <Plus size={16} /> Add Achievement
              </button>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '3rem' }}>
              {localProfile.achievements.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No achievements added yet.</p>
              ) : (
                localProfile.achievements.map((a) => (
                  <div key={a.id} className="dynamic-list-item">
                    <div className="item-details">
                      <p style={{ fontSize: '0.9rem' }}>• {a.content}</p>
                    </div>
                    <div className="item-actions">
                      <button className="btn btn-secondary btn-small" onClick={() => startEditAch(a)}>
                        <Edit2 size={12} />
                      </button>
                      <button className="btn btn-danger btn-small" onClick={() => handleDeleteAch(a.id)}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <h3 className="glass-card-title">Extracurricular Activities (Optional)</h3>

            {isEditingExtra ? (
              <form onSubmit={handleSaveExtra} className="glass-card" style={{ marginBottom: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
                <div className="form-group">
                  <label>Activity Description</label>
                  <textarea 
                    className="form-input" 
                    rows="3" 
                    value={extraForm.content} 
                    onChange={(e) => setExtraForm({ ...extraForm, content: e.target.value })} 
                    placeholder="e.g. Organized annual collegiate coding symposium with 500+ student attendees."
                    required
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => { setIsEditingExtra(false); setExtraForm({ id: null, content: '' }); }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Activity
                  </button>
                </div>
              </form>
            ) : (
              <button className="btn btn-secondary btn-small" onClick={() => setIsEditingExtra(true)} style={{ marginBottom: '1.5rem' }}>
                <Plus size={16} /> Add Activity
              </button>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {localProfile.extracurriculars.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No extracurricular activities added yet.</p>
              ) : (
                localProfile.extracurriculars.map((ex) => (
                  <div key={ex.id} className="dynamic-list-item">
                    <div className="item-details">
                      <p style={{ fontSize: '0.9rem' }}>• {ex.content}</p>
                    </div>
                    <div className="item-actions">
                      <button className="btn btn-secondary btn-small" onClick={() => startEditExtra(ex)}>
                        <Edit2 size={12} />
                      </button>
                      <button className="btn btn-danger btn-small" onClick={() => handleDeleteExtra(ex.id)}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

      </div>

      {/* Prominent Save Profile Button with icon */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
        <button 
          onClick={handleSaveButtonClick} 
          className="btn btn-primary"
          style={{ padding: '0.8rem 2rem', fontSize: '1rem', boxShadow: '0 4px 14px rgba(99,102,241,0.3)' }}
        >
          <Save size={18} /> Save Profile
        </button>
      </div>
    </div>
  );
}
