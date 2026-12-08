import React, { useState } from 'react';
import {
  Home,
  Cloud,
  BookOpen,
  Trophy,
  FolderGit2,
  GraduationCap,
  Briefcase,
  Menu,
  X
} from 'lucide-react';
import { portalStudent } from '../data/portalData';

const NAV_ITEMS = [
  { key: 'home', label: 'Home', icon: Home },
  { key: 'cloud', label: 'Cloud Computing', icon: Cloud },
  { key: 'subjects', label: 'Subjects', icon: BookOpen },
  { key: 'hackathons', label: 'Hackathons', icon: Trophy },
  { key: 'projects', label: 'Projects', icon: FolderGit2 },
  { key: 'skills', label: 'Skill Learn', icon: GraduationCap },
  { key: 'careers', label: 'Careers', icon: Briefcase }
];

export default function PortalNavbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (key) => {
    onNavigate(key);
    setMobileOpen(false);
  };

  return (
    <header className="portal-navbar">
      <div className="portal-navbar-inner">
        {/* Brand: Cloud Computing */}
        <div
          className="portal-brand"
          onClick={() => handleSelect('home')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleSelect('home')}
          title="Cloud Computing Portal"
        >
          <div className="portal-brand-logo-wrap">
            <img
              src="/mbu-university-logo.png"
              alt="MBU Mohan Babu University Logo"
              className="portal-brand-logo-img"
            />
          </div>
          <div className="portal-brand-text">
            <span className="portal-brand-title">Cloud Computing</span>
            <span className="portal-brand-sub">MBU • Academic Portal</span>
          </div>
        </div>

        {/* Center: Exact 7 Top Navigation Links */}
        <nav className="portal-nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                type="button"
                className={`portal-nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.key)}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Clickable Profile Picture (Opens Student Profile) & Mobile Toggle */}
        <div className="portal-navbar-actions">
          <button
            type="button"
            className={`portal-student-chip ${activePage === 'profile' ? 'active' : ''}`}
            onClick={() => handleSelect('profile')}
            title={`Student Profile — ${portalStudent.name} (${portalStudent.rollNo})`}
            aria-label="Open Student Profile"
          >
            <img
              src={portalStudent.photo}
              alt={portalStudent.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/mbu-emblem.png';
              }}
            />
          </button>

          <button
            type="button"
            className="portal-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="portal-mobile-drawer">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                type="button"
                className={`portal-mobile-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.key)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
