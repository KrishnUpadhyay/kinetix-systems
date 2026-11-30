import React from 'react';

/* ========================================================
   MANIFESTO — Warm Beige (#DDD0C8) × Dark Grey (#323232)
   ======================================================== */

export const Manifesto: React.FC = () => {
  return (
    <section
      id="manifesto"
      className="strip"
      style={{ background: '#DDD0C8', color: '#323232', padding: 'clamp(4rem, 10vh, 9rem) 0' }}
    >
      <div className="editorial-container">

        {/* Label */}
        <div className="flex items-center gap-4 mb-10">
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#5C5753',
            }}
          >
            §01 — MANIFESTO
          </span>
          <div style={{ flex: 1, height: 1, background: 'rgba(50,50,50,0.16)' }} />
        </div>

        <div className="grid gap-12" style={{ gridTemplateColumns: 'minmax(0,1fr)' }}>

          {/* Big statement */}
          <h2
            className="display-section"
            style={{
              fontSize: 'clamp(2.2rem, 6vw, 6rem)',
              color: '#323232',
              maxWidth: '1000px',
              lineHeight: 0.95,
            }}
          >
            We don't sell websites.
            <br />
            <span style={{ color: '#5C5753', fontStyle: 'normal', fontWeight: 300 }}>
              We engineer growth engines.
            </span>
          </h2>

          {/* Two-column supporting text + large numeral */}
          <div
            className="grid gap-12 items-end"
            style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }}
          >
            <div
              className="grid gap-8"
              style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}
            >
              <div>
                <div
                  style={{
                    width: 24,
                    height: 2,
                    background: '#323232',
                    marginBottom: 16,
                  }}
                />
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.95rem', lineHeight: 1.7, color: '#323232', margin: 0 }}>
                  Every business deserves technology that actually works — fast, reliable, and built for the future. KINETIX exists to make that accessible.
                </p>
              </div>
              <div>
                <div
                  style={{
                    width: 24,
                    height: 2,
                    background: '#323232',
                    marginBottom: 16,
                  }}
                />
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.95rem', lineHeight: 1.7, color: '#323232', margin: 0 }}>
                  From startups launching their first product to enterprises re-engineering their stack, we deliver with precision, speed, and accountability.
                </p>
              </div>
            </div>

            {/* Large ghost numeral */}
            <div
              className="display-number hidden lg:block"
              style={{
                fontSize: '12rem',
                lineHeight: 1,
                color: 'transparent',
                WebkitTextStroke: '1px rgba(50,50,50,0.18)',
                userSelect: 'none',
                flexShrink: 0,
              }}
            >
              KX
            </div>
          </div>

          {/* Three belief pillars */}
          <div
            className="grid border-t"
            style={{
              borderColor: 'rgba(50,50,50,0.16)',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              paddingTop: '3rem',
              gap: '0',
            }}
          >
            {[
              { idx: '01', title: 'Function First',   body: 'Beautiful design means nothing if it doesn\'t convert. We build websites that work as hard as you do.'   },
              { idx: '02', title: 'Speed Always',      body: 'Every 100ms delay costs conversions. We optimize relentlessly at every layer of the stack.'               },
              { idx: '03', title: 'Long-term Thinking', body: 'We build for scale. Architecture decisions today should not become technical debt tomorrow.'              },
            ].map((p, i) => (
              <div
                key={i}
                style={{
                  padding: '2rem',
                  borderRight: i < 2 ? '1px solid rgba(50,50,50,0.14)' : 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: '#5C5753',
                    display: 'block',
                    marginBottom: 12,
                  }}
                >
                  {p.idx}
                </span>
                <h3
                  className="display-section"
                  style={{ fontSize: '1.4rem', color: '#323232', marginBottom: 12 }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: '0.88rem', lineHeight: 1.65, color: '#5C5753', margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
