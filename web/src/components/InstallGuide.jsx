import React, { useState } from 'react';
import { Terminal, Copy, Check, ChevronDown, ChevronUp, ExternalLink, ShieldCheck, Key } from 'lucide-react';

export default function InstallGuide() {
  const [activeOs, setActiveOs] = useState('arch');
  const [openFaq, setOpenFaq] = useState(0);
  const [copiedStep, setCopiedStep] = useState(null);

  const osGuides = {
    arch: [
      { label: '1. Prerequisites (Arch Linux)', cmd: 'sudo pacman -S python python-pip libnotify git' },
      { label: '2. Clone & Virtual Environment', cmd: 'git clone https://github.com/unknownmember4u/TeleMediaArchiver.git\ncd TeleMediaArchiver\npython -m venv venv\nsource venv/bin/activate' },
      { label: '3. Install Dependencies', cmd: 'pip install -r requirements.txt' },
      { label: '4. Setup .env & Run', cmd: 'cp .env.example .env\npython main.py' }
    ],
    ubuntu: [
      { label: '1. Prerequisites (Ubuntu / Debian)', cmd: 'sudo apt update && sudo apt install python3 python3-pip python3-venv libnotify-bin git -y' },
      { label: '2. Clone & Virtual Environment', cmd: 'git clone https://github.com/unknownmember4u/TeleMediaArchiver.git\ncd TeleMediaArchiver\npython3 -m venv venv\nsource venv/bin/activate' },
      { label: '3. Install Dependencies', cmd: 'pip install -r requirements.txt' },
      { label: '4. Setup .env & Run', cmd: 'cp .env.example .env\npython3 main.py' }
    ],
    fedora: [
      { label: '1. Prerequisites (Fedora)', cmd: 'sudo dnf install python3 python3-pip libnotify git -y' },
      { label: '2. Clone & Virtual Environment', cmd: 'git clone https://github.com/unknownmember4u/TeleMediaArchiver.git\ncd TeleMediaArchiver\npython3 -m venv venv\nsource venv/bin/activate' },
      { label: '3. Install Dependencies', cmd: 'pip install -r requirements.txt' },
      { label: '4. Setup .env & Run', cmd: 'cp .env.example .env\npython3 main.py' }
    ],
    macos: [
      { label: '1. Prerequisites (macOS via Homebrew)', cmd: 'brew install python git' },
      { label: '2. Clone & Virtual Environment', cmd: 'git clone https://github.com/unknownmember4u/TeleMediaArchiver.git\ncd TeleMediaArchiver\npython3 -m venv venv\nsource venv/bin/activate' },
      { label: '3. Install Dependencies & Run', cmd: 'pip install -r requirements.txt\ncp .env.example .env\npython3 main.py' }
    ]
  };

  const faqs = [
    {
      q: 'Why use TeleMediaArchiver instead of Telegram Bot API or Desktop Client?',
      a: 'Telegram Bot API has strict file download limits (max 20MB files). TeleMediaArchiver uses Telegram MTProto API (via Telethon), allowing you to download files up to 2GB/4GB in size, access private channels, and iterate messages in strict reverse upload order.'
    },
    {
      q: 'How does original upload timestamp preservation work?',
      a: 'When a document or video is retrieved from Telegram, TeleMediaArchiver extracts the exact msg.date datetime object and invokes Python os.utime(file_path, (timestamp, timestamp)). This updates the local file modification date on Linux/POSIX filesystems.'
    },
    {
      q: 'What happens if my network disconnects mid-download?',
      a: 'TeleMediaArchiver writes every downloaded message ID to download_history.json. When re-run, it automatically skips already downloaded messages and continues from the exact serial index where it left off.'
    },
    {
      q: 'Is my Telegram API credential secure?',
      a: 'Yes! API_ID and API_HASH are stored strictly in your local .env file on your local machine. No external servers or telemetry are used.'
    }
  ];

  const copySnippet = (cmd, idx) => {
    navigator.clipboard.writeText(cmd);
    setCopiedStep(idx);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  return (
    <section id="docs" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div className="badge badge-sage" style={{ marginBottom: '0.75rem' }}>
            Setup & Documentation
          </div>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}>
            Installation & API Guide
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Follow the quick setup steps for your distribution or OS below to start archiving media in under 2 minutes.
          </p>
        </div>

        {/* OS Selector Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
          {[
            { id: 'arch', label: 'Arch Linux' },
            { id: 'ubuntu', label: 'Ubuntu / Debian' },
            { id: 'fedora', label: 'Fedora' },
            { id: 'macos', label: 'macOS' }
          ].map(os => (
            <button
              key={os.id}
              onClick={() => setActiveOs(os.id)}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                fontWeight: 600,
                border: '1px solid',
                borderColor: activeOs === os.id ? 'var(--text-main)' : 'var(--border-subtle)',
                background: activeOs === os.id ? 'var(--text-main)' : 'var(--bg-card)',
                color: activeOs === os.id ? '#FFF' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              {os.label}
            </button>
          ))}
        </div>

        {/* Setup Steps Cards */}
        <div style={{ maxWidth: '820px', margin: '0 auto 4rem auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {osGuides[activeOs].map((step, idx) => (
            <div key={idx} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{
                background: 'var(--bg-subtle)',
                padding: '0.65rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-subtle)'
              }}>
                <span>{step.label}</span>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => copySnippet(step.cmd, idx)}
                >
                  {copiedStep === idx ? <Check size={13} style={{ color: 'var(--accent-sage)' }} /> : <Copy size={13} />}
                  {copiedStep === idx ? 'Copied' : 'Copy'}
                </button>
              </div>

              <pre style={{
                background: 'var(--term-bg)',
                color: 'var(--term-text)',
                padding: '1rem 1.25rem',
                margin: 0,
                fontSize: '0.85rem',
                overflowX: 'auto'
              }} className="mono">
                {step.cmd}
              </pre>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '1.75rem' }}>
            Frequently Asked Questions
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqs.map((faq, idx) => (
              <div key={idx} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '1.1rem 1.25rem',
                    textAlign: 'left',
                    background: 'var(--bg-card)',
                    border: 'none',
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'var(--text-main)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                {openFaq === idx && (
                  <div style={{
                    padding: '0 1.25rem 1.25rem 1.25rem',
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.6,
                    borderTop: '1px solid var(--border-subtle)'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
