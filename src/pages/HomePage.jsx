import React from 'react';
import {
  Cloud,
  BookOpen,
  FlaskConical,
  Trophy,
  FolderGit2,
  GraduationCap,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  Layers,
  Wrench,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { portalStudent } from '../data/portalData';

export default function HomePage({ onNavigate, onOpenSubject }) {
  const upcomingSections = [
    {
      key: 'hackathons',
      title: 'Hackathons',
      desc: 'Team challenges & national competitions (coming soon).',
      icon: Trophy,
      color: '#d97706'
    },
    {
      key: 'projects',
      title: 'Projects',
      desc: 'Student engineering builds showcase (coming soon).',
      icon: FolderGit2,
      color: '#7c3aed'
    },
    {
      key: 'skills',
      title: 'Skill Learn',
      desc: 'Guided technical skill tracks (coming soon).',
      icon: GraduationCap,
      color: '#059669'
    },
    {
      key: 'careers',
      title: 'Careers',
      desc: 'Placement readiness & opportunities (coming soon).',
      icon: Briefcase,
      color: '#e11d48'
    }
  ];

  return (
    <div className="portal-page home-page-v2">
      {/* 1. MODERN CLOUD & DATA SCIENCE HERO */}
      <section className="home-hero-v2">
        <div className="home-hero-bg-glow" />

        <div className="home-hero-grid">
          {/* Left Pitch */}
          <div className="home-hero-left">
            <div className="portal-hero-pill">
              <Sparkles size={14} />
              <span>Mohan Babu University • School of Computing</span>
            </div>

            <h1 className="home-hero-heading">
              Cloud Computing &amp;{' '}
              <span className="home-hero-gradient-text">Data Science</span>{' '}
              Academic Portal
            </h1>

            <p className="home-hero-subtext">
              A unified digital workspace bringing together structured{' '}
              <strong>Cloud Computing (22IT102003)</strong> coursework and tools with an
              interactive <strong>Data Science (22DS102)</strong> laboratory—built for seamless
              learning, experimentation, and academic growth.
            </p>

            <div className="portal-hero-actions">
              <button
                type="button"
                className="btn-primary-cloud"
                onClick={() => onNavigate('subjects')}
              >
                <BookOpen size={17} />
                <span>Explore Subjects</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                className="btn-secondary-cloud"
                onClick={() => onNavigate('cloud')}
              >
                <Cloud size={17} />
                <span>Open Cloud Computing</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Bento Stack */}
          <div className="home-hero-bento">
            <div
              className="bento-launch-tile cloud-tile"
              onClick={() => onNavigate('cloud')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate('cloud')}
            >
              <div className="bento-tile-icon cloud">
                <Cloud size={22} />
              </div>
              <div className="bento-tile-body">
                <span className="bento-tile-code">22IT102003 • ACTIVE</span>
                <h3>Cloud Computing</h3>
                <p>5 Modules • 8 Cloud Tools • Experiments &amp; Editor</p>
              </div>
              <ArrowRight size={18} className="bento-tile-arrow" />
            </div>

            <div
              className="bento-launch-tile ds-tile"
              onClick={() => onOpenSubject('data-science')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onOpenSubject('data-science')}
            >
              <div className="bento-tile-icon ds">
                <FlaskConical size={22} />
              </div>
              <div className="bento-tile-body">
                <span className="bento-tile-code">22DS102 • SUBJECTS</span>
                <h3>Data Science</h3>
                <p>10 Experiments • 36 Sub-Labs • 5 Modules • Code Editor</p>
              </div>
              <ArrowRight size={18} className="bento-tile-arrow" />
            </div>

            <div className="bento-mini-metrics">
              <div>
                <strong>2</strong>
                <span>Core Subjects</span>
              </div>
              <div>
                <strong>10</strong>
                <span>Total Modules</span>
              </div>
              <div>
                <strong>36</strong>
                <span>DS Practicals</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACTIVE SUBJECT PORTALS */}
      <section className="portal-section">
        <div className="portal-section-header">
          <h2>Active Academic Portals</h2>
          <p>Jump straight into either subject workspace inside this platform.</p>
        </div>

        <div className="home-featured-two-col">
          {/* Cloud Computing Card */}
          <div className="home-subject-card cloud-accent">
            <div className="home-sub-card-top">
              <div className="home-sub-icon cloud">
                <Cloud size={24} />
              </div>
              <span className="provider-badge">22IT102003</span>
            </div>

            <h3>Cloud Computing</h3>
            <p>
              Explore virtualization, cloud deployment &amp; service models, SOA, capacity planning,
              Google &amp; Microsoft Azure PaaS, and Amazon AWS IaaS services.
            </p>

            <div className="home-sub-features">
              <span><Layers size={15} /> 5 Syllabus Modules with Topic Breakdowns</span>
              <span><Wrench size={15} /> 8 Cloud Platforms &amp; CLI Tools</span>
              <span><CheckCircle2 size={15} /> Experiments &amp; Code Editor Workspace</span>
            </div>

            <div className="home-sub-card-footer">
              <button
                type="button"
                className="home-card-btn cloud"
                onClick={() => onNavigate('cloud')}
              >
                <span>Open Cloud Computing</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="home-card-btn-ghost"
                onClick={() => onOpenSubject('cloud-computing')}
              >
                Open via Subjects
              </button>
            </div>
          </div>

          {/* Data Science Card */}
          <div className="home-subject-card ds-accent">
            <div className="home-sub-card-top">
              <div className="home-sub-icon ds">
                <FlaskConical size={24} />
              </div>
              <span className="category-badge" style={{ background: '#ccfbf1', color: '#0f766e' }}>
                22DS102
              </span>
            </div>

            <h3>Data Science</h3>
            <p>
              Complete interactive Data Science environment featuring experiments from file ingestion
              and visualization to clustering and NLP emotion pipelines.
            </p>

            <div className="home-sub-features">
              <span><FlaskConical size={15} /> 10 Experiments &amp; 36 Practical Sub-Labs</span>
              <span><Layers size={15} /> 5 Curriculum Modules &amp; Tools Hub</span>
              <span><CheckCircle2 size={15} /> Visual Plots, Video Lectures &amp; Code Editor</span>
            </div>

            <div className="home-sub-card-footer">
              <button
                type="button"
                className="home-card-btn ds"
                onClick={() => onOpenSubject('data-science')}
              >
                <span>Open Data Science</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. UPCOMING SECTIONS & STUDENT PROFILE STRIP */}
      <section className="portal-section">
        <div className="portal-section-header">
          <h2>Upcoming Portal Sections</h2>
          <p>Additional student growth sections prepared in the top navigation bar.</p>
        </div>

        <div className="home-upcoming-grid">
          {upcomingSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.key}
                className="home-upcoming-card"
                onClick={() => onNavigate(sec.key)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onNavigate(sec.key)}
              >
                <div className="home-upcoming-top">
                  <div
                    className="home-upcoming-icon"
                    style={{ backgroundColor: `${sec.color}15`, color: sec.color }}
                  >
                    <Icon size={18} />
                  </div>
                  <span className="home-upcoming-pill">Coming Soon</span>
                </div>
                <h4>{sec.title}</h4>
                <p>{sec.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. STUDENT PROFILE QUICK ACCESS STRIP */}
      <section className="home-student-strip">
        <div className="home-student-left">
          <img
            src={portalStudent.photo}
            alt={portalStudent.name}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/mbu-emblem.png';
            }}
          />
          <div>
            <span className="home-student-badge-pill">
              <UserCheck size={13} /> Student Profile
            </span>
            <h3>{portalStudent.name}</h3>
            <p>
              {portalStudent.rollNo} • {portalStudent.section} • {portalStudent.university}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="home-profile-btn"
          onClick={() => onNavigate('profile')}
        >
          <span>View Profile &amp; Resume</span>
          <ArrowRight size={15} />
        </button>
      </section>
    </div>
  );
}
