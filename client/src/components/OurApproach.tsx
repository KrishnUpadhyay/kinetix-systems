import React from 'react';

const STEPS = [
  {
    num: '01',
    phase: 'DISCOVER',
    title: 'Understand the Problem',
    body: 'We begin with a focused discovery session — understanding your business model, target users, constraints, and success metrics. No assumptions. Only clarity.',
    duration: '1–3 days',
  },
  {
    num: '02',
    phase: 'ARCHITECT',
    title: 'Design the System',
    body: 'Before writing a single line of code, we map the entire solution — user flows, data models, API contracts, and technical stack. You approve the blueprint.',
    duration: '3–7 days',
  },
  {
    num: '03',
    phase: 'ENGINEER',
    title: 'Build with Precision',
    body: 'Iterative development with daily updates. You have visibility at every step. No black boxes, no surprises. We ship in milestones with live staging environments.',
    duration: '2–12 weeks',
  },
  {
    num: '04',
    phase: 'LAUNCH & EVOLVE',
    title: 'Deploy and Support',
    body: 'Production deployment with monitoring, performance optimization, and a structured handoff. We remain your technical partner after launch — not a one-off vendor.',
    duration: 'Ongoing',
  },
];

export const OurApproach: React.FC = () => {
  return (
    <section
      id="process"
      className="strip"
      style={{ background: '#323232', padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      <div className="editorial-container">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="index-label-acid">§05 — PROCESS</span>
              <div style={{ width: 32, height: 1, background: '#DDD0C8' }} />
            </div>
            <h2
              className="display-section"
              style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', color: '#DDD0C8' }}
            >
              How We{' '}
              <span
                style={{
                  fontStyle: 'normal',
                  fontWeight: 300,
                  WebkitTextStroke: '1px rgba(221,208,200,0.55)',
                  color: 'transparent',
                }}
              >
                Work
              </span>
            </h2>
          </div>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '0.9rem',
              color: '#A69D97',
              maxWidth: 320,
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            A structured, transparent process that removes risk and builds trust from day one.
          </p>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(221,208,200,0.14)' }} />

        {/* Steps */}
        {STEPS.map((step, i) => (
          <div
            key={i}
            className="process-step"
          >
            {/* Left: Large number */}
            <div>
              <div
                className="display-number"
                style={{
                  fontSize: 'clamp(3rem, 7vw, 6rem)',
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(221, 208, 200, 0.45)',
                  lineHeight: 1,
                }}
              >
                {step.num}
              </div>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.6rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#DDD0C8',
                  display: 'block',
                  marginTop: 8,
                }}
              >
                {step.phase}
              </span>
            </div>

            {/* Right: Content */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 16,
                  marginBottom: 16,
                  flexWrap: 'wrap',
                }}
              >
                <h3
                  className="display-section"
                  style={{ fontSize: 'clamp(1.4rem, 3vw, 2.5rem)', color: '#DDD0C8' }}
                >
                  {step.title}
                </h3>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.65rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: '#A69D97',
                    border: '1px solid rgba(221,208,200,0.18)',
                    padding: '4px 12px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {step.duration}
                </span>
              </div>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  color: '#A69D97',
                  margin: 0,
                  maxWidth: 600,
                }}
              >
                {step.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
