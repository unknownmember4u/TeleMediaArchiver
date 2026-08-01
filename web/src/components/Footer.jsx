import React from 'react';
import { Terminal, Heart, Shield } from 'lucide-react';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: 'var(--bg-main)',
      borderTop: '1px solid var(--border-medium)',
      padding: '3.5rem 0 2.5rem 0'
    }}>
      <div className="container">
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          
          {/* Col 1: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <div style={{
                background: 'var(--text-main)',
                color: '#FFF',
                padding: '0.4rem',
                borderRadius: 'var(--radius-md)'
              }}>
                <Terminal size={16} />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem' }}>
                TeleMediaArchiver
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
              Strict chronological Telegram channel downloader for videos & PDFs on Arch Linux, Hyprland, and modern POSIX environments.
            </p>
            <div className="badge badge-sage">
              MIT License • Open Source
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-subtle)', marginBottom: '1rem' }}>
              Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button onClick={() => scrollTo('hero')} style={linkBtnStyle}>Overview</button>
              <button onClick={() => scrollTo('demo')} style={linkBtnStyle}>Live Web Playground</button>
              <button onClick={() => scrollTo('cli-builder')} style={linkBtnStyle}>Visual CLI Builder</button>
              <button onClick={() => scrollTo('features')} style={linkBtnStyle}>Core Features</button>
              <button onClick={() => scrollTo('docs')} style={linkBtnStyle}>Installation & Docs</button>
            </div>
          </div>

          {/* Col 3: Resources */}
          <div>
            <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-subtle)', marginBottom: '1rem' }}>
              Resources & Tools
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href="https://my.telegram.org" target="_blank" rel="noreferrer" style={linkAnchorStyle}>
                Telegram API Credentials
              </a>
              <a href="https://docs.telethon.dev" target="_blank" rel="noreferrer" style={linkAnchorStyle}>
                Telethon Documentation
              </a>
              <a href="https://archlinux.org" target="_blank" rel="noreferrer" style={linkAnchorStyle}>
                Arch Linux Official
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8125rem',
          color: 'var(--text-subtle)'
        }}>
          <div>
            © {new Date().getFullYear()} TeleMediaArchiver. Open-source software released under MIT License.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a 
              href="https://github.com/unknownmember4u/TeleMediaArchiver" 
              target="_blank" 
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub Repository
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

const linkBtnStyle = {
  background: 'none',
  border: 'none',
  textAlign: 'left',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.875rem',
  color: 'var(--text-muted)',
  cursor: 'pointer',
  padding: 0
};

const linkAnchorStyle = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.875rem',
  color: 'var(--text-muted)',
  textDecoration: 'none'
};
