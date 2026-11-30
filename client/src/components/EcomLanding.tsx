import React, { useState } from 'react';
import { kinetixConfig } from '../config/kinetixConfig';

interface EcomLandingProps {
  onGetStarted: () => void;
}

const features = [
  { icon: '🛒', title: 'Online Store Ready in Days',      desc: 'Fully functional store with product pages, cart, and checkout — no code needed.' },
  { icon: '💳', title: 'All Payment Gateways',            desc: 'Razorpay, Stripe, PayPal, UPI, Net Banking, EMI — every option your customer needs.' },
  { icon: '📦', title: 'Product & Inventory Management',  desc: 'Unlimited SKUs, stock alerts, bulk upload, variant management — all in one dashboard.' },
  { icon: '📱', title: 'Mobile-First Design',             desc: 'Your store adapts perfectly to any screen. No separate app required.' },
  { icon: '📈', title: 'SEO & Analytics Built-in',        desc: 'Rank on Google from day one. Track traffic, conversions, and revenue live.' },
  { icon: '🔒', title: 'SSL & Security Included',         desc: 'Free SSL, DDoS protection, daily backups, and enterprise-grade server security.' },
  { icon: '🚚', title: 'Shipping Integration',            desc: 'Plug in Shiprocket, Delhivery, or any courier. Auto-calculate rates at checkout.' },
  { icon: '🎨', title: 'Custom Brand Design',             desc: 'Designed from scratch to match your logo, colors, and business identity — 100% original.' },
];

const steps = [
  { num: '01', title: 'Tell Us About Your Business', desc: 'Fill in a quick form with your products, brand, and goals. No technical knowledge needed.' },
  { num: '02', title: 'We Design Your Store',        desc: 'Our team builds and designs your store — logo, colors, product pages, everything.' },
  { num: '03', title: 'Review & Launch',             desc: 'You review and approve. We launch. Your store is live and selling within days.' },
  { num: '04', title: 'Grow & Scale',                desc: 'We handle updates, maintenance, and infrastructure so you can focus on selling.' },
];

const plans = [
  {
    name: 'Starter', tag: 'For new sellers', price: '₹4,999', period: 'one-time setup',
    monthly: '+ ₹999/mo hosting', popular: false,
    features: ['Up to 50 products','Mobile-responsive store','Payment gateway (1)','Basic SEO setup','SSL certificate','3 months support'],
    cta: 'Get Started',
  },
  {
    name: 'Business', tag: 'Most popular', price: '₹9,999', period: 'one-time setup',
    monthly: '+ ₹1,499/mo hosting', popular: true,
    features: ['Unlimited products','Custom domain & branding','All payment gateways','Shipping integration','Advanced SEO','Analytics dashboard','6 months support'],
    cta: 'Start Selling',
  },
  {
    name: 'Enterprise', tag: 'For scaling brands', price: 'Custom', period: 'scoped on requirements',
    monthly: 'Managed infrastructure', popular: false,
    features: ['Multi-vendor marketplace','Custom integrations & APIs','ERP / CRM sync','Dedicated server & CDN','Priority 24/7 support','SLA agreement'],
    cta: 'Talk to Us',
  },
];

const testimonials = [
  { name: 'Priya S.', role: 'Founder, Desi Craft Co.', quote: 'KINETIX had our handmade jewellery store live in under two weeks. Sales started within the first 3 days of launch. Best investment we made.' },
  { name: 'Rahul M.', role: 'E-commerce Head, TechParts India', quote: 'We migrated from a DIY builder that was costing us ₹18k/month in fees. KINETIX built us a faster, fully owned store for less than that in a one-time setup.' },
  { name: 'Anjali R.', role: 'Director, PureFarm Organics', quote: 'The team understood our brand perfectly. The store design, the checkout flow, the WhatsApp integration — everything was exactly what we envisioned.' },
];

const faqs = [
  { q: 'Do I need any technical knowledge?', a: 'None at all. We handle everything — design, development, hosting, and launch. You just review and approve.' },
  { q: 'How long does it take to launch?',   a: 'A standard store goes live within 5–10 business days. Complex or multi-vendor setups take 2–4 weeks.' },
  { q: 'Can I add more products later?',     a: 'Yes. You get full access to add, edit, or remove products from a simple admin dashboard anytime.' },
  { q: 'Which payment gateways do you support?', a: 'Razorpay, Stripe, PayPal, PayU, Cashfree, UPI, Net Banking, and all major debit/credit cards.' },
  { q: 'Is my store secure?',               a: 'Yes. Every store includes free SSL, automated backups, and malware scanning as standard.' },
  { q: 'Can I migrate from Shopify/WooCommerce?', a: 'Absolutely. We handle full migrations including products, orders, and customer data with zero downtime.' },
];

const categories = ['Fashion & Apparel','Electronics','Groceries','Jewellery','Books & Education','Furniture','Health & Wellness','Sports & Fitness','Beauty & Skincare','Home Decor'];

const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{
    display:'inline-flex', alignItems:'center', gap:6,
    background:'rgba(221,208,200,0.1)', border:'1px solid rgba(221,208,200,0.3)',
    padding:'5px 14px',
    fontSize:'0.65rem', fontFamily:"'JetBrains Mono',monospace",
    letterSpacing:'0.14em', color:'#DDD0C8', textTransform:'uppercase',
  }}>{children}</span>
);

const SectionLabel: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light = false }) => (
  <div style={{ display:'block', fontFamily:"'JetBrains Mono',monospace", fontSize:'0.65rem', letterSpacing:'0.2em', color: light ? '#5C5753' : '#DDD0C8', textTransform:'uppercase', marginBottom:14 }}>
    ● {children}
  </div>
);

const SectionHeading: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light = false }) => (
  <h2 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:900, fontStyle: 'normal', fontSize:'clamp(2rem,4.5vw,4rem)', textTransform:'uppercase', lineHeight:0.92, color: light ? '#323232' : '#DDD0C8', marginBottom:16 }}>
    {children}
  </h2>
);

export const EcomLanding: React.FC<EcomLandingProps> = ({ onGetStarted }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name:'', business:'', phone:'', email:'', products:'', message:'' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.name, businessName: form.business,
          phone: form.phone, email: form.email,
          service: 'E-Commerce Development',
          description: `Products/Category: ${form.products}\n\n${form.message}`,
        }),
      });
    } catch { /* silent */ }
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    background:'rgba(221,208,200,0.06)', border:'1px solid rgba(221,208,200,0.18)',
    padding:'11px 14px', color:'#DDD0C8', fontSize:'0.9rem',
    fontFamily:"'Plus Jakarta Sans',sans-serif", outline:'none', width:'100%', transition:'border-color .2s',
  };

  return (
    <div style={{ background:'#323232', color:'#DDD0C8', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>

      {/* HERO — Dark Grey */}
      <section style={{
        background:'#323232',
        padding:'clamp(100px,14vh,160px) 0 clamp(60px,8vh,100px)',
        position:'relative', overflow:'hidden',
      }}>
        <div className="editorial-container" style={{ position:'relative', zIndex:1 }}>
          <Chip>KINETIX E-COMMERCE SOLUTIONS</Chip>

          <div style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) minmax(0,460px)', gap:'3rem 4rem', alignItems:'center', marginTop:28 }}>
            <div>
              <h1 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:900, fontStyle: 'normal', fontSize:'clamp(2.8rem,6vw,5.5rem)', lineHeight:0.92, textTransform:'uppercase', marginBottom:'1.25rem', color:'#DDD0C8' }}>
                Build, Launch &amp;{' '}
                <span style={{ color:'#E9DFD8' }}>Grow Your</span>
                <br />
                <span style={{ WebkitTextStroke:'2px #DDD0C8', color:'transparent' }}>Online Business.</span>
              </h1>
              <p style={{ fontSize:'1.05rem', color:'#A69D97', lineHeight:1.75, maxWidth:520, marginBottom:'2rem' }}>
                KINETIX builds fully custom e-commerce stores with payment gateways, inventory management, shipping integration, and mobile-ready design — so you start selling online fast.
              </p>

              <div style={{ display:'flex', flexWrap:'wrap', gap:10, marginBottom:'2.5rem' }}>
                {['✓ No code needed','✓ Launches in days','✓ All payments accepted','✓ Fully managed'].map(b => (
                  <span key={b} style={{ fontSize:'0.78rem', fontFamily:"'JetBrains Mono',monospace", color:'#DDD0C8', background:'rgba(221,208,200,0.08)', border:'1px solid rgba(221,208,200,0.18)', padding:'5px 12px' }}>{b}</span>
                ))}
              </div>

              <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
                <button className="btn-acid" onClick={onGetStarted} style={{ padding:'15px 36px', fontSize:'1rem' }}>
                  Start Your Store →
                </button>
                <a href={`https://wa.me/${kinetixConfig.whatsapp.phoneNumber}?text=${encodeURIComponent('Hi KINETIX, I want to launch my online store.')}`}
                  target="_blank" rel="noreferrer"
                  className="btn-outline"
                  style={{ textDecoration:'none', padding:'14px 28px', fontSize:'0.9rem' }}>
                  💬 WhatsApp Us
                </a>
              </div>

              <div style={{ display:'flex', gap:'2.5rem', marginTop:'2.5rem', paddingTop:'2rem', borderTop:'1px solid rgba(221,208,200,0.14)' }}>
                {[{ n:'150+', l:'Stores Built' }, { n:'5 days', l:'Avg. Launch Time' }, { n:'99.9%', l:'Uptime SLA' }].map(s => (
                  <div key={s.n}>
                    <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:900, fontStyle: 'normal', fontSize:'2rem', color:'#DDD0C8', lineHeight:1 }}>{s.n}</div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'0.6rem', textTransform:'uppercase', letterSpacing:'0.15em', color:'#A69D97', marginTop:4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lead capture card */}
            <div style={{ background:'#262626', border:'1px solid rgba(221,208,200,0.18)', padding:'2rem', boxShadow:'0 32px 80px rgba(0,0,0,.35)' }}>
              {!submitted ? (
                <>
                  <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.5rem', textTransform:'uppercase', color:'#DDD0C8', marginBottom:4 }}>Get a Free Quote</h3>
                  <p style={{ fontSize:'0.75rem', color:'#A69D97', fontFamily:"'JetBrains Mono',monospace", marginBottom:'1.5rem' }}>Response within 24 hours — no commitment needed</p>
                  <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:12 }}>
                    {[{ k:'name', p:'Your Full Name *', t:'text', req:true }, { k:'business', p:'Business / Store Name *', t:'text', req:true }, { k:'phone', p:'Phone Number *', t:'tel', req:true }, { k:'email', p:'Email Address', t:'email', req:false }, { k:'products', p:'What do you sell? (clothing, electronics…)', t:'text', req:false }].map(f => (
                      <input key={f.k} type={f.t} placeholder={f.p} required={f.req} value={(form as Record<string, string>)[f.k]}
                        onChange={e => setForm(p => ({ ...p, [f.k]: e.target.value }))}
                        style={inputStyle}
                        onFocus={e => { e.target.style.borderColor='#DDD0C8'; }}
                        onBlur={e => { e.target.style.borderColor='rgba(221,208,200,0.18)'; }}
                      />
                    ))}
                    <textarea placeholder="Anything else? (optional)" rows={2} value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                      style={{ ...inputStyle, resize:'vertical' }}
                      onFocus={e => { e.target.style.borderColor='#DDD0C8'; }}
                      onBlur={e => { e.target.style.borderColor='rgba(221,208,200,0.18)'; }}
                    />
                    <button type="submit" className="btn-acid" style={{ width:'100%', justifyContent:'center', padding:'13px', opacity: submitting ? 0.7 : 1 }}>
                      {submitting ? 'Submitting…' : 'Get My Free Quote →'}
                    </button>
                  </form>
                </>
              ) : (
                <div style={{ textAlign:'center', padding:'2rem 0' }}>
                  <div style={{ fontSize:'3.5rem', marginBottom:12 }}>✓</div>
                  <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.6rem', color:'#DDD0C8', textTransform:'uppercase', marginBottom:8 }}>Quote Sent!</h3>
                  <p style={{ color:'#A69D97', fontSize:'0.9rem', lineHeight:1.6 }}>We'll review your requirements and reach out within 24 hours with a detailed proposal.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category ticker */}
      <div style={{ background:'#262626', borderTop:'1px solid rgba(221,208,200,0.12)', borderBottom:'1px solid rgba(221,208,200,0.12)', padding:'14px 0', overflow:'hidden' }}>
        <div className="ticker-inner" style={{ gap:'2.5rem' }}>
          {[...categories,...categories,...categories].map((c,i) => (
            <span key={i} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'0.63rem', textTransform:'uppercase', letterSpacing:'0.2em', color:'#A69D97', flexShrink:0 }}>● {c}</span>
          ))}
        </div>
      </div>

      {/* FEATURES GRID — Beige */}
      <section style={{ padding:'clamp(5rem,10vh,8rem) 0', background:'#DDD0C8', color:'#323232' }}>
        <div className="editorial-container">
          <div style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) minmax(0,2fr)', gap:'4rem', alignItems:'start', marginBottom:'3rem' }}>
            <div style={{ position:'sticky', top:100 }}>
              <SectionLabel light>Everything You Need</SectionLabel>
              <SectionHeading light>A Complete Store, Built For You.</SectionHeading>
              <p style={{ color:'#5C5753', lineHeight:1.75, fontSize:'0.95rem', marginBottom:'2rem' }}>
                Every KINETIX e-commerce store comes with features that would take months to build yourself — delivered in days, fully customised to your brand.
              </p>
              <button className="btn-dark" onClick={onGetStarted}>See What's Included →</button>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1px', background:'rgba(50,50,50,0.14)', border:'1px solid rgba(50,50,50,0.14)' }}>
              {features.map((f,i) => (
                <div key={i} style={{ background:'#DDD0C8', padding:'1.75rem', transition:'background .2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background='#E9DFD8'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background='#DDD0C8'; }}
                >
                  <div style={{ fontSize:'1.75rem', marginBottom:12 }}>{f.icon}</div>
                  <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.05rem', textTransform:'uppercase', color:'#323232', marginBottom:8 }}>{f.title}</h3>
                  <p style={{ color:'#5C5753', fontSize:'0.85rem', lineHeight:1.65 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENTO GRID — Dark Grey */}
      <section style={{ padding:'clamp(5rem,10vh,8rem) 0', background:'#323232' }}>
        <div className="editorial-container">
          <div style={{ textAlign:'center', marginBottom:'3rem' }}>
            <SectionLabel>One Platform. All D2C Tools.</SectionLabel>
            <SectionHeading>Everything In One Dashboard.</SectionHeading>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gridTemplateRows:'auto auto', gap:'1rem' }}>
            <div style={{ gridColumn:'span 2', background:'#262626', border:'1px solid rgba(221,208,200,0.16)', padding:'2.5rem' }}>
              <div style={{ fontSize:'2.5rem', marginBottom:16 }}>💳</div>
              <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.5rem', textTransform:'uppercase', color:'#DDD0C8', marginBottom:12 }}>Multiple Payment Options</h3>
              <p style={{ color:'#A69D97', fontSize:'0.9rem', lineHeight:1.65, maxWidth:400 }}>UPI, Credit/Debit Cards, Net Banking, EMI, Wallets, and Buy Now Pay Later — all activated from day one with zero transaction fees.</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginTop:20 }}>
                {['UPI','Razorpay','Stripe','PayPal','EMI','Wallets'].map(m => (
                  <span key={m} style={{ background:'rgba(221,208,200,0.08)', border:'1px solid rgba(221,208,200,0.2)', padding:'4px 10px', fontSize:'0.72rem', fontFamily:"'JetBrains Mono',monospace", color:'#DDD0C8', textTransform:'uppercase' }}>{m}</span>
                ))}
              </div>
            </div>

            <div style={{ gridRow:'span 2', background:'#262626', border:'1px solid rgba(221,208,200,0.16)', padding:'2.5rem', display:'flex', flexDirection:'column' }}>
              <div style={{ fontSize:'2.5rem', marginBottom:16 }}>📦</div>
              <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.5rem', textTransform:'uppercase', color:'#DDD0C8', marginBottom:12 }}>Inventory &amp; Order Management</h3>
              <p style={{ color:'#A69D97', fontSize:'0.9rem', lineHeight:1.65, marginBottom:24 }}>Real-time stock updates, low-stock alerts, bulk product uploads, order tracking, and returns management — all in one panel.</p>
              <div style={{ flex:1, display:'flex', flexDirection:'column', gap:12, justifyContent:'flex-end' }}>
                {[{ l:'Orders today', v:'24' }, { l:'Low stock alerts', v:'3' }, { l:'Revenue MTD', v:'₹1.2L' }].map(m => (
                  <div key={m.l} style={{ background:'#323232', border:'1px solid rgba(221,208,200,0.12)', padding:'12px 14px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span style={{ fontSize:'0.8rem', color:'#A69D97' }}>{m.l}</span>
                    <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.1rem', color:'#DDD0C8' }}>{m.v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background:'#262626', border:'1px solid rgba(221,208,200,0.16)', padding:'2rem' }}>
              <div style={{ fontSize:'2rem', marginBottom:12 }}>🚚</div>
              <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.15rem', textTransform:'uppercase', color:'#DDD0C8', marginBottom:8 }}>Shipping Integration</h3>
              <p style={{ color:'#A69D97', fontSize:'0.84rem', lineHeight:1.6 }}>Connect Shiprocket, Delhivery, Bluedart, and 10+ couriers. Auto-calculate live shipping rates at checkout.</p>
            </div>

            <div style={{ background:'#262626', border:'1px solid rgba(221,208,200,0.16)', padding:'2rem' }}>
              <div style={{ fontSize:'2rem', marginBottom:12 }}>📊</div>
              <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.15rem', textTransform:'uppercase', color:'#DDD0C8', marginBottom:8 }}>Marketing &amp; SEO</h3>
              <p style={{ color:'#A69D97', fontSize:'0.84rem', lineHeight:1.6 }}>Built-in SEO, Google Ads &amp; Meta Ads integrations, automated WhatsApp cart recovery and order notifications.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — Beige */}
      <section style={{ padding:'clamp(5rem,10vh,8rem) 0', background:'#DDD0C8', color:'#323232' }}>
        <div className="editorial-container">
          <div style={{ textAlign:'center', marginBottom:'3.5rem' }}>
            <SectionLabel light>How It Works</SectionLabel>
            <SectionHeading light>From Idea To Live Store In 4 Steps.</SectionHeading>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'2rem' }}>
            {steps.map((s,i) => (
              <div key={i}>
                <div style={{ width:52, height:52, background:'#323232', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:20 }}>
                  <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:900, fontSize:'1.2rem', color:'#DDD0C8' }}>{s.num}</span>
                </div>
                <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.15rem', textTransform:'uppercase', color:'#323232', marginBottom:8 }}>{s.title}</h3>
                <p style={{ color:'#5C5753', fontSize:'0.88rem', lineHeight:1.65 }}>{s.desc}</p>
                <div style={{ marginTop:16, width:28, height:2, background:'#323232' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — Dark Grey */}
      <section style={{ padding:'clamp(5rem,10vh,8rem) 0', background:'#262626' }}>
        <div className="editorial-container">
          <div style={{ textAlign:'center', marginBottom:'3rem' }}>
            <SectionLabel>Client Stories</SectionLabel>
            <SectionHeading>Businesses That Chose KINETIX.</SectionHeading>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1.5rem' }}>
            {testimonials.map((t,i) => (
              <div key={i} style={{ background:'#323232', border:'1px solid rgba(221,208,200,0.14)', padding:'2rem' }}>
                <div style={{ display:'flex', gap:4, marginBottom:16 }}>
                  {[1,2,3,4,5].map(s => <span key={s} style={{ color:'#DDD0C8', fontSize:'0.9rem' }}>★</span>)}
                </div>
                <p style={{ color:'#DDD0C8', fontSize:'0.92rem', lineHeight:1.75, marginBottom:20, fontStyle: 'normal', opacity:0.9 }}>"{t.quote}"</p>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:40, height:40, background:'#DDD0C8', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.1rem', color:'#323232' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight:600, fontSize:'0.9rem', color:'#DDD0C8' }}>{t.name}</div>
                    <div style={{ fontSize:'0.75rem', color:'#A69D97', fontFamily:"'JetBrains Mono',monospace" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING — Beige */}
      <section id="ecom-pricing" style={{ padding:'clamp(5rem,10vh,8rem) 0', background:'#DDD0C8', color:'#323232' }}>
        <div className="editorial-container">
          <div style={{ textAlign:'center', marginBottom:'3.5rem' }}>
            <SectionLabel light>Transparent Pricing</SectionLabel>
            <SectionHeading light>Simple, Honest Pricing.</SectionHeading>
            <p style={{ color:'#5C5753', fontSize:'1rem', maxWidth:460, margin:'0 auto' }}>No hidden fees. No surprises. Everything included.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'1.5rem', maxWidth:1000, margin:'0 auto' }}>
            {plans.map((p,i) => (
              <div key={i} style={{
                background: p.popular ? '#323232' : '#E9DFD8',
                color: p.popular ? '#DDD0C8' : '#323232',
                border: p.popular ? '2px solid #323232' : '1px solid rgba(50,50,50,0.18)',
                padding:'2rem', position:'relative',
                transform: p.popular ? 'scale(1.03)' : 'scale(1)',
              }}>
                {p.popular && (
                  <div style={{ position:'absolute', top:-12, left:'50%', transform:'translateX(-50%)', background:'#DDD0C8', color:'#323232', border:'1px solid #323232', fontSize:'0.6rem', fontFamily:"'JetBrains Mono',monospace", letterSpacing:'0.15em', textTransform:'uppercase', padding:'4px 16px' }}>
                    MOST POPULAR
                  </div>
                )}
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'0.6rem', textTransform:'uppercase', letterSpacing:'0.2em', color: p.popular ? '#A69D97' : '#5C5753', marginBottom:8 }}>{p.tag}</div>
                <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:'1.5rem', textTransform:'uppercase', marginBottom:4 }}>{p.name}</div>
                <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:900, fontSize:'2.5rem', lineHeight:1 }}>{p.price}</div>
                <div style={{ fontSize:'0.72rem', color: p.popular ? '#A69D97' : '#5C5753', fontFamily:"'JetBrains Mono',monospace", marginTop:4, marginBottom:'1.5rem' }}>{p.period}<br />{p.monthly}</div>
                <div style={{ borderTop: p.popular ? '1px solid rgba(221,208,200,0.16)' : '1px solid rgba(50,50,50,0.14)', paddingTop:'1.25rem', marginBottom:'1.5rem' }}>
                  {p.features.map((feat,fi) => (
                    <div key={fi} style={{ display:'flex', alignItems:'center', gap:10, padding:'6px 0', fontSize:'0.86rem' }}>
                      <span style={{ fontSize:'0.75rem' }}>✓</span>{feat}
                    </div>
                  ))}
                </div>
                <button onClick={onGetStarted} className={p.popular ? 'btn-acid' : 'btn-dark'} style={{ width:'100%', justifyContent:'center' }}>
                  {p.cta} →
                </button>
              </div>
            ))}
          </div>
          <p style={{ textAlign:'center', color:'#5C5753', fontSize:'0.75rem', fontFamily:"'JetBrains Mono',monospace", marginTop:'2.5rem' }}>
            All plans include free SSL, mobile-responsive design, and direct engineer support.
          </p>
        </div>
      </section>

      {/* FAQ — Dark Grey */}
      <section style={{ padding:'clamp(5rem,10vh,8rem) 0', background:'#323232' }}>
        <div className="editorial-container" style={{ maxWidth:800 }}>
          <div style={{ textAlign:'center', marginBottom:'3rem' }}>
            <SectionLabel>Frequently Asked</SectionLabel>
            <SectionHeading>Got Questions?</SectionHeading>
          </div>
          {faqs.map((faq,i) => (
            <div key={i} style={{ borderBottom:'1px solid rgba(221,208,200,0.14)' }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'1.25rem 0', background:'none', border:'none', cursor:'pointer', color:'#DDD0C8', textAlign:'left' }}>
                <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:600, fontSize:'1rem' }}>{faq.q}</span>
                <span style={{ color:'#DDD0C8', fontSize:'1.4rem', flexShrink:0, marginLeft:16, transition:'transform .2s', display:'inline-block', transform: openFaq === i ? 'rotate(45deg)' : 'none' }}>+</span>
              </button>
              {openFaq === i && (
                <div style={{ padding:'0 0 1.25rem', color:'#A69D97', fontSize:'0.92rem', lineHeight:1.75 }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA BANNER — Deep Grey */}
      <section style={{ padding:'clamp(5rem,10vh,8rem) 0', background:'#262626', textAlign:'center' }}>
        <div className="editorial-container">
          <Chip>Ready to Start?</Chip>
          <h2 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:900, fontStyle: 'normal', fontSize:'clamp(2.5rem,6vw,5.5rem)', textTransform:'uppercase', lineHeight:0.9, color:'#DDD0C8', margin:'1.5rem 0' }}>
            YOUR STORE COULD BE LIVE
            <br />
            <span style={{ WebkitTextStroke:'2px #DDD0C8', color:'transparent' }}>THIS WEEK.</span>
          </h2>
          <p style={{ color:'#A69D97', fontSize:'1rem', maxWidth:460, margin:'0 auto 2.5rem', lineHeight:1.7 }}>
            Join businesses across India who chose KINETIX to build their online presence — professionally, affordably, and fast.
          </p>
          <div style={{ display:'flex', justifyContent:'center', gap:14, flexWrap:'wrap' }}>
            <button onClick={onGetStarted} className="btn-acid" style={{ padding:'16px 44px', fontSize:'1.1rem' }}>
              Launch My Store →
            </button>
            <a href={`https://wa.me/${kinetixConfig.whatsapp.phoneNumber}?text=${encodeURIComponent('Hi KINETIX, I want to launch my online store.')}`}
              target="_blank" rel="noreferrer"
              className="btn-outline"
              style={{ textDecoration:'none', padding:'15px 32px', fontSize:'0.9rem' }}>
              💬 WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
