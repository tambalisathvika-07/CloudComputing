import React, { useState } from 'react';
import {
  BookOpen, Layers, Clock, Award, CheckCircle2,
  ArrowRight, ArrowLeft, Search, Terminal,
  FileText, Download, Printer,
  Sparkles, Check, ChevronRight, X, Cloud,
  GraduationCap, HelpCircle, Server, Cpu, Database
} from 'lucide-react';
import { cloudComputingModules } from '../data/cloudModulesData';

export default function CloudModulesView() {
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [moduleSearchQuery, setModuleSearchQuery] = useState('');
  const [topicSearchQuery, setTopicSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [downloadSuccess, setDownloadSuccess] = useState('');

  const activeModule = selectedModuleId
    ? cloudComputingModules.find((m) => m.id === selectedModuleId)
    : null;

  const filteredModules = cloudComputingModules.filter((mod) => {
    if (!moduleSearchQuery.trim()) return true;
    const q = moduleSearchQuery.toLowerCase();
    return (
      mod.title.toLowerCase().includes(q) ||
      mod.shortDescription.toLowerCase().includes(q) ||
      mod.importantTopics.some((t) => t.toLowerCase().includes(q)) ||
      mod.topics.some((t) => t.title.toLowerCase().includes(q))
    );
  });

  const filteredTopics = activeModule
    ? activeModule.topics.filter((top) => {
        if (!topicSearchQuery.trim()) return true;
        const q = topicSearchQuery.toLowerCase();
        return (
          top.title.toLowerCase().includes(q) ||
          top.shortDescription.toLowerCase().includes(q) ||
          (top.concept && top.concept.toLowerCase().includes(q))
        );
      })
    : [];

  const handleDownloadNotes = (mod) => {
    const textContent = `================================================================================
MOHAN BABU UNIVERSITY (MBU) — SCHOOL OF COMPUTING (DEPT. OF DATA SCIENCE)
OFFICIAL COURSE MODULE NOTES & SYLLABUS (CLOUD COMPUTING - 22IT102003)
================================================================================
Module:         ${mod.number}: ${mod.displayTitle || mod.title}
Course Code:    ${mod.code}
Credits/Notes:  ${mod.credits}
Duration:       ${mod.duration}
Level:          ${mod.level}
Department:     ${mod.department}
Institution:    ${mod.institution}
Prerequisites:  ${mod.prerequisites.join(', ')}
--------------------------------------------------------------------------------

1. EXECUTIVE MODULE SUMMARY:
${mod.summary}

--------------------------------------------------------------------------------
2. DETAILED LECTURE TOPICS (${mod.topics.length} TOPICS):

${mod.topics.map((t) => `[Topic ${t.number}] ${t.title}
Description: ${t.shortDescription}
Concept:     ${t.concept}
Key Points:
${(t.keyPoints || []).map((kp) => `  • ${kp}`).join('\n')}
Syntax/Architecture: ${t.formulaOrSyntax || 'N/A'}
Application:         ${t.realWorldApplication || 'N/A'}
--------------------------------------------------------------------------------`).join('\n\n')}

================================================================================
Mohan Babu University — Cloud Computing (22IT102003) • AY 2025–2026
================================================================================`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `22IT102003_${mod.number.replace(/\s+/g, '_')}_Notes.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(`Downloaded Study Notes for ${mod.number}`);
    setTimeout(() => setDownloadSuccess(''), 3000);
  };

  const getThemeClass = (modId) => {
    switch (modId) {
      case 'mod-1': return 'theme-teal';
      case 'mod-2': return 'theme-indigo';
      case 'mod-3': return 'theme-emerald';
      case 'mod-4': return 'theme-amber';
      case 'mod-5': return 'theme-purple';
      default: return 'theme-indigo';
    }
  };

  const getThemeButtonClass = (modId) => {
    switch (modId) {
      case 'mod-1': return 'teal';
      case 'mod-2': return 'indigo';
      case 'mod-3': return 'emerald';
      case 'mod-4': return 'amber';
      case 'mod-5': return 'purple';
      default: return 'indigo';
    }
  };

  const getModuleIcon = (modId, primaryColor) => {
    switch (modId) {
      case 'mod-1': return <Cloud size={24} style={{ color: primaryColor }} />;
      case 'mod-2': return <Cpu size={24} style={{ color: primaryColor }} />;
      case 'mod-3': return <Server size={24} style={{ color: primaryColor }} />;
      case 'mod-4': return <Sparkles size={24} style={{ color: primaryColor }} />;
      case 'mod-5': return <Database size={24} style={{ color: primaryColor }} />;
      default: return <Layers size={24} style={{ color: primaryColor }} />;
    }
  };

  // ==========================================================================
  // VIEW A: DEDICATED MODULE DETAIL PAGE
  // ==========================================================================
  if (activeModule) {
    const themeClass = getThemeClass(activeModule.id);

    return (
      <div className="pro-modules-page">
        {/* Breadcrumb Navigation Bar */}
        <div className="pro-nav-breadcrumb-bar">
          <button
            className="pro-back-btn"
            onClick={() => {
              setSelectedModuleId(null);
              setTopicSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            title="Return to Cloud Modules Overview"
          >
            <ArrowLeft size={16} />
            <span>Back to All Modules</span>
          </button>

          <div className="breadcrumb-trail">
            <span
              className="crumb"
              onClick={() => {
                setSelectedModuleId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{ cursor: 'pointer' }}
            >
              Cloud Modules
            </span>
            <ChevronRight size={13} className="crumb-arrow" />
            <span className="crumb active">{activeModule.number}</span>
          </div>
        </div>

        {/* 1. MODULE HERO HEADER */}
        <header className={`module-hero-banner ${themeClass}`}>
          <div className="module-hero-glow-layer" />

          <div className="module-hero-content">
            <div className="module-hero-top-row">
              <div className="module-id-badge">
                <span className="module-pill-num">{activeModule.number}</span>
                <span className="module-pill-divider">•</span>
                <span className="module-pill-code">{activeModule.code}</span>
              </div>
              <div className="module-progress-chip">
                <CheckCircle2 size={13} style={{ color: '#10b981' }} />
                <span>Curriculum Status: <strong>{activeModule.defaultProgress}% Covered</strong></span>
              </div>
            </div>

            <h1 className="module-hero-title">{activeModule.title}</h1>
            <p className="module-hero-desc">{activeModule.shortDescription}</p>

            {/* Academic Spec Meta */}
            <div className="module-hero-meta-row">
              <span className="module-meta-item">
                <Clock size={13} />
                <span>{activeModule.duration}</span>
              </span>
              <span className="module-meta-item">
                <Award size={13} />
                <span>{activeModule.credits}</span>
              </span>
              <span className="module-meta-item">
                <GraduationCap size={13} />
                <span>{activeModule.level}</span>
              </span>
              <span className="module-meta-item">
                <BookOpen size={13} />
                <span>{activeModule.topics.length} Prescribed Topics</span>
              </span>
            </div>

            {/* Action Bar */}
            <div className="module-hero-actions-bar">
              <button
                className="btn-primary"
                onClick={() => handleDownloadNotes(activeModule)}
                title="Download Module Study Notes (.txt)"
              >
                <Download size={15} />
                <span>Download Notes &amp; Syllabus</span>
              </button>

              <button
                className="btn-secondary"
                onClick={() => window.print()}
                title="Print or Save as PDF"
              >
                <Printer size={15} />
                <span>Print Module</span>
              </button>

              {downloadSuccess && (
                <span className="download-feedback-pill">
                  <Check size={13} />
                  <span>{downloadSuccess}</span>
                </span>
              )}
            </div>
          </div>
        </header>

        {/* 2. ALL TOPICS (EVERY TOPIC DISPLAYED AS A CLICKABLE CARD) */}
        <section className="module-topics-section">
          <div className="topics-header-bar">
            <div>
              <h2 className="section-title-sm">
                <Layers size={17} style={{ color: activeModule.theme.primaryColor }} />
                <span>Curriculum Topics ({activeModule.topics.length} Total)</span>
              </h2>
              <p className="section-subtitle-sm">
                Click on any topic or press <strong>"Learn More"</strong> to view definitions, key points, architecture syntax, and real-world cloud applications.
              </p>
            </div>

            {/* Quick Topic Search */}
            <div className="search-input-wrapper" style={{ minWidth: '240px', maxWidth: '320px' }}>
              <Search className="search-input-icon" size={14} />
              <input
                type="text"
                className="search-input"
                placeholder={`Search ${activeModule.topics.length} topics...`}
                value={topicSearchQuery}
                onChange={(e) => setTopicSearchQuery(e.target.value)}
              />
              {topicSearchQuery && (
                <button
                  className="clear-search-btn-inside"
                  onClick={() => setTopicSearchQuery('')}
                  title="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Topics Grid */}
          <div className="topics-list-grid">
            {filteredTopics.map((topic) => (
              <article
                key={topic.number}
                className="pro-card topic-card-item"
                onClick={() => setSelectedTopic(topic)}
              >
                <div className="topic-card-top">
                  <span className="topic-num-badge">
                    Topic {topic.number < 10 ? `0${topic.number}` : topic.number}
                  </span>
                  <span className="topic-code-tag">{topic.code}</span>
                </div>

                <h3 className="topic-item-title">{topic.title}</h3>
                <p className="topic-item-desc">{topic.shortDescription}</p>

                <div className="topic-item-footer">
                  <button
                    className="topic-learn-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTopic(topic);
                    }}
                    title={`Study ${topic.title}`}
                  >
                    <span>Learn More</span>
                    <ArrowRight size={13} className="learn-arrow-icon" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredTopics.length === 0 && (
            <div className="pro-empty-state">
              <HelpCircle size={40} style={{ color: '#94a3b8' }} />
              <h3>No topics matched "{topicSearchQuery}"</h3>
              <p>Try clearing your search keyword to view all {activeModule.topics.length} topics.</p>
              <button
                className="btn-secondary"
                style={{ marginTop: '0.75rem' }}
                onClick={() => setTopicSearchQuery('')}
              >
                Clear Topic Search
              </button>
            </div>
          )}
        </section>

        {/* 3. TOPIC DETAIL "LEARN MORE" MODAL */}
        {selectedTopic && (
          <div className="modal-overlay" onClick={() => setSelectedTopic(null)}>
            <div
              className="modal-container topic-modal-container"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="topic-modal-header">
                <div className="topic-modal-title-col">
                  <div className="topic-modal-meta">
                    <span className="modal-badge-tag">{activeModule.number}</span>
                    <span className="pill-divider">•</span>
                    <span className="modal-badge-tag">Topic {selectedTopic.number}</span>
                    <span className="pill-divider">•</span>
                    <span className="modal-badge-tag">{selectedTopic.code}</span>
                  </div>
                  <h2 className="topic-modal-title">{selectedTopic.title}</h2>
                </div>
                <button
                  className="modal-close-btn"
                  onClick={() => setSelectedTopic(null)}
                  title="Close Topic Modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="topic-modal-body">
                <div className="topic-modal-section">
                  <h4 className="topic-modal-subtitle">
                    <BookOpen size={15} style={{ color: activeModule.theme.primaryColor }} />
                    <span>Core Concept &amp; Definition</span>
                  </h4>
                  <p className="topic-modal-text">{selectedTopic.concept}</p>
                </div>

                {selectedTopic.keyPoints && selectedTopic.keyPoints.length > 0 && (
                  <div className="topic-modal-section">
                    <h4 className="topic-modal-subtitle">
                      <CheckCircle2 size={15} style={{ color: '#10b981' }} />
                      <span>Key Takeaways &amp; Principles</span>
                    </h4>
                    <ul className="topic-takeaways-list">
                      {selectedTopic.keyPoints.map((pt, i) => (
                        <li key={i} className="takeaway-item">
                          <span className="takeaway-bullet">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedTopic.formulaOrSyntax && (
                  <div className="topic-modal-section">
                    <h4 className="topic-modal-subtitle">
                      <Terminal size={15} style={{ color: '#38bdf8' }} />
                      <span>Architecture, Commands &amp; Syntax</span>
                    </h4>
                    <div className="topic-formula-box">
                      <code>{selectedTopic.formulaOrSyntax}</code>
                    </div>
                  </div>
                )}

                {selectedTopic.realWorldApplication && (
                  <div className="topic-modal-section">
                    <h4 className="topic-modal-subtitle">
                      <Sparkles size={15} style={{ color: '#f59e0b' }} />
                      <span>Real-World Cloud Application</span>
                    </h4>
                    <p className="topic-modal-app-text">{selectedTopic.realWorldApplication}</p>
                  </div>
                )}
              </div>

              <div className="topic-modal-footer">
                <div className="topic-modal-nav-row">
                  {selectedTopic.number > 1 && (
                    <button
                      className="btn-secondary"
                      onClick={() => {
                        const prev = activeModule.topics.find((t) => t.number === selectedTopic.number - 1);
                        if (prev) setSelectedTopic(prev);
                      }}
                    >
                      <ArrowLeft size={13} />
                      <span>Previous Topic</span>
                    </button>
                  )}

                  {selectedTopic.number < activeModule.topics.length && (
                    <button
                      className="btn-primary"
                      onClick={() => {
                        const next = activeModule.topics.find((t) => t.number === selectedTopic.number + 1);
                        if (next) setSelectedTopic(next);
                      }}
                    >
                      <span>Next Topic</span>
                      <ArrowRight size={13} />
                    </button>
                  )}
                </div>

                <button className="btn-secondary" onClick={() => setSelectedTopic(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================================================
  // VIEW B: MAIN CLOUD MODULES OVERVIEW PAGE
  // ==========================================================================
  return (
    <div className="pro-modules-page">
      {/* 1. TOP OVERVIEW BANNER */}
      <section className="modules-main-banner">
        <div className="banner-top-meta">
          <div className="banner-badge-tag">
            <GraduationCap size={14} />
            <span>MOHAN BABU UNIVERSITY • CLOUD COMPUTING (22IT102003)</span>
          </div>
          <div className="banner-status-tag">
            <span className="status-ping-dot" />
            <span>AY 2025–2026 Prescribed Curriculum</span>
          </div>
        </div>

        <h1 className="modules-main-title">Cloud Computing Academic Modules</h1>
        <p className="modules-main-desc">
          Structured university lecture coursework across Virtualization, Cloud Models, SOA &amp; Capacity Planning, PaaS (Google App Engine &amp; Microsoft Azure), and IaaS (AWS EC2, EBS, S3 &amp; RDS). Based directly on your uploaded notes and course handout.
        </p>

        {/* Search Bar & Stats Strip */}
        <div className="modules-banner-toolbar">
          <div className="search-input-wrapper" style={{ flex: 1, maxWidth: '420px' }}>
            <Search className="search-input-icon" size={16} />
            <input
              type="text"
              className="search-input"
              placeholder="Search modules, AWS, Azure, hypervisors, or topics..."
              value={moduleSearchQuery}
              onChange={(e) => setModuleSearchQuery(e.target.value)}
            />
            {moduleSearchQuery && (
              <button
                className="clear-search-btn-inside"
                onClick={() => setModuleSearchQuery('')}
                title="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="modules-stat-counter">
            <span className="stat-counter-num">{cloudComputingModules.length}</span>
            <span className="stat-counter-label">Core Modules Cataloged</span>
          </div>
        </div>
      </section>

      {/* 2. MODULE CARDS GRID */}
      <section className="modules-cards-container">
        <div className="modules-cards-grid">
          {filteredModules.map((module) => {
            const iconComponent = getModuleIcon(module.id, module.theme.primaryColor);

            return (
              <article
                key={module.id}
                className={`pro-card module-overview-card ${getThemeClass(module.id)}`}
              >
                <div
                  className="card-top-accent-line"
                  style={{ background: module.theme.primaryColor }}
                />

                <div className="module-card-body">
                  <div className="module-card-header">
                    <div className="module-card-badge-group">
                      <div className="module-card-icon-frame">{iconComponent}</div>
                      <div>
                        <span className="module-card-num-label">{module.number}</span>
                        <span className="module-card-code-label">{module.code}</span>
                      </div>
                    </div>

                    <div className="module-card-topics-count">
                      <span className="count-num">{module.topics.length}</span>
                      <span className="count-label">Topics</span>
                    </div>
                  </div>

                  <h2
                    className="module-card-title"
                    onClick={() => {
                      setSelectedModuleId(module.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {module.title}
                  </h2>

                  <p className="module-card-desc">{module.summary}</p>

                  <div className="module-card-progress-box">
                    <div className="progress-label-row">
                      <span className="progress-title">Curriculum Progress</span>
                      <span className="progress-percentage">{module.defaultProgress}%</span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${module.defaultProgress}%`,
                          background: `linear-gradient(90deg, ${module.theme.primaryColor} 0%, ${module.theme.accentColor} 100%)`
                        }}
                      />
                    </div>
                  </div>

                  <div className="module-card-important-topics">
                    <span className="important-topics-heading">Key Topics Covered:</span>
                    <ul className="important-topics-list">
                      {module.importantTopics.map((topicName, idx) => (
                        <li key={idx} className="important-topic-item">
                          <span
                            className="important-topic-dot"
                            style={{ background: module.theme.primaryColor }}
                          />
                          <span>{topicName}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="module-card-footer">
                    <div className="module-card-credits">
                      <Clock size={12} />
                      <span>{module.duration.split('•')[0].trim()}</span>
                      <span className="footer-meta-divider">•</span>
                      <span>{module.credits}</span>
                    </div>

                    <button
                      className={`module-explore-btn ${getThemeButtonClass(module.id)}`}
                      onClick={() => {
                        setSelectedModuleId(module.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      title={`Explore ${module.title}`}
                    >
                      <span>Explore Module</span>
                      <ArrowRight size={14} className="explore-arrow" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredModules.length === 0 && (
          <div className="pro-empty-state">
            <BookOpen size={44} style={{ color: '#94a3b8' }} />
            <h3>No modules matched your search</h3>
            <p>No coursework modules found for "{moduleSearchQuery}". Try clearing the search query.</p>
            <button
              className="btn-secondary"
              style={{ marginTop: '0.75rem' }}
              onClick={() => setModuleSearchQuery('')}
            >
              Clear Search Filter
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
