import React from 'react';
import { Trophy } from 'lucide-react';

export default function HackathonsPage() {
  return (
    <div className="portal-page">
      <section className="empty-section-box">
        <div className="empty-section-icon">
          <Trophy size={32} />
        </div>
        <h1>Hackathons</h1>
        <p>This section is currently empty.</p>
      </section>
    </div>
  );
}
