import React from 'react';

interface OurWorkProps {
  onInquireProject: (title: string) => void;
}

const PROJECTS = [
  {
    num: '001',
    title: 'Meridian Logistics Dashboard',
    category: 'Web App / Dashboard',
    tech: 'React + Node.js + PostgreSQL',
    year: '2025',
    outcome: '3× faster order processing',
  },
  {
    num: '002',
    title: 'Bloom Organics E-Commerce',
    category: 'E-Commerce',
    tech: 'WooCommerce + Custom Theme',
    year: '2025',
    outcome: '68% increase in conversions',
  },
  {
    num: '003',
    title: 'HealthPath Patient Portal',
    category: 'Web Portal',
    tech: 'Next.js + MongoDB + Auth',
    year: '2024',
    outcome: '12k active users onboarded',
  },
  {
    num: '004',
    title: 'PrimeEstate Property Platform',
    category: 'Real Estate Platform',
    tech: 'React + Express + Mapbox',
    year: '2024',
    outcome: '200+ listings in 30 days',
  },
  {
    num: '005',
    title: 'LearnArc EdTech Platform',
    category: 'E-Learning / LMS',
    tech: 'React + Django + AWS S3',
    year: '2024',
    outcome: '5,000 course enrollments',
  },
  {
    num: '006',
    title: 'Velo Superbike Brand Site',
    category: 'Brand Website',
    tech: 'HTML + GSAP + Vite',
    year: '2023',
    outcome: '98 Lighthouse score',
  },
];

export const OurWork: React.FC<OurWorkProps> = ({ onInquireProject }) => {
  return (
    <section
      id="work"
      className="strip"
      style={{ background: '#DDD0C8', color: '#323232', padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      <div className="editorial-container">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-0">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.65rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#5C5753',
                }}
              >
                §04 — SELECTED WORK
              </span>
              <div style={{ width: 32, height: 1, background: '#323232' }} />
            </div>
            <h2
              className="display-section"
              style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', color: '#323232' }}
            >
              Projects That{' '}
              <span style={{ fontStyle: 'normal', fontWeight: 300 }}>Delivered</span>
            </h2>
          </div>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '0.9rem',
              color: '#5C5753',
              maxWidth: 300,
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Results-focused work across industries, from MVP to enterprise scale.
          </p>
        </div>

        {/* Column headers */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: '80px 1fr 160px 80px 80px',
            gap: 24,
            padding: '1.5rem 0 0.75rem',
            borderBottom: '1px solid rgba(50,50,50,0.18)',
            marginTop: '3rem',
          }}
        >
          {['#', 'Project', 'Category', 'Year', ''].map((h, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.6rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#5C5753',
              }}
            >
              {h}
            </span>
          ))}
        </div>

        {/* Project rows */}
        {PROJECTS.map((p, i) => (
          <div
            key={i}
            onClick={() => onInquireProject(p.title)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onInquireProject(p.title)}
            className="grid group cursor-pointer"
            style={{
              gridTemplateColumns: '80px 1fr 160px 80px 80px',
              gap: 24,
              padding: '1.5rem 0',
              borderBottom: '1px solid rgba(50,50,50,0.12)',
              transition: 'background 0.2s ease, padding 0.2s ease, color 0.2s ease',
              alignItems: 'center',
              color: '#323232',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.paddingLeft = '12px';
              (e.currentTarget as HTMLElement).style.background = '#323232';
              (e.currentTarget as HTMLElement).style.color = '#DDD0C8';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.paddingLeft = '0';
              (e.currentTarget as HTMLElement).style.background = 'transparent';
              (e.currentTarget as HTMLElement).style.color = '#323232';
            }}
          >
            <span
              className="display-number"
              style={{ fontSize: '1rem', opacity: 0.65, fontStyle: 'normal' }}
            >
              {p.num}
            </span>
            <div>
              <div
                className="display-section"
                style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.4rem)', lineHeight: 1.2 }}
              >
                {p.title}
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.65rem',
                  letterSpacing: '0.1em',
                  opacity: 0.75,
                  marginTop: 4,
                }}
              >
                {p.outcome}
              </div>
            </div>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.8rem',
                opacity: 0.75,
              }}
            >
              {p.category}
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                opacity: 0.75,
              }}
            >
              {p.year}
            </span>
            <span style={{ fontSize: '1.1rem', opacity: 0.75 }}>↗</span>
          </div>
        ))}

        {/* Footer CTA */}
        <div
          style={{
            paddingTop: '3rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '0.9rem',
              color: '#5C5753',
              margin: 0,
            }}
          >
            Have a project in mind?
          </p>
          <button
            onClick={() => onInquireProject('General Inquiry')}
            className="btn-dark"
          >
            Start a Similar Project →
          </button>
        </div>
      </div>
    </section>
  );
};
