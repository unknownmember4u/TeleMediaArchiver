import React from 'react';
import { Terminal, Code } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="glass-header">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
          </div>
        </div>

        {/* Status & Github link */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span className="pulse-dot" />
            <span>Ready</span>
          </div>
          <a 
            href="https://github.com/unknownmember4u/TeleMediaArchiver" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          >
            <Code size={14} /> GitHub
          </a>
        </div>

      </div>
    </header>
  );
}
