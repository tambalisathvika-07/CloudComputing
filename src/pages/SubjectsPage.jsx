import React from 'react';
import {
  BookOpen,
  FlaskConical,
  Cloud,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  UserCheck
} from 'lucide-react';
import { subjectsCatalog, portalStudent } from '../data/portalData';
import DataScienceLabApp from '../ds-lab/DataScienceLabApp';
import CloudComputingPage from './CloudComputingPage';

export default function SubjectsPage({ selectedSubject, onSelectSubject }) {
  // Active Subject 1: Data Science Website inside Subjects
  if (selectedSubject === 'data-science') {
    return (
      <div className="subjects-ds-workspace">
        <div className="ds-embed-breadcrumb-bar">
          <div className="ds-embed-breadcrumb-inner">
            <div className="ds-embed-left">
              <button
                type="button"
                className="ds-back-subjects-btn"
                onClick={() => onSelectSubject(null)}
              >
                <ArrowLeft size={15} />
                <span>All Subjects</span>
              </button>
              <span className="ds-breadcrumb-sep">/</span>
              <span className="ds-breadcrumb-current">
                <FlaskConical size={15} />
                <span>22DS102 • Data Science</span>
              </span>
            </div>

            <a
              href={portalStudent.dsLabLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-standalone-link"
            >
              <span>Open Standalone Site</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <DataScienceLabApp />
      </div>
    );
  }

  // Active Subject 2: Cloud Computing Website inside Subjects
  if (selectedSubject === 'cloud-computing') {
    return (
      <div className="subjects-ds-workspace">
        <div className="ds-embed-breadcrumb-bar">
          <div className="ds-embed-breadcrumb-inner">
            <div className="ds-embed-left">
              <button
                type="button"
                className="ds-back-subjects-btn"
                onClick={() => onSelectSubject(null)}
              >
                <ArrowLeft size={15} />
                <span>All Subjects</span>
              </button>
              <span className="ds-breadcrumb-sep">/</span>
              <span className="ds-breadcrumb-current" style={{ color: '#0284c7' }}>
                <Cloud size={15} />
                <span>22IT102003 • Cloud Computing</span>
              </span>
            </div>
          </div>
        </div>

        <CloudComputingPage />
      </div>
    );
  }

  // Default Subjects Landing: Show BOTH Cloud Computing AND Data Science
  const cloudSubject = subjectsCatalog.find((s) => s.id === 'cloud-computing');
  const dsSubject = subjectsCatalog.find((s) => s.id === 'data-science');

  return (
    <div className="portal-page">
      <section className="page-header-banner teal-gradient">
        <div className="page-header-badge">
          <BookOpen size={15} />
          <span>Mohan Babu University • Integrated Subject Portals</span>
        </div>
        <h1>Subjects</h1>
        <p>
          Access both <strong>Cloud Computing (22IT102003)</strong> and our complete interactive{' '}
          <strong>Data Science</strong> website directly inside Subjects.
        </p>
      </section>

      <section className="portal-section">
        <div className="dual-subjects-grid">
          {/* Subject 1: Cloud Computing */}
          {cloudSubject && (
            <div className="ds-subject-card-pro cloud-theme-card">
              <div className="ds-spotlight-badges">
                <span className="spotlight-code">{cloudSubject.code}</span>
                <span className="spotlight-live-pill cloud-pill-color">Modules &amp; Tools Integrated</span>
                <span className="spotlight-credits">{cloudSubject.credits}</span>
              </div>

              <div className="subject-header-icon-row">
                <div className="sub-icon-badge cloud-icon-bg">
                  <Cloud size={24} />
                </div>
                <div>
                  <h2>{cloudSubject.title}</h2>
                </div>
              </div>

              <p className="ds-spotlight-desc">{cloudSubject.shortDesc}</p>

              <div className="sub-highlights-list">
                {cloudSubject.highlights.map((h) => (
                  <div key={h} className="ds-highlight-item cloud-hl-text">
                    <CheckCircle2 size={16} />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="ds-spotlight-actions">
                <button
                  type="button"
                  className="btn-primary-cloud"
                  onClick={() => onSelectSubject('cloud-computing')}
                >
                  <Cloud size={17} />
                  <span>Open Cloud Computing</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Subject 2: Data Science */}
          {dsSubject && (
            <div className="ds-subject-card-pro ds-theme-card">
              <div className="ds-spotlight-badges">
                <span className="spotlight-code">{dsSubject.code}</span>
                <span className="spotlight-live-pill">Full Website Integrated</span>
                <span className="spotlight-credits">{dsSubject.credits}</span>
              </div>

              <div className="subject-header-icon-row">
                <div className="sub-icon-badge ds-icon-bg">
                  <FlaskConical size={24} />
                </div>
                <div>
                  <h2>{dsSubject.title}</h2>
                  <span className="sub-instructor-meta">
                    <UserCheck size={13} /> {dsSubject.instructor} • {dsSubject.semester}
                  </span>
                </div>
              </div>

              <p className="ds-spotlight-desc">{dsSubject.shortDesc}</p>

              <div className="sub-highlights-list">
                {dsSubject.highlights.map((h) => (
                  <div key={h} className="ds-highlight-item">
                    <CheckCircle2 size={16} />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="ds-spotlight-actions">
                <button
                  type="button"
                  className="btn-primary-ds"
                  onClick={() => onSelectSubject('data-science')}
                >
                  <FlaskConical size={17} />
                  <span>Open Data Science Website</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href={dsSubject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-ds"
                >
                  <span>Standalone URL</span>
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
