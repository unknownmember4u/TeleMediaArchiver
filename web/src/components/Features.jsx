import React from 'react';
import { Clock, Hash, Calendar, Filter, RotateCcw, Bell, Shield, Cpu, Zap, HardDrive } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: <Clock size={22} style={{ color: 'var(--accent-primary)' }} />,
      badge: 'MTProto Reverse Scan',
      title: 'Strict Chronological Order',
      description: 'Scans and fetches channel messages starting from the very first upload up to the newest message using MTProto reverse iteration.'
    },
    {
      icon: <Hash size={22} style={{ color: 'var(--accent-sage)' }} />,
      badge: 'Zero Index Shift',
      title: 'Sequential Serial Numbering',
      description: 'Prefixes filenames automatically (0001_, 0002_, ...) so your local file manager sorted by name matches original channel sequence.'
    },
    {
      icon: <Calendar size={22} style={{ color: 'var(--accent-blue)' }} />,
      badge: 'os.utime Preservation',
      title: 'Original Upload Timestamps',
      description: 'Extracts message upload datetime and applies it directly to file access/modification timestamps on disk via Python os.utime.'
    },
    {
      icon: <Filter size={22} style={{ color: 'var(--accent-primary)' }} />,
      badge: 'Mime & Extension Filter',
      title: 'Smart Media Type Filters',
      description: 'Target specifically PDF documents (.pdf) or HD Video files (.mp4, .mkv, .avi, .mov, .webm) while skipping text noise.'
    },
    {
      icon: <RotateCcw size={22} style={{ color: 'var(--accent-sage)' }} />,
      badge: 'JSON History State',
      title: 'Resumable Downloads',
      description: 'Saves progress state into download_history.json. Safely interrupt anytime and resume without duplicate downloads or broken indices.'
    },
    {
      icon: <Bell size={22} style={{ color: 'var(--accent-blue)' }} />,
      badge: 'Hyprland & Wayland Ready',
      title: 'Native Linux Notifications',
      description: 'Fires native system popups via notify-send upon archive completion with summary counts and total download stats.'
    }
  ];

  return (
    <section id="features" className="section" style={{ background: 'var(--bg-subtle)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge badge-terracotta" style={{ marginBottom: '0.75rem' }}>
            Built for Arch Linux & Power Users
          </div>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}>
            Engineered for Precision Telegram Archiving
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Every feature is crafted to give you total control over Telegram media extraction without missing files or broken sequences.
          </p>
        </div>

        {/* Feature Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {featureList.map((item, idx) => (
            <div key={idx} className="card card-interactive">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.6rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
                <span className="badge badge-subtle" style={{ fontSize: '0.7rem' }}>
                  {item.badge}
                </span>
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
