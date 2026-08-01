import React, { useState } from 'react';
import { Copy, Check, Terminal, Sliders, FileCode, CheckSquare, Square } from 'lucide-react';

export default function CliBuilder() {
  const [channel, setChannel] = useState('@mycoursechannel');
  const [output, setOutput] = useState('./downloads');
  const [pdfsOnly, setPdfsOnly] = useState(false);
  const [videosOnly, setVideosOnly] = useState(false);
  const [notify, setNotify] = useState(true);
  const [limit, setLimit] = useState('');
  const [envFile, setEnvFile] = useState('.env');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedEnv, setCopiedEnv] = useState(false);

  // Build command line string
  const buildCommand = () => {
    let cmd = 'python main.py';
    if (channel) cmd += ` -c ${channel}`;
    if (output && output !== './downloads') cmd += ` -o ${output}`;
    if (pdfsOnly) cmd += ' --pdfs-only';
    if (videosOnly) cmd += ' --videos-only';
    if (notify) cmd += ' --notify';
    if (limit) cmd += ` --limit ${limit}`;
    if (envFile && envFile !== '.env') cmd += ` --env ${envFile}`;
    return cmd;
  };

  const buildEnvSnippet = () => {
    return `API_ID=12345678
API_HASH=0123456789abcdef0123456789abcdef
PHONE_NUMBER=+1234567890
DOWNLOAD_DIR=${output || './downloads'}`;
  };

  const copyCmd = () => {
    navigator.clipboard.writeText(buildCommand());
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const copyEnv = () => {
    navigator.clipboard.writeText(buildEnvSnippet());
    setCopiedEnv(true);
    setTimeout(() => setCopiedEnv(false), 2000);
  };

  return (
    <section id="cli-builder" className="section">
      <div className="container">
        
        {/* Section Title */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div className="badge badge-sage" style={{ marginBottom: '0.75rem' }}>
            Visual Command Builder
          </div>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}>
            Generate CLI Commands & Environment Files
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Configure arguments visually below to construct exact, copy-pasteable Python terminal commands and <code className="mono">.env</code> templates.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="builder-layout-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

          
          {/* Left Column: Visual Options */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sliders size={18} style={{ color: 'var(--accent-primary)' }} />
              <span>Command Arguments</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Target Channel (<code className="mono">-c / --channel</code>)
                </label>
                <input 
                  type="text" 
                  value={channel} 
                  onChange={e => setChannel(e.target.value)}
                  className="mono"
                  style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Output Directory (<code className="mono">-o / --output</code>)
                </label>
                <input 
                  type="text" 
                  value={output} 
                  onChange={e => setOutput(e.target.value)}
                  className="mono"
                  style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}
                />
              </div>

              {/* Toggles */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    setPdfsOnly(!pdfsOnly);
                    if (!pdfsOnly) setVideosOnly(false);
                  }}
                  style={{
                    padding: '0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid',
                    borderColor: pdfsOnly ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    background: pdfsOnly ? 'var(--accent-light)' : 'var(--bg-main)',
                    color: pdfsOnly ? 'var(--accent-primary)' : 'var(--text-main)',
                    fontWeight: 600,
                    fontSize: '0.8125rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {pdfsOnly ? <CheckSquare size={16} /> : <Square size={16} />}
                  <span>--pdfs-only</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setVideosOnly(!videosOnly);
                    if (!videosOnly) setPdfsOnly(false);
                  }}
                  style={{
                    padding: '0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid',
                    borderColor: videosOnly ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    background: videosOnly ? 'var(--accent-light)' : 'var(--bg-main)',
                    color: videosOnly ? 'var(--accent-primary)' : 'var(--text-main)',
                    fontWeight: 600,
                    fontSize: '0.8125rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {videosOnly ? <CheckSquare size={16} /> : <Square size={16} />}
                  <span>--videos-only</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Limit Count (<code className="mono">--limit</code>)
                  </label>
                  <input 
                    type="number" 
                    placeholder="All"
                    value={limit} 
                    onChange={e => setLimit(e.target.value)}
                    className="mono"
                    style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setNotify(!notify)}
                    style={{
                      padding: '0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid',
                      borderColor: notify ? 'var(--accent-sage)' : 'var(--border-subtle)',
                      background: notify ? 'var(--accent-sage-light)' : 'var(--bg-main)',
                      color: notify ? 'var(--accent-sage)' : 'var(--text-main)',
                      fontWeight: 600,
                      fontSize: '0.8125rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    {notify ? <CheckSquare size={16} /> : <Square size={16} />}
                    <span>--notify (Linux)</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Generated Code Snippets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            {/* Command Output Card */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{
                background: 'var(--term-surface)',
                padding: '0.6rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--term-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--term-text)', fontSize: '0.8125rem', fontWeight: 600 }}>
                  <Terminal size={14} style={{ color: 'var(--accent-primary)' }} /> Generated Terminal Command
                </div>
                <button 
                  onClick={copyCmd}
                  className="btn btn-secondary btn-sm"
                  style={{ background: 'rgba(255,255,255,0.1)', color: '#FFF', borderColor: 'transparent', padding: '0.25rem 0.6rem' }}
                >
                  {copiedCmd ? <Check size={13} style={{ color: 'var(--term-green)' }} /> : <Copy size={13} />}
                  {copiedCmd ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div style={{ background: 'var(--term-bg)', padding: '1.25rem', color: 'var(--term-green)', fontSize: '0.9rem' }} className="mono">
                {buildCommand()}
              </div>
            </div>

            {/* .env Output Card */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{
                background: 'var(--term-surface)',
                padding: '0.6rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--term-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--term-text)', fontSize: '0.8125rem', fontWeight: 600 }}>
                  <FileCode size={14} style={{ color: 'var(--term-amber)' }} /> Generated .env Config Template
                </div>
                <button 
                  onClick={copyEnv}
                  className="btn btn-secondary btn-sm"
                  style={{ background: 'rgba(255,255,255,0.1)', color: '#FFF', borderColor: 'transparent', padding: '0.25rem 0.6rem' }}
                >
                  {copiedEnv ? <Check size={13} style={{ color: 'var(--term-green)' }} /> : <Copy size={13} />}
                  {copiedEnv ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <pre style={{ background: 'var(--term-bg)', padding: '1.25rem', color: 'var(--term-text)', fontSize: '0.85rem', margin: 0, overflowX: 'auto' }} className="mono">
                {buildEnvSnippet()}
              </pre>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
