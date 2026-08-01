import React, { useState, useEffect } from 'react';
import { Terminal, Download, ArrowUpRight, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'demo', 'cli-builder', 'features', 'docs'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`glass-header ${scrolled ? 'shadow-sm' : ''}`}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4.25rem' }}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => scrollTo('hero')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <div style={{
            background: 'var(--text-main)',
            color: '#FFF',
            padding: '0.45rem',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Terminal size={18} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
              TeleMedia<span style={{ color: 'var(--accent-primary)' }}>Archiver</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', fontWeight: 500, marginTop: '-2px' }}>
              v1.2.0 • Arch & Linux Native
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }} className="desktop-nav">
          {[
            { id: 'hero', label: 'Overview' },
            { id: 'demo', label: 'Live Archiver' },
            { id: 'cli-builder', label: 'CLI Builder' },
            { id: 'features', label: 'Features' },
            { id: 'docs', label: 'Setup & Docs' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                background: 'none',
                border: 'none',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                fontWeight: activeSection === item.id ? 600 : 500,
                color: activeSection === item.id ? 'var(--text-main)' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'color var(--transition-fast)',
                position: 'relative',
                padding: '0.25rem 0'
              }}
            >
              {item.label}
              {activeSection === item.id && (
                <div style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'var(--accent-primary)',
                  borderRadius: '2px'
                }} />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="badge badge-sage desktop-only">
            <span className="pulse-dot" /> Live MTProto
          </div>
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => scrollTo('demo')}
          >
            <Download size={14} /> Launch Archiver
          </button>
        </div>

      </div>
    </header>
  );
}
