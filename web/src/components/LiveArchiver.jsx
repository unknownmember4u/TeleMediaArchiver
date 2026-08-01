import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, RotateCcw, Download, Terminal, CheckCircle2, 
  FileText, Video, Folder, Settings, ShieldAlert, Key, Bell, 
  Filter, Layers, ArrowRight, Check, HardDrive, RefreshCw
} from 'lucide-react';

export default function LiveArchiver() {
  // Input settings
  const [channel, setChannel] = useState('@Python_Masterclass_Archive');
  const [outputDir, setOutputDir] = useState('./downloads');
  const [filterMode, setFilterMode] = useState('both'); // 'both', 'pdf', 'video'
  const [limit, setLimit] = useState('15');
  const [notify, setNotify] = useState(true);
  
  // API credentials setup modal state
  const [apiId, setApiId] = useState('28471920');
  const [apiHash, setApiHash] = useState('9f8a3c4b1e7d206f5a4e3b1c2d3e4f5a');
  const [showConfigModal, setShowConfigModal] = useState(false);

  // Download simulation execution state
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [downloadedFiles, setDownloadedFiles] = useState([]);
  const [activeTab, setActiveTab] = useState('terminal'); // 'terminal' | 'explorer'
  const [speed, setSpeed] = useState('14.8 MB/s');

  const terminalEndRef = useRef(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Demo file generator database
  const sampleMediaItems = [
    { type: 'pdf', title: '01_Python_Basics_and_Environment_Setup', size: '4.8 MB', originalTimestamp: '2026-08-01 08:30:15' },
    { type: 'video', title: '02_Variables_DataTypes_ControlFlow', size: '85.4 MB', originalTimestamp: '2026-08-01 08:45:00' },
    { type: 'pdf', title: '03_Functions_Modules_Decorators_Cheatsheet', size: '2.1 MB', originalTimestamp: '2026-08-01 09:12:30' },
    { type: 'video', title: '04_Object_Oriented_Programming_DeepDive', size: '142.0 MB', originalTimestamp: '2026-08-01 09:40:00' },
    { type: 'pdf', title: '05_Asyncio_and_Telethon_API_Docs', size: '6.5 MB', originalTimestamp: '2026-08-01 10:05:22' },
    { type: 'video', title: '06_Building_Scalable_Telegram_Archivers', size: '198.2 MB', originalTimestamp: '2026-08-01 10:35:10' },
    { type: 'pdf', title: '07_Security_Auth_and_Session_Storage', size: '3.4 MB', originalTimestamp: '2026-08-01 11:00:00' },
    { type: 'video', title: '08_Advanced_MTProto_Stream_Processing', size: '210.5 MB', originalTimestamp: '2026-08-01 11:25:44' },
  ];

  const startDownload = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(true);
    setIsPaused(false);
    setProgress(0);
    setLogs([]);
    setDownloadedFiles([]);
    setActiveTab('terminal');

    // Smoothly focus on the terminal frame card
    if (frameCardRef.current) {
      frameCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    addLog(`[TeleMediaArchiver] Initializing session...`, 'info');
    addLog(`[Config] Loading environment from .env (API_ID=${apiId.slice(0, 4)}****)`, 'info');
    
    setTimeout(() => {
      addLog(`[MTProto] Connecting to Telegram servers...`, 'info');
      addLog(`[MTProto] Authorized as Telegram User (+1 *** *** 7890)`, 'success');
    }, 600);

    setTimeout(() => {
      addLog(`[Channel] Resolving channel target '${channel}'...`, 'info');
      addLog(`[Channel] Target resolved: 'Python Masterclass Archives' (ID: -1008291471)`, 'success');
      addLog(`[Filter] Filter settings: PDFs=${filterMode !== 'video'}, Videos=${filterMode !== 'pdf'}`, 'info');
      addLog(`[Sort] Ordering channel history: reverse=True (Chronological: Oldest -> Newest)`, 'warn');
    }, 1400);

    // Simulation loop
    let currentIdx = 0;
    const filteredItems = sampleMediaItems.filter(item => {
      if (filterMode === 'pdf') return item.type === 'pdf';
      if (filterMode === 'video') return item.type === 'video';
      return true;
    }).slice(0, parseInt(limit) || 10);

    intervalRef.current = setInterval(() => {
      if (currentIdx >= filteredItems.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsRunning(false);
        setProgress(100);
        addLog(`[Complete] Archived ${filteredItems.length} media items in strict upload order!`, 'success');
        if (notify) {
          addLog(`[Linux] Sent desktop notification via notify-send: "Download Complete: ${filteredItems.length} files saved."`, 'info');
        }
        return;
      }

      const item = filteredItems[currentIdx];
      const seqStr = String(currentIdx + 1).padStart(4, '0');
      const dateCompact = item.originalTimestamp.replace(/[- :]/g, '').slice(0, 14);
      const filename = `${seqStr}_${dateCompact}_${item.title}.${item.type === 'pdf' ? 'pdf' : 'mp4'}`;

      addLog(`[Downloading] [${currentIdx + 1}/${filteredItems.length}] ${filename} (${item.size})`, 'download');
      
      const newFileItem = {
        id: currentIdx + 1,
        serial: seqStr,
        filename: filename,
        type: item.type,
        size: item.size,
        timestamp: item.originalTimestamp,
        path: `${outputDir}/${filename}`
      };

      setDownloadedFiles(prev => [...prev, newFileItem]);
      currentIdx++;
      setProgress(Math.round((currentIdx / filteredItems.length) * 100));
      
      // Update simulated speed
      const speeds = ['12.4 MB/s', '16.8 MB/s', '14.2 MB/s', '19.1 MB/s', '11.5 MB/s'];
      setSpeed(speeds[currentIdx % speeds.length]);

    }, 1200);
  };

  const addLog = (msg, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, msg, type }]);
  };

  const resetAll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setIsPaused(false);
    setProgress(0);
    setLogs([]);
    setDownloadedFiles([]);
  };

  return (
    <section id="demo" className="section" style={{ background: 'var(--bg-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div className="badge badge-terracotta" style={{ marginBottom: '0.75rem' }}>
            Interactive Web Playground
          </div>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}>
            Experience the Live Archiver in Action
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Configure your target Telegram channel, media filters, and directory below. Watch the live MTProto chronological stream execute in real time.
          </p>
        </div>

        {/* Archiver Layout Grid */}
        <div className="archiver-layout-grid" style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '1.5rem', alignItems: 'start' }}>

          
          {/* Left Panel: Configuration Controls */}
          <div className="card">
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                <Settings size={18} style={{ color: 'var(--accent-primary)' }} />
                <span>Archiver Options</span>
              </div>
              <button 
                onClick={() => setShowConfigModal(true)}
                className="btn btn-secondary btn-sm"
                title="Configure Telegram API Keys"
              >
                <Key size={14} /> API Keys
              </button>
            </div>

            {/* Target Channel */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.375rem' }}>
                Telegram Channel Username / URL
              </label>
              <input 
                type="text"
                value={channel}
                onChange={e => setChannel(e.target.value)}
                placeholder="@mychannel or https://t.me/mychannel"
                className="mono"
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  fontSize: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-medium)',
                  background: 'var(--bg-main)',
                  color: 'var(--text-main)'
                }}
              />
            </div>

            {/* Output Directory */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.375rem' }}>
                Local Download Directory
              </label>
              <input 
                type="text"
                value={outputDir}
                onChange={e => setOutputDir(e.target.value)}
                className="mono"
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  fontSize: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-medium)',
                  background: 'var(--bg-main)',
                  color: 'var(--text-main)'
                }}
              />
            </div>

            {/* Media Filter Selector */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.375rem' }}>
                Media Type Filter
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.375rem' }}>
                {[
                  { id: 'both', label: 'PDFs & Videos' },
                  { id: 'pdf', label: 'PDFs Only' },
                  { id: 'video', label: 'Videos Only' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => setFilterMode(opt.id)}
                    style={{
                      padding: '0.45rem 0.35rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid',
                      borderColor: filterMode === opt.id ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      background: filterMode === opt.id ? 'var(--accent-light)' : 'var(--bg-main)',
                      color: filterMode === opt.id ? 'var(--accent-primary)' : 'var(--text-muted)',
                      cursor: 'pointer'
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Limit Scan Count */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.375rem' }}>
                Message Scan Limit
              </label>
              <select
                value={limit}
                onChange={e => setLimit(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  fontSize: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-medium)',
                  background: 'var(--bg-main)',
                  color: 'var(--text-main)'
                }}
              >
                <option value="5">Scan first 5 items</option>
                <option value="15">Scan first 15 items</option>
                <option value="50">Scan first 50 items</option>
                <option value="999">Full Channel Scan (No Limit)</option>
              </select>
            </div>

            {/* Linux Desktop Notification */}
            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-main)' }}>
                Desktop Notify (<code className="mono">notify-send</code>)
              </span>
              <input 
                type="checkbox"
                checked={notify}
                onChange={e => setNotify(e.target.checked)}
                style={{ width: 16, height: 16, cursor: 'pointer', accentColor: 'var(--accent-primary)' }}
              />
            </div>

            {/* Start Button */}
            <button 
              className="btn btn-accent" 
              style={{ width: '100%', padding: '0.75rem' }}
              onClick={startDownload}
              disabled={isRunning}
            >
              {isRunning ? <RefreshCw size={16} className="spin" /> : <Play size={16} />}
              {isRunning ? 'Archiving Channel Media...' : 'Start Chronological Archive'}
            </button>

          </div>

          {/* Right Panel: Terminal Output & Explorer Tabs */}
          <div 
            ref={frameCardRef}
            className="card" 
            style={{ 
              padding: 0, 
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              border: isRunning ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
              boxShadow: isRunning ? '0 0 24px rgba(200, 109, 81, 0.2)' : 'var(--shadow-sm)'
            }}
          >
            
            {/* Header Tabs */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--bg-subtle)',
              padding: '0.75rem 1.25rem',
              borderBottom: '1px solid var(--border-subtle)'
            }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button
                  onClick={() => setActiveTab('terminal')}
                  style={{
                    padding: '0.375rem 0.85rem',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    background: activeTab === 'terminal' ? 'var(--text-main)' : 'transparent',
                    color: activeTab === 'terminal' ? '#FFF' : 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.375rem'
                  }}
                >
                  <Terminal size={14} /> Live Rich Console
                </button>

                <button
                  onClick={() => setActiveTab('explorer')}
                  style={{
                    padding: '0.375rem 0.85rem',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    background: activeTab === 'explorer' ? 'var(--text-main)' : 'transparent',
                    color: activeTab === 'explorer' ? '#FFF' : 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.375rem'
                  }}
                >
                  <Folder size={14} /> Archived Files ({downloadedFiles.length})
                </button>

                {isRunning && (
                  <span className="badge badge-terracotta" style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem' }}>
                    🔒 Frame Scroll Active
                  </span>
                )}
              </div>

              {/* Terminal status & reset */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {isRunning && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-sage)', fontWeight: 600 }} className="mono">
                    ⚡ {speed}
                  </span>
                )}
                <button 
                  onClick={resetAll} 
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-subtle)' }}
                  title="Reset Console"
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            </div>

            {/* Progress Bar Header */}
            {progress > 0 && (
              <div style={{ background: 'var(--bg-main)', padding: '0.5rem 1.25rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  <span>Overall Channel Archive Progress</span>
                  <span>{progress}%</span>
                </div>
                <div style={{ background: 'var(--border-subtle)', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ background: 'var(--accent-primary)', height: '100%', width: `${progress}%`, transition: 'width 0.4s ease' }} />
                </div>
              </div>
            )}

            {/* Tab Content 1: Live Rich Terminal */}
            {activeTab === 'terminal' && (
              <div style={{
                background: 'var(--term-bg)',
                color: 'var(--term-text)',
                padding: '1.25rem',
                minHeight: '380px',
                maxHeight: '460px',
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                fontSize: '0.85rem'
              }} className="mono">

                {logs.length === 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '320px', color: 'var(--term-muted)' }}>
                    <Terminal size={36} style={{ marginBottom: '0.75rem', opacity: 0.5 }} />
                    <p>Click "Start Chronological Archive" to launch the simulation stream.</p>
                  </div>
                ) : (
                  logs.map((item, index) => (
                    <div key={index} style={{ marginBottom: '0.4rem', lineHeight: '1.4' }}>
                      <span style={{ color: 'var(--term-muted)', marginRight: '0.5rem' }}>[{item.timestamp}]</span>
                      {item.type === 'success' && <span style={{ color: 'var(--term-green)' }}>{item.msg}</span>}
                      {item.type === 'warn' && <span style={{ color: 'var(--term-amber)' }}>{item.msg}</span>}
                      {item.type === 'download' && <span style={{ color: 'var(--term-cyan)' }}>{item.msg}</span>}
                      {item.type === 'info' && <span style={{ color: 'var(--term-text)' }}>{item.msg}</span>}
                    </div>
                  ))
                )}
                <div ref={terminalEndRef} />
              </div>
            )}

            {/* Tab Content 2: Archived Files Explorer */}
            {activeTab === 'explorer' && (
              <div style={{ padding: '1rem', minHeight: '380px', maxHeight: '460px', overflowY: 'auto', overscrollBehavior: 'contain' }}>

                {downloadedFiles.length === 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--text-subtle)' }}>
                    <Folder size={36} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
                    <p>No archived files yet. Run the archiver to generate sequential outputs.</p>
                  </div>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-subtle)', textAlign: 'left', color: 'var(--text-muted)' }}>
                        <th style={{ padding: '0.5rem' }}>Index</th>
                        <th style={{ padding: '0.5rem' }}>Filename</th>
                        <th style={{ padding: '0.5rem' }}>Size</th>
                        <th style={{ padding: '0.5rem' }}>Upload Timestamp</th>
                        <th style={{ padding: '0.5rem', textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {downloadedFiles.map((file) => (
                        <tr key={file.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          <td style={{ padding: '0.6rem 0.5rem', fontWeight: 700, color: 'var(--accent-primary)' }} className="mono">
                            {file.serial}
                          </td>
                          <td style={{ padding: '0.6rem 0.5rem', fontWeight: 600 }} className="mono">
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
                              {file.type === 'pdf' ? <FileText size={14} style={{ color: 'var(--accent-primary)' }} /> : <Video size={14} style={{ color: 'var(--accent-blue)' }} />}
                              {file.filename}
                            </span>
                          </td>
                          <td style={{ padding: '0.6rem 0.5rem', color: 'var(--text-muted)' }}>{file.size}</td>
                          <td style={{ padding: '0.6rem 0.5rem', color: 'var(--text-muted)' }} className="mono">{file.timestamp}</td>
                          <td style={{ padding: '0.6rem 0.5rem', textAlign: 'right' }}>
                            <button 
                              className="btn btn-secondary btn-sm"
                              onClick={() => alert(`Simulated export of ${file.filename}`)}
                            >
                              <Download size={12} /> Save
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* API Key Modal */}
      {showConfigModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(4px)',
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          <div className="card" style={{ maxWidth: '480px', width: '100%', background: '#FFF' }}>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem' }}>Telegram API Credentials</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              TeleMediaArchiver uses Telegram's MTProto client API. Obtain your free <code className="mono">API_ID</code> and <code className="mono">API_HASH</code> from <a href="https://my.telegram.org" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-primary)' }}>my.telegram.org</a>.
            </p>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>API_ID (Integer)</label>
              <input 
                type="text"
                value={apiId}
                onChange={e => setApiId(e.target.value)}
                className="mono"
                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>API_HASH (String)</label>
              <input 
                type="text"
                value={apiHash}
                onChange={e => setApiHash(e.target.value)}
                className="mono"
                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button className="btn btn-secondary" onClick={() => setShowConfigModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowConfigModal(false)}>Save Settings</button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
