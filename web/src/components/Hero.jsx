import React, { useState } from 'react';
import { Play, Copy, Check, Terminal, Shield, ArrowDown, FileText, Video, Sparkles } from 'lucide-react';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const installCmd = 'git clone https://github.com/unknownmember4u/TeleMediaArchiver.git && cd TeleMediaArchiver';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToDemo = () => {
    const el = document.getElementById('demo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="section" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="container">
        <div style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center' }}>
          
          {/* Top Pill */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <span className="badge badge-terracotta">
              <Sparkles size={12} /> Arch Linux & Hyprland Ready
            </span>
            <span className="badge badge-subtle">
              Telegram MTProto Protocol
            </span>
          </div>

          {/* Editorial Headline */}
          <h1 style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem',
            color: 'var(--text-main)'
          }}>
            Chronological Telegram Media Archiving, <span style={{
              color: 'var(--accent-primary)',
              fontStyle: 'italic',
              fontWeight: 700
            }}>Perfected.</span>
          </h1>

          {/* Subheadline */}
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '2.25rem',
            maxWidth: '680px',
            margin: '0 auto 2.25rem auto'
          }}>
            Download all PDFs & videos from any Telegram channel in exact chronological upload order with sequential numbering (<code className="mono">0001_</code>), original upload timestamps (<code className="mono">os.utime</code>), and zero duplicate downloads.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <button 
              className="btn btn-accent btn-lg"
              onClick={scrollToDemo}
            >
              <Play size={18} /> Try Live Archiver Demo
            </button>

            <button 
              className="btn btn-secondary btn-lg"
              onClick={copyToClipboard}
            >
              {copied ? <Check size={18} style={{ color: 'var(--accent-sage)' }} /> : <Copy size={18} />}
              {copied ? 'Copied to Clipboard!' : 'Copy Setup Command'}
            </button>
          </div>

          {/* Code Bar */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '0.5rem 1rem',
            fontSize: '0.85rem',
            color: 'var(--text-muted)'
          }} className="mono">
            <Terminal size={14} style={{ color: 'var(--accent-primary)' }} />
            <span>python main.py -c @channelusername --pdfs-only --notify</span>
          </div>

        </div>

        {/* Hero Interactive Terminal Card Visual */}
        <div style={{ marginTop: '3.5rem', maxWidth: '980px', margin: '3.5rem auto 0 auto' }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-lg)' }}>
            
            {/* Window Header */}
            <div style={{
              background: 'var(--term-surface)',
              padding: '0.75rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--term-border)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F' }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--term-muted)', marginLeft: '0.5rem' }} className="mono">
                  telemedia_archiver.py — zsh
                </span>
              </div>
              <div className="badge badge-sage" style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem' }}>
                Reverse Chronological Mode
              </div>
            </div>

            {/* Window Body */}
            <div style={{ background: 'var(--term-bg)', padding: '1.5rem', color: 'var(--term-text)' }} className="mono">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem' }}>
                
                <div>
                  <span style={{ color: 'var(--term-cyan)' }}>[TeleMediaArchiver]</span> Connected to MTProto session <span style={{ color: 'var(--term-amber)' }}>'telemedia_session'</span>
                </div>

                <div>
                  <span style={{ color: 'var(--term-green)' }}>✓ Target channel resolved:</span> <span style={{ color: '#FFF' }}>@TechCourseLibrary</span> (ID: -10019847291)
                </div>

                <div>
                  <span style={{ color: 'var(--term-amber)' }}>⚡ Scanning channel messages...</span> (reverse=True order: oldest to newest)
                </div>

                {/* Progress Item 1 */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--term-border)', marginTop: '0.4rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <span style={{ color: '#FFF', fontWeight: 600 }}>0001_20260801_091500_Python_Concurrency_Guide.pdf</span>
                    <span style={{ color: 'var(--term-green)' }}>100% (14.2 MB)</span>
                  </div>
                  <div style={{ background: '#333', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ background: 'var(--term-green)', height: '100%', width: '100%' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--term-muted)', marginTop: '0.3rem' }}>
                    <span>Timestamp: 2026-08-01 09:15:00</span>
                    <span>Status: os.utime applied ✓</span>
                  </div>
                </div>

                {/* Progress Item 2 */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--term-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <span style={{ color: '#FFF', fontWeight: 600 }}>0002_20260801_093022_Lecture_01_Introduction.mp4</span>
                    <span style={{ color: 'var(--term-cyan)' }}>78% • 18.4 MB/s</span>
                  </div>
                  <div style={{ background: '#333', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ background: 'var(--term-cyan)', height: '100%', width: '78%', transition: 'width 0.5s ease' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--term-muted)', marginTop: '0.3rem' }}>
                    <span>Speed: 18.4 MB/s • ETA: 00:04</span>
                    <span>Saving to: ./downloads/0002_20260801_...</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
