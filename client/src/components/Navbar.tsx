import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Services',   href: '#services'  },
    { label: 'Work',       href: '#work'      },
    { label: 'Process',    href: '#process'   },
    { label: 'About',      href: '#about'     },
    { label: 'E-Commerce', href: '#ecommerce' },
  ];

  const scrollTo = (href: string) => {
    if (href === '#ecommerce') {
      window.location.hash = 'ecommerce';
      setMenuOpen(false);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#323232]/95 backdrop-blur-md border-b border-[#DDD0C8]/15'
            : 'bg-transparent'
        }`}
      >
        <div className="editorial-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Wordmark */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#hero');
              }}
              className="text-xl md:text-2xl font-bold text-[#DDD0C8] tracking-tight hover:opacity-85 transition-opacity"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.03em' }}
            >
              KINETIX<span className="text-[#A89F99]">.</span>
            </a>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-sm font-medium text-[#A89F99] hover:text-[#DDD0C8] transition-colors cursor-pointer bg-transparent border-none"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={onOpenContact}
                className="btn-acid"
                style={{ padding: '10px 20px', fontSize: '0.85rem' }}
              >
                Start a Project
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-[#DDD0C8] hover:opacity-80 transition-opacity"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#323232] flex flex-col pt-24">
          <div className="editorial-container flex flex-col gap-0 flex-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-left py-5 border-b border-[#DDD0C8]/15 text-[#DDD0C8] hover:text-[#EAE0DA] transition-colors text-2xl font-semibold"
              >
                {link.label}
              </button>
            ))}

            <div className="mt-auto pb-12 pt-8">
              <button
                onClick={() => {
                  onOpenContact();
                  setMenuOpen(false);
                }}
                className="btn-acid w-full justify-center"
              >
                Start a Project →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
