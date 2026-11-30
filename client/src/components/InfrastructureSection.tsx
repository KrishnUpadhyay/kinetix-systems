import React from 'react';

interface InfrastructureSectionProps {
  onArchitectInfrastructure: () => void;
}

const INFRA_FEATURES = [
  { label: 'Uptime SLA',     value: '99.9%',        note: 'Guaranteed' },
  { label: 'Response Time',  value: '<15ms',         note: 'Edge CDN' },
  { label: 'Security',       value: 'TLS 1.3',       note: 'Hardened' },
  { label: 'Backup Cycle',   value: 'Daily',         note: 'Offsite' },
  { label: 'Support',        value: '24/7',          note: 'On-Call' },
  { label: 'DDoS Shield',    value: 'Active',        note: 'Enterprise' },
];

const INFRA_SPECS = [
  { category: 'Web Hosting',         specs: ['SSD Storage', 'Free SSL', 'cPanel/Plesk', 'Daily Backups', '99.9% Uptime'] },
  { category: 'VPS Servers',         specs: ['Full Root Access', 'Custom OS', 'Dedicated RAM/CPU', 'Scalable Bandwidth', 'IPv4 + IPv6'] },
  { category: 'Dedicated Servers',   specs: ['Bare-Metal Performance', 'Enterprise Grade HDDs', 'Unmetered Traffic', 'Physical Isolation', 'RAID Config'] },
  { category: 'Domain & DNS',        specs: ['Domain Registration', 'DNS Management', 'WHOIS Privacy', 'Domain Transfer', 'Bulk Pricing'] },
];

export const InfrastructureSection: React.FC<InfrastructureSectionProps> = ({ onArchitectInfrastructure }) => {
  return (
    <section
      id="infrastructure"
      className="strip"
      style={{ background: '#262626', padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      <div className="editorial-container">

        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="index-label-acid">§03 — INFRASTRUCTURE</span>
          <div style={{ width: 32, height: 1, background: '#DDD0C8' }} />
        </div>

        <div
          className="grid gap-12 mb-12"
          style={{ gridTemplateColumns: 'minmax(0,1fr) auto', alignItems: 'end' }}
        >
          <h2
            className="display-section"
            style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', color: '#DDD0C8', maxWidth: 700 }}
          >
            Infrastructure That
            <br />
            <span
              style={{
                WebkitTextStroke: '2px rgba(221,208,200,0.45)',
                color: 'transparent',
                fontStyle: 'normal',
              }}
            >
              Never Sleeps
            </span>
          </h2>

          <button
            onClick={onArchitectInfrastructure}
            className="btn-acid hidden md:inline-flex"
          >
            Discuss Hosting →
          </button>
        </div>

        {/* Metrics strip */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            borderTop: '1px solid rgba(221,208,200,0.14)',
            borderBottom: '1px solid rgba(221,208,200,0.14)',
            marginBottom: '4rem',
          }}
        >
          {INFRA_FEATURES.map((feat, i) => (
            <div
              key={i}
              style={{
                padding: '1.75rem 1.5rem',
                borderRight: i < INFRA_FEATURES.length - 1 ? '1px solid rgba(221,208,200,0.12)' : 'none',
              }}
            >
              <div
                className="display-number"
                style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: '#DDD0C8' }}
              >
                {feat.value}
              </div>
              <div className="index-label mt-1">{feat.label}</div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.6rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'rgba(221,208,200,0.4)',
                  marginTop: 2,
                }}
              >
                {feat.note}
              </div>
            </div>
          ))}
        </div>

        {/* Infrastructure packages */}
        <div
          className="grid gap-0"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}
        >
          {INFRA_SPECS.map((pkg, i) => (
            <div
              key={i}
              style={{
                padding: '2rem',
                borderRight: i < INFRA_SPECS.length - 1 ? '1px solid rgba(221,208,200,0.12)' : 'none',
              }}
            >
              <div
                className="display-section"
                style={{ fontSize: '1.1rem', color: '#DDD0C8', marginBottom: 20 }}
              >
                {pkg.category}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {pkg.specs.map((spec, j) => (
                  <li
                    key={j}
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '0.83rem',
                      color: '#A69D97',
                      padding: '6px 0',
                      borderBottom: '1px solid rgba(221,208,200,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span style={{ color: '#DDD0C8', fontSize: '0.7rem' }}>—</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="md:hidden mt-8">
          <button
            onClick={onArchitectInfrastructure}
            className="btn-acid w-full justify-center"
          >
            Discuss Hosting →
          </button>
        </div>
      </div>
    </section>
  );
};
