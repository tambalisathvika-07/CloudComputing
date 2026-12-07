import React, { useState } from 'react';
import {
  FlaskConical,
  Layers,
  Wrench,
  Code2
} from 'lucide-react';
import MbuLogo from '../ds-lab/components/MbuLogo';
import CloudModulesView from '../components/CloudModulesView';
import CloudToolsView from '../components/CloudToolsView';

export default function CloudComputingPage() {
  const [activeNavTab, setActiveNavTab] = useState('modules');

  const handleTabChange = (tabKey) => {
    setActiveNavTab(tabKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="ds-lab-app ds-lab-embedded">
      {/* Sub-Navbar matching Data Science: Experiments, Modules, Tools, Code Editor */}
      <header className="pro-header-bar">
        <div className="pro-header-inner">
          <div
            className="header-brand-group"
            onClick={() => handleTabChange('modules')}
            style={{ cursor: 'pointer' }}
            title="Mohan Babu University — CLOUD COMPUTING"
          >
            <MbuLogo size={28} />
            <div className="header-brand-divider" />
            <div className="header-brand-text">
              <span className="header-brand-title">CLOUD COMPUTING</span>
            </div>
          </div>

          <nav className="header-nav-tabs">
            <button
              className={`header-tab-btn ${activeNavTab === 'experiments' ? 'active' : ''}`}
              onClick={() => handleTabChange('experiments')}
              title="Experiments"
            >
              <FlaskConical size={14} />
              <span>Experiments</span>
            </button>

            <button
              className={`header-tab-btn ${activeNavTab === 'modules' ? 'active' : ''}`}
              onClick={() => handleTabChange('modules')}
              title="Cloud Computing Modules"
            >
              <Layers size={14} />
              <span>Modules</span>
            </button>

            <button
              className={`header-tab-btn ${activeNavTab === 'tools' ? 'active' : ''}`}
              onClick={() => handleTabChange('tools')}
              title="Cloud Computing Tools"
            >
              <Wrench size={14} />
              <span>Tools</span>
            </button>

            <button
              className={`header-tab-btn ${activeNavTab === 'editor' ? 'active' : ''}`}
              onClick={() => handleTabChange('editor')}
              title="Code Editor"
            >
              <Code2 size={14} />
              <span>Code Editor</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="ds-container">
        {activeNavTab === 'experiments' && (
          <section className="empty-section-box">
            <div className="empty-section-icon">
              <FlaskConical size={32} />
            </div>
            <h1>Cloud Computing Experiments</h1>
            <p>This section is currently empty and will be added soon.</p>
          </section>
        )}

        {activeNavTab === 'modules' && <CloudModulesView />}

        {activeNavTab === 'tools' && <CloudToolsView />}

        {activeNavTab === 'editor' && (
          <section className="empty-section-box">
            <div className="empty-section-icon">
              <Code2 size={32} />
            </div>
            <h1>Cloud Computing Code Editor</h1>
            <p>This section is currently empty and will be added soon.</p>
          </section>
        )}
      </main>
    </div>
  );
}
