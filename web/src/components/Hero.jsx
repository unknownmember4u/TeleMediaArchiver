import React, { useState } from 'react';
import { Play, Copy, Check, ArrowRight, FileText, Video, Sparkles, Download, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const [channelInput, setChannelInput] = useState('@Python_Course_Archives');
  const [mediaFilter, setMediaFilter] = useState('both'); // 'both', 'pdf', 'video'

  const handleStartArchiving = (e) => {
    e.preventDefault();
    const demoSection = document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="section" style={{ paddingTop: '4.5rem', paddingBottom: '4.5rem' }}>
      <div className="container">
        <div style={{ maxWidth: '840px', margin: '0 auto', textAlign: 'center' }}>
          
          {/* Top Pill */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <span className="badge badge-terracotta">
              <Sparkles size={12} /> Telegram Media Downloader
            </span>
            <span className="badge badge-sage">
              Strict Upload Order Guarantee
            </span>
          </div>

          {/* Simple Clean Headline */}
          <h1 style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem',
            color: 'var(--text-main)'
          }}>
            Download Telegram Channel Videos & PDFs <br className="desktop-only" />
            <span style={{ color: 'var(--accent-primary)' }}>In Exact Upload Sequence.</span>
          </h1>

          {/* Clean Subtitle */}
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '2.5rem',
            maxWidth: '660px',
            margin: '0 auto 2.5rem auto'
          }}>
            Paste any Telegram channel link below to archive videos & PDFs sequentially with original upload dates (<code className="mono">os.utime</code>) and sequential prefixes (<code className="mono">0001_</code>).
          </p>

          {/* Instant Hero Input Card */}
          <div className="card" style={{
            padding: '0.75rem',
            maxWidth: '680px',
            margin: '0 auto 2.25rem auto',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-medium)',
            background: '#FFFFFF'
          }}>
            <form onSubmit={handleStartArchiving} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <input
                type="text"
                value={channelInput}
                onChange={(e) => setChannelInput(e.target.value)}
                placeholder="Paste Telegram channel link (e.g. @mychannel)"
                className="mono"
                style={{
                  flex: 1,
                  minWidth: '240px',
                  padding: '0.75rem 1rem',
                  fontSize: '0.95rem',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-main)',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              />
              <button type="submit" className="btn btn-accent btn-lg" style={{ padding: '0.75rem 1.5rem' }}>
                <Download size={18} /> Archive Channel
              </button>
            </form>

            {/* Quick Filter Selector Pills */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '0.75rem',
              paddingTop: '0.75rem',
              borderTop: '1px solid var(--border-subtle)',
              fontSize: '0.8125rem',
              color: 'var(--text-muted)'
            }}>
              <span style={{ fontWeight: 600 }}>Filter:</span>
              <button
                type="button"
                onClick={() => setMediaFilter('both')}
                style={{
                  background: mediaFilter === 'both' ? 'var(--accent-light)' : 'transparent',
                  color: mediaFilter === 'both' ? 'var(--accent-primary)' : 'var(--text-muted)',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.2rem 0.6rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                All Media
              </button>
              <button
                type="button"
                onClick={() => setMediaFilter('pdf')}
                style={{
                  background: mediaFilter === 'pdf' ? 'var(--accent-light)' : 'transparent',
                  color: mediaFilter === 'pdf' ? 'var(--accent-primary)' : 'var(--text-muted)',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.2rem 0.6rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                PDFs Only
              </button>
              <button
                type="button"
                onClick={() => setMediaFilter('video')}
                style={{
                  background: mediaFilter === 'video' ? 'var(--accent-light)' : 'transparent',
                  color: mediaFilter === 'video' ? 'var(--accent-primary)' : 'var(--text-muted)',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.2rem 0.6rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Videos Only
              </button>
            </div>
          </div>

          {/* 3 Friendly Guarantee Pills */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem',
            flexWrap: 'wrap',
            fontSize: '0.875rem',
            color: 'var(--text-muted)'
          }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
              <Check size={16} style={{ color: 'var(--accent-sage)' }} /> Reverse Upload Order (<code className="mono">reverse=True</code>)
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
              <Check size={16} style={{ color: 'var(--accent-sage)' }} /> Original File Dates Preserved
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
              <Check size={16} style={{ color: 'var(--accent-sage)' }} /> Sequential Indexing (<code className="mono">0001_</code>)
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
