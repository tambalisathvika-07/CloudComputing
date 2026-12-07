import React from 'react';
import { FolderGit2 } from 'lucide-react';

export default function ProjectsPage() {
  return (
    <div className="portal-page">
      <section className="empty-section-box">
        <div className="empty-section-icon">
          <FolderGit2 size={32} />
        </div>
        <h1>Projects</h1>
        <p>This section is currently empty.</p>
      </section>
    </div>
  );
}
