import { useState, useEffect } from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Capabilities } from './components/Capabilities';
import { InfrastructureSection } from './components/InfrastructureSection';
import { OurWork } from './components/OurWork';
import { OurApproach } from './components/OurApproach';
import { DigitalEngineering } from './components/DigitalEngineering';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { LegalModal } from './components/LegalModal';
import { AdminLeadsModal } from './components/AdminLeadsModal';
import { EcomLanding } from './components/EcomLanding';

type Page = 'home' | 'ecommerce';

export function App() {
  const [page, setPage] = useState<Page>(() =>
    window.location.pathname === '/ecommerce' || window.location.hash === '#ecommerce'
      ? 'ecommerce'
      : 'home'
  );
  const [servicePreset, setServicePreset] = useState<string>('General Inquiry');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [isLeadsInspectorOpen, setIsLeadsInspectorOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#ecommerce') {
        setPage('ecommerce');
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const scrollToContact = (service?: string) => {
    setPage('home');
    if (service) setServicePreset(service);
    setTimeout(() => {
      const element = document.getElementById('contact');
      if (element) {
        const pos = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    }, 50);
  };

  const scrollToServices = () => {
    setPage('home');
    setTimeout(() => {
      const element = document.getElementById('services');
      if (element) {
        const pos = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    }, 50);
  };

  /* ── E-Commerce page ── */
  if (page === 'ecommerce') {
    return (
      <div style={{ minHeight: '100vh', background: '#323232' }}>
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            background: 'rgba(50, 50, 50, 0.95)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(221, 208, 200, 0.14)',
            padding: '0 clamp(1.5rem,4vw,4.5rem)',
          }}
        >
          <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
            <button
              onClick={() => {
                window.location.hash = '';
                setPage('home');
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '1.35rem',
                color: '#DDD0C8',
                letterSpacing: '-0.03em',
              }}
            >
              KINETIX<span style={{ color: '#A89F99' }}>.</span>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <button
                onClick={() => {
                  window.location.hash = '';
                  setPage('home');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: '#A89F99',
                }}
              >
                ← Back to Home
              </button>
              <button
                className="btn-acid"
                onClick={() => scrollToContact('E-Commerce Development')}
                style={{ padding: '9px 20px', fontSize: '0.85rem' }}
              >
                Start Your Store
              </button>
            </div>
          </div>
        </div>

        <EcomLanding onGetStarted={() => scrollToContact('E-Commerce Development')} />

        <WhatsAppFloat />
        <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
      </div>
    );
  }

  /* ── Home page ── */
  return (
    <div style={{ minHeight: '100vh', background: '#323232', display: 'flex', flexDirection: 'column' }}>
      <Navbar onOpenContact={() => scrollToContact('General Inquiry')} />

      <main style={{ flex: 1 }}>
        <Hero
          onExploreCapabilities={scrollToServices}
          onStartConversation={() => scrollToContact('Web Development')}
        />
        <Manifesto />
        <Capabilities onSelectService={(title) => scrollToContact(title)} />
        <InfrastructureSection onArchitectInfrastructure={() => scrollToContact('Cloud & Hosting')} />
        <OurWork onInquireProject={(projectTitle) => scrollToContact(`Similar to ${projectTitle}`)} />
        <OurApproach />
        <DigitalEngineering />
        <ContactSection
          initialService={servicePreset}
          onOpenLeadsInspector={() => setIsLeadsInspectorOpen(true)}
        />
      </main>

      <Footer
        onOpenPrivacy={() => setLegalModalType('privacy')}
        onOpenTerms={() => setLegalModalType('terms')}
        onOpenLeadsInspector={() => setIsLeadsInspectorOpen(true)}
        onSelectService={(service) => scrollToContact(service)}
      />

      <WhatsAppFloat />
      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
      <AdminLeadsModal isOpen={isLeadsInspectorOpen} onClose={() => setIsLeadsInspectorOpen(false)} />
    </div>
  );
}

export default App;
