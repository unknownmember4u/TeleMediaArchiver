import React from 'react';
import { Terminal, Code } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-main)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '2rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: '0.85rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Terminal size={16} style={{ color: 'var(--accent-primary)' }} />
          <span><strong>TeleMediaArchiver</strong> — Telegram Media Downloader</span>
        </div>

        <a 
          href="https://github.com/unknownmember4u/TeleMediaArchiver" 
          target="_blank" 
          rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-main)',
            textDecoration: 'none',
            fontWeight: 600
          }}
        >
          <Code size={15} /> GitHub
        </a>
      </div>
    </footer>
  );
}
