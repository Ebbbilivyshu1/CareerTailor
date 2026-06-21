import React from 'react';
import { 
  LayoutDashboard, 
  User, 
  Sparkles, 
  Layers, 
  TrendingUp, 
  FileText, 
  ExternalLink,
  Lock
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, isProfileComplete }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, requiresComplete: true },
    { id: 'profile', name: 'Master Profile', icon: User, requiresComplete: false },
    { id: 'optimization', name: 'Optimization Hub', icon: Sparkles, requiresComplete: true },
    { id: 'resumes', name: 'Generated Resumes', icon: FileText, requiresComplete: true },
    { id: 'comparison', name: 'Version Comparison', icon: Layers, requiresComplete: true },
    { id: 'evolution', name: 'Evolution Tracker', icon: TrendingUp, requiresComplete: true },
  ];

  const handleItemClick = (itemId, requiresComplete) => {
    if (requiresComplete && !isProfileComplete) {
      alert('Please fill out and SAVE the required fields (Full Name, Email Address, and Phone Number) in your Master Profile first.');
      return;
    }
    setActiveTab(itemId);
  };

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-logo">
          <Sparkles size={24} color="#6366f1" />
          <span>CareerTailor AI</span>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isLocked = item.requiresComplete && !isProfileComplete;
            return (
              <div
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleItemClick(item.id, item.requiresComplete)}
                style={{
                  opacity: isLocked ? 0.45 : 1,
                  cursor: isLocked ? 'not-allowed' : 'pointer'
                }}
              >
                <Icon size={18} />
                <span style={{ flex: 1 }}>{item.name}</span>
                {isLocked && <Lock size={12} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />}
              </div>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="dev-info">
          <p>Developer:</p>
          <p className="highlight">Vyshnavi ebbili</p>
          <p>Email:</p>
          <p className="highlight">ebbilivyshu@gmail.com</p>
        </div>
        
        <a 
          href="https://digitalheroesco.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-heroes"
        >
          Built for Digital Heroes
          <ExternalLink size={14} />
        </a>
      </div>
    </aside>
  );
}
