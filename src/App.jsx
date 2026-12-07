import React, { useState } from 'react';
import PortalNavbar from './components/PortalNavbar';
import HomePage from './pages/HomePage';
import CloudComputingPage from './pages/CloudComputingPage';
import SubjectsPage from './pages/SubjectsPage';
import HackathonsPage from './pages/HackathonsPage';
import ProjectsPage from './pages/ProjectsPage';
import SkillLearnPage from './pages/SkillLearnPage';
import CareersPage from './pages/CareersPage';
import StudentProfilePage from './ds-lab/components/StudentProfilePage';
import { defaultStudent, defaultExperiments } from './ds-lab/data/defaultData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedSubject, setSelectedSubject] = useState(null);

  const handleNavigate = (pageKey) => {
    setActivePage(pageKey);
    setSelectedSubject(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubject = (subjectId) => {
    setActivePage('subjects');
    setSelectedSubject(subjectId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="portal-shell">
      <PortalNavbar
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="portal-main">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenSubject={handleOpenSubject}
          />
        )}

        {activePage === 'cloud' && <CloudComputingPage />}

        {activePage === 'subjects' && (
          <SubjectsPage
            selectedSubject={selectedSubject}
            onSelectSubject={(subId) => {
              setSelectedSubject(subId);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activePage === 'hackathons' && <HackathonsPage />}

        {activePage === 'projects' && <ProjectsPage />}

        {activePage === 'skills' && <SkillLearnPage />}

        {activePage === 'careers' && <CareersPage />}

        {activePage === 'profile' && (
          <div className="portal-page">
            <StudentProfilePage
              student={defaultStudent}
              experiments={defaultExperiments}
            />
          </div>
        )}
      </main>

      <footer className="portal-footer">
        <div className="portal-footer-inner">
          <div>
            <strong>Cloud Computing Portal</strong>
            <span> • Mohan Babu University • Dept. of Data Science</span>
          </div>
          <div className="portal-footer-links">
            <button type="button" onClick={() => handleNavigate('home')}>Home</button>
            <button type="button" onClick={() => handleNavigate('cloud')}>Cloud Computing</button>
            <button type="button" onClick={() => handleNavigate('subjects')}>Subjects</button>
            <button type="button" onClick={() => handleNavigate('hackathons')}>Hackathons</button>
            <button type="button" onClick={() => handleNavigate('projects')}>Projects</button>
            <button type="button" onClick={() => handleNavigate('skills')}>Skill Learn</button>
            <button type="button" onClick={() => handleNavigate('careers')}>Careers</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
