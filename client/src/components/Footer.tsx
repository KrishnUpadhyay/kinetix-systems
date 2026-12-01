import React from 'react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenLeadsInspector?: () => void;
  onSelectService: (service: string) => void;
}

const LINK_COLUMNS = [
  {
    heading: 'Services',
    links: [
      'Web Development',
      'E-Commerce',
      'Mobile Apps',
      'UI/UX Design',
      'Cloud Hosting',
      'SEO & Marketing',
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About KINETIX', href: '#about'    },
      { label: 'Our Work',      href: '#work'     },
      { label: 'Our Process',   href: '#process'  },
      { label: 'Contact Us',    href: '#contact'  },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'WhatsApp',  href: 'https://wa.me/918780208759',              external: true },
      { label: 'Call',      href: 'tel:+918780208759',                       external: false },
      { label: 'Email',     href: 'mailto:hello@kinetixsystems.in',          external: true },
      { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/krishn-upadhyay-93b459248', external: true },
      { label: 'GitHub',    href: 'https://github.com/KrishnUpadhyay',       external: true },
    ],
  },
];

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onOpenTerms,
  onOpenLeadsInspector,
  onSelectService,
}) => {
  const year = new Date().getFullYear();

  const linkStyle: React.CSSProperties = {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.82rem',
    color: '#A69D97',
    textDecoration: 'none',
    display: 'block',
    padding: '5px 0',
    transition: 'color 0.2s ease',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    textAlign: 'left',
  };

  return (
    <footer
      style={{
        background: '#262626',
        borderTop: '1px solid rgba(221,208,200,0.12)',
      }}
    >
      <div className="editorial-container">

        {/* Top block */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 lg:gap-12"
          style={{
            padding: 'clamp(3rem, 6vh, 5rem) 0',
            borderBottom: '1px solid rgba(221,208,200,0.12)',
          }}
        >
          {/* Brand column */}
          <div>
            <div
              className="display-hero"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 900,
                fontStyle: 'normal',
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                textTransform: 'uppercase',
                color: '#DDD0C8',
                lineHeight: 1,
                marginBottom: '1.5rem',
              }}
            >
              KINETIX<span style={{ opacity: 0.6 }}>.</span>
            </div>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.85rem',
                lineHeight: 1.7,
                color: '#A69D97',
                maxWidth: 280,
                margin: '0 0 2rem',
              }}
            >
              Engineering what's next — web, mobile, cloud, and everything in between.
              Built for businesses that refuse to settle.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span className="index-label-acid pulse-dot">● OPEN FOR NEW PROJECTS</span>
              <a
                href="mailto:hello@kinetixsystems.in"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.85rem', color: '#DDD0C8', textDecoration: 'none' }}
              >
                hello@kinetixsystems.in
              </a>
            </div>
          </div>

          {/* Services column */}
          <div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#DDD0C8',
                marginBottom: 16,
              }}
            >
              {LINK_COLUMNS[0].heading}
            </div>
            {(LINK_COLUMNS[0].links as string[]).map((svc) => (
              <button
                key={svc}
                onClick={() => onSelectService(svc)}
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#DDD0C8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A69D97')}
              >
                {svc}
              </button>
            ))}
          </div>

          {/* Company column */}
          <div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#DDD0C8',
                marginBottom: 16,
              }}
            >
              {LINK_COLUMNS[1].heading}
            </div>
            {(LINK_COLUMNS[1].links as { label: string; href: string }[]).map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#DDD0C8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A69D97')}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.querySelector(link.href);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Connect column */}
          <div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#DDD0C8',
                marginBottom: 16,
              }}
            >
              {LINK_COLUMNS[2].heading}
            </div>
            {(LINK_COLUMNS[2].links as { label: string; href: string; external?: boolean }[]).map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#DDD0C8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A69D97')}
              >
                {link.label} {link.external ? '↗' : ''}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            padding: '1.5rem 0',
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.65rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#A69D97',
            }}
          >
            © {year} KINETIX Systems. All rights reserved.
          </span>

          <div style={{ display: 'flex', gap: 24 }}>
            <button
              onClick={onOpenPrivacy}
              style={{ ...linkStyle, padding: 0, fontSize: '0.65rem', fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', letterSpacing: '0.1em' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#DDD0C8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#A69D97')}
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenTerms}
              style={{ ...linkStyle, padding: 0, fontSize: '0.65rem', fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', letterSpacing: '0.1em' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#DDD0C8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#A69D97')}
            >
              Terms of Service
            </button>
            {onOpenLeadsInspector && (
              <button
                onClick={onOpenLeadsInspector}
                style={{ ...linkStyle, padding: 0, fontSize: '0.65rem', fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(221,208,200,0.22)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#DDD0C8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(221,208,200,0.22)')}
              >
                [admin]
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
