import React, { useState, useRef } from 'react';

interface ContactSectionProps {
  initialService?: string;
  onOpenLeadsInspector?: () => void;
}

const SERVICES = [
  'Web Development',
  'E-Commerce Platform',
  'Mobile Application',
  'UI/UX & Brand Design',
  'Cloud & Hosting',
  'SEO & Digital Marketing',
  'AI & Automation',
  'Maintenance & Support',
  'General Inquiry',
];

const BUDGETS = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  'Above ₹5,00,000',
  'Discuss Budget',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService = 'General Inquiry',
  onOpenLeadsInspector,
}) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: initialService,
    budget: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim())    errs.name    = 'Required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Valid email required';
    if (!form.service)        errs.service = 'Required';
    if (!form.message.trim()) errs.message = 'Required';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('sending');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', company: '', phone: '', service: 'General Inquiry', budget: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((err) => { const c = { ...err }; delete c[field]; return c; });
  };

  return (
    <section
      id="contact"
      className="strip"
      style={{ background: '#323232', padding: 'clamp(5rem, 12vh, 10rem) 0' }}
    >
      <div className="editorial-container">

        {/* Label */}
        <div className="flex items-center gap-4 mb-10">
          <span className="index-label-acid">§07 — CONTACT</span>
          <div style={{ width: 32, height: 1, background: '#DDD0C8' }} />
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
        >

          {/* Left — Headline + info */}
          <div>
            <h2
              className="display-hero"
              style={{
                fontSize: 'clamp(3rem, 7vw, 7rem)',
                color: '#DDD0C8',
                lineHeight: 0.9,
                marginBottom: '2.5rem',
              }}
            >
              LET'S
              <br />
              <span style={{ color: '#E9DFD8' }}>BUILD</span>
              <br />
              <span
                style={{
                  WebkitTextStroke: '2px rgba(221,208,200,0.45)',
                  color: 'transparent',
                }}
              >
                SOMETHING.
              </span>
            </h2>

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.95rem',
                lineHeight: 1.7,
                color: '#A69D97',
                marginBottom: '3rem',
                maxWidth: 420,
              }}
            >
              Tell us about your project and we'll get back to you within one business day with a
              structured proposal — no fluff, no vague estimates.
            </p>

            {/* Contact details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                { label: 'Email',            value: 'hello@kinetixsystems.in',                       href: 'mailto:hello@kinetixsystems.in'                          },
                { label: 'Phone / WhatsApp', value: '+91 87802 08759',                               href: 'https://wa.me/918780208759'                              },
                { label: 'LinkedIn',         value: 'linkedin.com/in/krishn-upadhyay-93b459248',     href: 'https://www.linkedin.com/in/krishn-upadhyay-93b459248'   },
                { label: 'GitHub',           value: 'github.com/KrishnUpadhyay',                     href: 'https://github.com/KrishnUpadhyay'                       },
                { label: 'Location',         value: 'India — Global Delivery',                       href: undefined                                                 },
              ].map((item, i) => (
                <div key={i} style={{ borderBottom: '1px solid rgba(221,208,200,0.14)', paddingBottom: 20 }}>
                  <div className="index-label" style={{ marginBottom: 4 }}>{item.label}</div>
                  {item.href ? (
                    <a
                      href={item.href}
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '0.95rem',
                        color: '#DDD0C8',
                        textDecoration: 'none',
                        transition: 'opacity 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.75')}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.95rem', color: '#DDD0C8' }}>
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {status === 'sent' ? (
              <div
                style={{
                  padding: '4rem 2rem',
                  border: '1px solid rgba(221,208,200,0.35)',
                  textAlign: 'center',
                }}
              >
                <div
                  className="display-number"
                  style={{ fontSize: '4rem', color: '#DDD0C8', marginBottom: 16 }}
                >
                  ✓
                </div>
                <h3
                  className="display-section"
                  style={{ fontSize: '2rem', color: '#DDD0C8', marginBottom: 12 }}
                >
                  Message Received
                </h3>
                <p style={{ color: '#A69D97', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.9rem' }}>
                  We'll respond within one business day with a structured proposal.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-x-8"
                >
                  <div style={{ marginBottom: 28 }}>
                    <label className="index-label" style={{ display: 'block', marginBottom: 8 }}>Full Name *</label>
                    <input
                      className="brutal-input"
                      type="text"
                      placeholder="John Smith"
                      value={form.name}
                      onChange={set('name')}
                      style={errors.name ? { borderBottomColor: '#E9DFD8' } : {}}
                    />
                    {errors.name && <span style={{ color: '#DDD0C8', fontSize: '0.7rem', marginTop: 4, display: 'block' }}>{errors.name}</span>}
                  </div>

                  <div style={{ marginBottom: 28 }}>
                    <label className="index-label" style={{ display: 'block', marginBottom: 8 }}>Email *</label>
                    <input
                      className="brutal-input"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={set('email')}
                      style={errors.email ? { borderBottomColor: '#E9DFD8' } : {}}
                    />
                    {errors.email && <span style={{ color: '#DDD0C8', fontSize: '0.7rem', marginTop: 4, display: 'block' }}>{errors.email}</span>}
                  </div>

                  <div style={{ marginBottom: 28 }}>
                    <label className="index-label" style={{ display: 'block', marginBottom: 8 }}>Company</label>
                    <input
                      className="brutal-input"
                      type="text"
                      placeholder="Acme Corp"
                      value={form.company}
                      onChange={set('company')}
                    />
                  </div>

                  <div style={{ marginBottom: 28 }}>
                    <label className="index-label" style={{ display: 'block', marginBottom: 8 }}>Phone</label>
                    <input
                      className="brutal-input"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={set('phone')}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label className="index-label" style={{ display: 'block', marginBottom: 8 }}>Service Required *</label>
                  <select
                    className="brutal-select"
                    value={form.service}
                    onChange={set('service')}
                  >
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label className="index-label" style={{ display: 'block', marginBottom: 8 }}>Budget Range</label>
                  <select
                    className="brutal-select"
                    value={form.budget}
                    onChange={set('budget')}
                  >
                    <option value="">Select budget...</option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: 36 }}>
                  <label className="index-label" style={{ display: 'block', marginBottom: 8 }}>Project Details *</label>
                  <textarea
                    className="brutal-input"
                    rows={4}
                    placeholder="Describe your project, goals, and timeline..."
                    value={form.message}
                    onChange={set('message')}
                    style={{ resize: 'vertical' }}
                  />
                  {errors.message && <span style={{ color: '#DDD0C8', fontSize: '0.7rem', marginTop: 4, display: 'block' }}>{errors.message}</span>}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    className="btn-acid"
                    disabled={status === 'sending'}
                    style={{ opacity: status === 'sending' ? 0.7 : 1 }}
                  >
                    {status === 'sending' ? 'Sending...' : 'Send Inquiry →'}
                  </button>
                  {status === 'error' && (
                    <span style={{ color: '#DDD0C8', fontSize: '0.8rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      Something went wrong. Please try WhatsApp or email directly.
                    </span>
                  )}
                </div>

                {onOpenLeadsInspector && (
                  <button
                    type="button"
                    onClick={onOpenLeadsInspector}
                    style={{
                      marginTop: 24,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.6rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'rgba(221,208,200,0.28)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#DDD0C8')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(221,208,200,0.28)')}
                  >
                    [admin: view leads]
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
