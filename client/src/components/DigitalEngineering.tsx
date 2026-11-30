import React from 'react';

export const DigitalEngineering: React.FC = () => {
  const credentials = [
    { label: 'Founded',      value: '2016'                   },
    { label: 'Headquarters', value: 'India (Global Delivery)' },
    { label: 'Team Size',    value: '15+ Specialists'         },
    { label: 'Clients',      value: '40+ Active'              },
    { label: 'Industries',   value: '12 Verticals'            },
    { label: 'Languages',    value: '8 Supported'             },
  ];

  const techColumns = [
    { heading: 'Frontend', items: ['React / Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebGL / Three.js'] },
    { heading: 'Backend',  items: ['Node.js / Express', 'Python / Django', 'PHP / Laravel', 'REST & GraphQL APIs', 'Websockets', 'Microservices'] },
    { heading: 'Infra',    items: ['Linux VPS / Bare Metal', 'Docker & Kubernetes', 'AWS / GCP / Azure', 'Nginx / Apache', 'CI/CD Pipelines', 'Redis / RabbitMQ'] },
    { heading: 'Data',     items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis Cache', 'Elasticsearch', 'SQLite'] },
  ];

  return (
    <section
      id="about"
      className="strip"
      style={{ background: '#262626', padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      <div className="editorial-container">

        {/* Header label */}
        <div className="flex items-center gap-4 mb-12">
          <span className="index-label-acid">§06 — ABOUT</span>
          <div style={{ width: 32, height: 1, background: '#DDD0C8' }} />
        </div>

        {/* Two-column layout */}
        <div
          className="grid gap-16"
          style={{ gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,0.8fr)', alignItems: 'start' }}
        >
          {/* Left: Statement */}
          <div>
            <h2
              className="display-section"
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 3.8rem)',
                color: '#DDD0C8',
                marginBottom: '2rem',
                lineHeight: 0.95,
              }}
            >
              A technical studio
              <br />
              <span
                style={{
                  fontStyle: 'normal',
                  WebkitTextStroke: '1px rgba(221,208,200,0.4)',
                  color: 'transparent',
                }}
              >
                built for results.
              </span>
            </h2>

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.95rem',
                lineHeight: 1.8,
                color: '#A69D97',
                marginBottom: 24,
              }}
            >
              KINETIX Systems is an IT services and digital solutions company working with businesses
              of all sizes — from bootstrapped startups to established enterprises — to build digital
              infrastructure that drives real growth.
            </p>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.95rem',
                lineHeight: 1.8,
                color: '#A69D97',
                marginBottom: 32,
              }}
            >
              We are not a template shop. Every project starts with a conversation, proceeds through
              structured engineering, and ends with a product you can be proud of — delivered on time
              and built to last.
            </p>

            {/* Credentials grid */}
            <div
              className="grid"
              style={{
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                borderTop: '1px solid rgba(221,208,200,0.14)',
                paddingTop: '2rem',
                gap: 0,
              }}
            >
              {credentials.map((c, i) => (
                <div
                  key={i}
                  style={{
                    padding: '1rem 0',
                    borderRight: (i + 1) % 3 !== 0 && i !== credentials.length - 1 ? '1px solid rgba(221,208,200,0.1)' : 'none',
                    paddingRight: 16,
                    marginBottom: 8,
                  }}
                >
                  <div className="index-label" style={{ marginBottom: 4 }}>{c.label}</div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      color: '#DDD0C8',
                    }}
                  >
                    {c.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Tech stack columns */}
          <div
            className="hidden lg:grid"
            style={{
              gridTemplateColumns: '1fr 1fr',
              gap: 0,
              borderLeft: '1px solid rgba(221,208,200,0.14)',
              paddingLeft: '3rem',
            }}
          >
            {techColumns.map((col, ci) => (
              <div key={ci} style={{ marginBottom: '2rem' }}>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: '0.95rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: '#DDD0C8',
                    marginBottom: 12,
                  }}
                >
                  {col.heading}
                </div>
                {col.items.map((item, ii) => (
                  <div
                    key={ii}
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '0.8rem',
                      color: '#A69D97',
                      padding: '4px 0',
                      borderBottom: '1px solid rgba(221,208,200,0.08)',
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
