import React from 'react';
import { Briefcase } from 'lucide-react';

export default function CareersPage() {
  return (
    <div className="portal-page">
      <section className="empty-section-box">
        <div className="empty-section-icon">
          <Briefcase size={32} />
        </div>
        <h1>Careers</h1>
        <p>This section is currently empty.</p>
      </section>
    </div>
  );
}
