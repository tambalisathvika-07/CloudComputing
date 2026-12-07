import React from 'react';
import MbuLogo from './MbuLogo';
import {
  FlaskConical, Layers, Wrench, Code2
} from 'lucide-react';

export default function Navbar({ activeTab, onSelectTab }) {
  return (
    <header className="pro-header-bar">
      <div className="pro-header-inner">
        {/* Left: Small MBU Logo + DATA SCIENCE Branding */}
        <div
          className="header-brand-group"
          onClick={() => onSelectTab('experiments')}
          style={{ cursor: 'pointer' }}
          title="Mohan Babu University — DATA SCIENCE"
        >
          <MbuLogo size={28} />
          <div className="header-brand-divider" />
          <div className="header-brand-text">
            <span className="header-brand-title">DATA SCIENCE</span>
          </div>
        </div>

        {/* Center: Navigation Links (Student Profile moved to main portal header) */}
        <nav className="header-nav-tabs">
          <button
            className={`header-tab-btn ${activeTab === 'experiments' ? 'active' : ''}`}
            onClick={() => onSelectTab('experiments')}
            title="Experiments"
          >
            <FlaskConical size={14} />
            <span>Experiments</span>
          </button>

          <button
            className={`header-tab-btn ${activeTab === 'modules' ? 'active' : ''}`}
            onClick={() => onSelectTab('modules')}
            title="Data Science Modules"
          >
            <Layers size={14} />
            <span>Modules</span>
          </button>

          <button
            className={`header-tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
            onClick={() => onSelectTab('tools')}
            title="Data Science Tools"
          >
            <Wrench size={14} />
            <span>Tools</span>
          </button>

          <button
            className={`header-tab-btn ${activeTab === 'editor' ? 'active' : ''}`}
            onClick={() => onSelectTab('editor')}
            title="Interactive Code Editor"
          >
            <Code2 size={14} />
            <span>Code Editor</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
