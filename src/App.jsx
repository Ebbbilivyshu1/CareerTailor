import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MasterProfile from './components/MasterProfile';
import OptimizationHub from './components/OptimizationHub';
import ResumeViewer from './components/ResumeViewer';
import ComparisonHub from './components/ComparisonHub';
import EvolutionTracker from './components/EvolutionTracker';
import { parseJobDescription } from './utils/careerEngine';
import './styles/design-system.css';

// Empty default profile to ensure no pre-filled demo data
const EMPTY_PROFILE = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    linkedIn: '',
    github: '',
    portfolio: ''
  },
  education: {
    degree: '',
    specialization: '',
    collegeName: '',
    cgpa: '',
    graduationYear: ''
  },
  skills: [],
  certifications: [],
  projects: [],
  internships: [],
  achievements: [],
  extracurriculars: []
};

export default function App() {
  const [activeTab, setActiveTab] = useState('profile'); // Force start on profile for new users
  const [selectedRole, setSelectedRole] = useState('QA Engineer');
  const [jdText, setJdText] = useState('');
  const [jdKeywords, setJdKeywords] = useState([]);
  const [acceptedSkills, setAcceptedSkills] = useState([]);
  const [rejectedSkills, setRejectedSkills] = useState([]);

  // Load profile from localStorage if exists, otherwise empty
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('careertailor_profile');
    return saved ? JSON.parse(saved) : EMPTY_PROFILE;
  });

  // Load snapshots from localStorage if exists, otherwise empty array (no demo data)
  const [snapshots, setSnapshots] = useState(() => {
    const saved = localStorage.getItem('careertailor_snapshots');
    return saved ? JSON.parse(saved) : [];
  });

  // Calculate if mandatory fields are complete
  const isProfileComplete = !!(
    profile.personalInfo?.fullName?.trim() &&
    profile.personalInfo?.email?.trim() &&
    profile.personalInfo?.phone?.trim()
  );

  // Enforce profile lock: if profile is incomplete, force active tab to remain 'profile'
  useEffect(() => {
    if (!isProfileComplete && activeTab !== 'profile') {
      setActiveTab('profile');
    }
  }, [isProfileComplete, activeTab]);

  // Sync snapshots to localStorage on updates
  useEffect(() => {
    localStorage.setItem('careertailor_snapshots', JSON.stringify(snapshots));
  }, [snapshots]);

  // Sync jdText and parse keywords
  useEffect(() => {
    if (jdText.trim()) {
      const extracted = parseJobDescription(jdText);
      setJdKeywords(extracted);
    } else {
      setJdKeywords([]);
    }
  }, [jdText]);

  // Sync selected role
  useEffect(() => {
    const savedRole = localStorage.getItem('careertailor_selected_role');
    if (savedRole) {
      setSelectedRole(savedRole);
    }
  }, []);

  const handleChangeRole = (newRole) => {
    setSelectedRole(newRole);
    localStorage.setItem('careertailor_selected_role', newRole);
  };

  // Explicit save function called only when user clicks "Save Profile"
  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem('careertailor_profile', JSON.stringify(updatedProfile));
    alert('Master Profile successfully saved to Local Storage!');
  };

  const handleTakeSnapshot = () => {
    if (!isProfileComplete) return;
    const newSnapshot = {
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      skillsCount: profile.skills.length,
      projectsCount: profile.projects.length,
      certsCount: profile.certifications.length,
      internshipsCount: profile.internships.length
    };
    setSnapshots([...snapshots, newSnapshot]);
    alert('Progress Snapshot captured successfully!');
  };

  const handleAcceptSkill = (skill) => {
    if (!acceptedSkills.includes(skill)) {
      setAcceptedSkills([...acceptedSkills, skill]);
    }
  };

  const handleRejectSkill = (skill) => {
    setRejectedSkills([...rejectedSkills, skill]);
    setAcceptedSkills(acceptedSkills.filter(s => s !== skill));
  };

  return (
    <div className="app-container">
      {/* Dynamic Navigation Sidebar with Lock indicators */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isProfileComplete={isProfileComplete} 
      />

      {/* Main Panel Content Area */}
      <main className="main-content">
        {activeTab === 'dashboard' && isProfileComplete && (
          <Dashboard 
            profile={profile}
            selectedRole={selectedRole}
            onChangeRole={handleChangeRole}
            jdText={jdText}
            onChangeJdText={setJdText}
            jdKeywords={jdKeywords}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'profile' && (
          <MasterProfile 
            profile={profile}
            onSaveProfile={handleSaveProfile}
          />
        )}

        {activeTab === 'optimization' && isProfileComplete && (
          <OptimizationHub 
            profile={profile}
            selectedRole={selectedRole}
            jdKeywords={jdKeywords}
            acceptedSkills={acceptedSkills}
            onAcceptSkill={handleAcceptSkill}
            onRejectSkill={handleRejectSkill}
            onUpdateProfile={handleSaveProfile}
          />
        )}

        {activeTab === 'resumes' && isProfileComplete && (
          <ResumeViewer 
            profile={profile}
            selectedRole={selectedRole}
            jdText={jdText}
            acceptedSkills={acceptedSkills}
          />
        )}

        {activeTab === 'comparison' && isProfileComplete && (
          <ComparisonHub 
            profile={profile}
            jdKeywords={jdKeywords}
          />
        )}

        {activeTab === 'evolution' && isProfileComplete && (
          <EvolutionTracker 
            profile={profile}
            snapshots={snapshots}
            onTakeSnapshot={handleTakeSnapshot}
          />
        )}
      </main>
    </div>
  );
}
