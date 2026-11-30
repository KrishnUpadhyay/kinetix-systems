import React, { useState } from 'react';

interface CapabilitiesProps {
  onSelectService: (title: string) => void;
}

const SERVICES = [
  {
    idx: '01',
    category: 'Development',
    title: 'Web Development',
    tagline: 'Custom websites, portals, and web applications engineered for performance and conversion.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    idx: '02',
    category: 'Commerce',
    title: 'E-Commerce Platforms',
    tagline: 'Complete online stores with secure payments, inventory systems, and high-converting UX.',
    tags: ['Shopify', 'WooCommerce', 'Custom Cart', 'Stripe'],
  },
  {
    idx: '03',
    category: 'Mobile',
    title: 'Mobile Applications',
    tagline: 'iOS and Android apps with native performance and polished user experiences.',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
  },
  {
    idx: '04',
    category: 'Brand',
    title: 'UI/UX & Brand Design',
    tagline: 'Visual identities and interface design that make your product unforgettable.',
    tags: ['Figma', 'Design Systems', 'Logo', 'Guidelines'],
  },
  {
    idx: '05',
    category: 'Infrastructure',
    title: 'Cloud & Hosting',
    tagline: 'VPS, dedicated servers, managed hosting with 99.9% uptime SLA and 24/7 support.',
    tags: ['Linux VPS', 'cPanel', 'SSL', 'CDN'],
  },
  {
    idx: '06',
    category: 'Visibility',
    title: 'SEO & Digital Marketing',
    tagline: 'Technical SEO, content strategy, and paid campaigns that generate real pipeline.',
    tags: ['Technical SEO', 'Google Ads', 'Analytics', 'CRO'],
  },
  {
    idx: '07',
    category: 'Intelligence',
    title: 'AI & Automation',
    tagline: 'Custom AI integrations, chatbots, and business process automation that save thousands of hours.',
    tags: ['OpenAI API', 'LangChain', 'Zapier', 'Custom LLM'],
  },
  {
    idx: '08',
    category: 'Support',
    title: 'Maintenance & Support',
    tagline: 'Proactive monitoring, updates, security patching, and on-call technical support.',
    tags: ['24/7 Monitor', 'Security', 'Updates', 'SLA'],
  },
];

export const Capabilities: React.FC<CapabilitiesProps> = ({ onSelectService }) => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="strip"
      style={{ background: '#323232', padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      <div className="editorial-container">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="index-label-acid">§02 — CAPABILITIES</span>
              <div style={{ flex: 1, height: 1, background: '#DDD0C8', maxWidth: 48 }} />
            </div>
            <h2
              className="display-section"
              style={{
                fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                color: '#DDD0C8',
              }}
            >
              What We{' '}
              <span
                style={{
                  WebkitTextStroke: '2px #DDD0C8',
                  color: 'transparent',
                  fontStyle: 'normal',
                }}
              >
                Build
              </span>
            </h2>
          </div>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '0.9rem',
              color: '#A69D97',
              maxWidth: 340,
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            End-to-end digital services — from the first pixel to the last server rack.
          </p>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(221,208,200,0.14)', marginBottom: 0 }} />

        {/* Service strips */}
        <div>
          {SERVICES.map((svc) => (
            <div
              key={svc.idx}
              className="service-strip"
              style={{
                borderBottomColor: hovered === svc.idx ? '#DDD0C8' : 'rgba(221,208,200,0.12)',
              }}
              onMouseEnter={() => setHovered(svc.idx)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelectService(svc.title)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectService(svc.title)}
            >
              {/* Index */}
              <span
                className="display-number flex-shrink-0"
                style={{
                  fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                  color: hovered === svc.idx ? '#DDD0C8' : 'rgba(221,208,200,0.22)',
                  minWidth: 64,
                  transition: 'color 0.2s ease',
                }}
              >
                {svc.idx}
              </span>

              {/* Main content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <span
                    className="service-title"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 800,
                      fontSize: 'clamp(1.2rem, 2.5vw, 2rem)',
                      textTransform: 'uppercase',
                      color: hovered === svc.idx ? '#E9DFD8' : '#DDD0C8',
                      transition: 'color 0.2s ease',
                      lineHeight: 1.1,
                    }}
                  >
                    {svc.title}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.6rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      color: '#A69D97',
                      border: '1px solid rgba(221,208,200,0.2)',
                      padding: '2px 8px',
                    }}
                  >
                    {svc.category}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '0.85rem',
                    color: '#A69D97',
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {svc.tagline}
                </p>
              </div>

              {/* Tags — desktop */}
              <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
                {svc.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.62rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: '#A69D97',
                      padding: '4px 10px',
                      border: '1px solid rgba(221,208,200,0.12)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <span
                className="service-arrow"
                style={{
                  fontSize: '1.3rem',
                  color: hovered === svc.idx ? '#DDD0C8' : '#A69D97',
                  transition: 'transform 0.2s ease, color 0.2s ease',
                  transform: hovered === svc.idx ? 'translate(4px, -4px)' : 'none',
                }}
              >
                ↗
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
