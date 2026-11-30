import React from 'react';
import { KineticOrb } from './KineticOrb';

interface HeroProps {
  onExploreCapabilities: () => void;
  onStartConversation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCapabilities, onStartConversation }) => {
  const stats = [
    { num: '150+', label: 'Projects Delivered' },
    { num: '8+',   label: 'Years Experience'   },
    { num: '40+',  label: 'Active Clients'     },
    { num: '99.9%',label: 'Uptime SLA'         },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#323232', paddingTop: '80px' }}
    >
      {/* Subtle architectural grid background (replaces messy matrix rain) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(221,208,200,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(221,208,200,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Soft ambient radial glow */}
      <div
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          width: 700,
          height: 700,
          top: '-15%',
          right: '-5%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(221,208,200,0.09) 0%, transparent 65%)',
          filter: 'blur(60px)',
          zIndex: 0,
        }}
      />

      {/* Main Hero Body */}
      <div className="relative z-10 flex-1 flex flex-col justify-center">
        <div className="editorial-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center py-12 lg:py-20">
            {/* LEFT: Clean Editorial Copy */}
            <div className="md:col-span-7">
              {/* Eyebrow Pill */}
              <div
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full mb-7"
                style={{
                  background: 'rgba(221,208,200,0.08)',
                  border: '1px solid rgba(221,208,200,0.18)',
                }}
              >
                <span
                  className="pulse-dot"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#DDD0C8',
                    display: 'inline-block',
                  }}
                />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.68rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#DDD0C8',
                  }}
                >
                  KINETIX Systems — Digital Engineering
                </span>
              </div>

              {/* Main Headline — Clean, confident, modern */}
              <h1
                className="display-hero"
                style={{
                  fontSize: 'clamp(2.8rem, 5.4vw, 4.75rem)',
                  color: '#DDD0C8',
                  marginBottom: '1.5rem',
                }}
              >
                We engineer
                <br />
                <span style={{ color: '#EAE0DA' }}>digital momentum</span>
                <span style={{ color: '#A89F99' }}> for modern brands.</span>
              </h1>

              {/* Supporting Copy */}
              <p
                style={{
                  fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
                  lineHeight: 1.7,
                  color: '#A89F99',
                  maxWidth: 540,
                  marginBottom: '2.25rem',
                }}
              >
                From custom web applications and e-commerce platforms to resilient cloud infrastructure, we craft high-performance digital systems built to scale.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-12">
                <button onClick={onStartConversation} className="btn-acid">
                  Start a Project <span>→</span>
                </button>
                <button onClick={onExploreCapabilities} className="btn-outline">
                  Explore Services
                </button>
              </div>

              {/* Clean Stats Row */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8"
                style={{ borderTop: '1px solid rgba(221,208,200,0.14)' }}
              >
                {stats.map((s, i) => (
                  <div key={i}>
                    <div
                      className="display-number"
                      style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', color: '#DDD0C8' }}
                    >
                      {s.num}
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.65rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: '#A89F99',
                        marginTop: 6,
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: 3D Kinetic Model (visible on tablet & desktop) */}
            <div
              className="md:col-span-5 flex items-center justify-center relative"
              style={{ height: 'clamp(340px, 50vh, 520px)' }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  borderRadius: '24px',
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(221,208,200,0.08) 0%, transparent 70%)',
                }}
              />
              <div style={{ width: '100%', height: '100%' }}>
                <KineticOrb />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="relative z-10 border-t" style={{ borderColor: 'rgba(221,208,200,0.12)' }}>
        <div className="editorial-container">
          <div className="flex items-center justify-between py-4">
            <span className="index-label">KINETIX SYSTEMS · EST. 2016</span>
            <button
              onClick={onExploreCapabilities}
              className="flex items-center gap-2 index-label transition-colors cursor-pointer"
              style={{ color: '#A89F99', background: 'none', border: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#DDD0C8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#A89F99')}
            >
              <span>Scroll to explore</span>
              <span>↓</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
