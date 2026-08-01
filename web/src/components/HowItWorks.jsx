import React from 'react';
import { Link, Filter, ArrowRight, Download, CheckCircle2 } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Paste Telegram Channel Link',
      desc: 'Enter any public or private channel link (e.g., @mychannel or t.me/mychannel). TeleMediaArchiver connects securely via MTProto API.',
      icon: <Link size={24} style={{ color: 'var(--accent-primary)' }} />
    },
    {
      num: '02',
      title: 'Select Media & Filtering',
      desc: 'Choose whether to download PDF course documents, MP4/MKV video lectures, or both with custom limits.',
      icon: <Filter size={24} style={{ color: 'var(--accent-sage)' }} />
    },
    {
      num: '03',
      title: 'Archive in Perfect Order',
      desc: 'Files are saved with sequential serial numbers (0001_, 0002_...) and exact original upload timestamps on disk.',
      icon: <Download size={24} style={{ color: 'var(--accent-blue)' }} />
    }
  ];

  return (
    <section className="section" style={{ background: '#FFFFFF' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3rem auto' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            How TeleMediaArchiver Works
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Simple 3-step process to download channel media without missing files or broken file order.
          </p>
        </div>

        <div className="responsive-grid">
          {steps.map((step, idx) => (
            <div key={idx} className="card" style={{ padding: '2rem', position: 'relative' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem'
              }}>
                <div style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {step.icon}
                </div>
                <span className="mono" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--border-medium)' }}>
                  {step.num}
                </span>
              </div>

              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{step.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
