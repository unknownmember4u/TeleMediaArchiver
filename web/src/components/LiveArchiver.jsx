import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, RotateCcw, Download, Terminal, CheckCircle2, 
  FileText, Video, Folder, Settings, Key, Bell, 
  ChevronDown, ChevronUp, RefreshCw, Sparkles, Check, HardDrive
} from 'lucide-react';

export default function LiveArchiver() {
  // Main user inputs
  const [channel, setChannel] = useState('@Python_Masterclass_Archive');
  const [outputDir, setOutputDir] = useState('./downloads');
  const [filterMode, setFilterMode] = useState('both'); // 'both', 'pdf', 'video'
  const [limit, setLimit] = useState('15');
  const [notify, setNotify] = useState(true);
  
  // Advanced options toggle
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [apiId, setApiId] = useState('28471920');
  const [apiHash, setApiHash] = useState('9f8a3c4b1e7d206f5a4e3b1c2d3e4f5a');
  const [showConfigModal, setShowConfigModal] = useState(false);

  // Execution state
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [downloadedFiles, setDownloadedFiles] = useState([]);
  const [activeTab, setActiveTab] = useState('explorer'); // 'explorer' | 'activity'
  const [speed, setSpeed] = useState('14.8 MB/s');

  const frameCardRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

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
    setProgress(0);
    setLogs([]);
    setDownloadedFiles([]);
    setActiveTab('explorer');

    if (frameCardRef.current) {
      frameCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    addLog(`Connected to Telegram channel ${channel}`, 'success');
    addLog(`Sorting messages in reverse upload order (0001_ to latest)`, 'info');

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
        addLog(`Completed! All ${filteredItems.length} files saved sequentially.`, 'success');
        return;
      }

      const item = filteredItems[currentIdx];
      const seqStr = String(currentIdx + 1).padStart(4, '0');
      const dateCompact = item.originalTimestamp.replace(/[- :]/g, '').slice(0, 14);
      const filename = `${seqStr}_${dateCompact}_${item.title}.${item.type === 'pdf' ? 'pdf' : 'mp4'}`;

      addLog(`Downloaded [${currentIdx + 1}/${filteredItems.length}] ${filename}`, 'download');
      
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

      const speeds = ['14.2 MB/s', '18.6 MB/s', '16.1 MB/s', '21.4 MB/s', '13.8 MB/s'];
      setSpeed(speeds[currentIdx % speeds.length]);

    }, 1100);
  };

  const addLog = (msg, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, msg, type }]);
  };

  const resetAll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setProgress(0);
    setLogs([]);
    setDownloadedFiles([]);
  };

  return (
    <section id="demo" className="section" style={{ background: 'var(--bg-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2.5rem auto' }}>
          <div className="badge badge-terracotta" style={{ marginBottom: '0.75rem' }}>
            Live Web Downloader
          </div>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>
            Try the Channel Media Archiver
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Enter any Telegram channel link, select what to download, and watch the files download in exact chronological order.
          </p>
        </div>

        {/* Clean Main Downloader Container */}
        <div 
          ref={frameCardRef}
          className="card" 
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            padding: '1.75rem',
            background: '#FFFFFF',
            border: isRunning ? '2px solid var(--accent-primary)' : '1px solid var(--border-medium)',
            boxShadow: isRunning ? '0 0 24px rgba(200, 109, 81, 0.15)' : 'var(--shadow-md)',
            transition: 'all 0.3s ease'
          }}
        >

          {/* Simple Control Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
            
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <input 
                type="text"
                value={channel}
                onChange={e => setChannel(e.target.value)}
                placeholder="Telegram Channel URL or @username"
                className="mono"
                style={{
                  flex: 1,
                  minWidth: '260px',
                  padding: '0.75rem 1rem',
                  fontSize: '0.9rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-medium)',
                  background: 'var(--bg-main)',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              />

              <button 
                className="btn btn-accent btn-lg" 
                onClick={startDownload}
                disabled={isRunning}
                style={{ padding: '0.75rem 1.75rem' }}
              >
                {isRunning ? <RefreshCw size={18} className="spin" /> : <Play size={18} />}
                {isRunning ? 'Archiving...' : 'Start Download'}
              </button>
            </div>

            {/* Filter Pills & Advanced Options Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              
              {/* Media Type Filter Pills */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)' }}>Media:</span>
                {[
                  { id: 'both', label: 'All Media' },
                  { id: 'pdf', label: 'PDFs Only' },
                  { id: 'video', label: 'Videos Only' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => setFilterMode(opt.id)}
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid',
                      borderColor: filterMode === opt.id ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      background: filterMode === opt.id ? 'var(--accent-light)' : 'var(--bg-subtle)',
                      color: filterMode === opt.id ? 'var(--accent-primary)' : 'var(--text-muted)',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Advanced Settings Accordion Toggle */}
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.375rem'
                }}
              >
                <Settings size={14} /> Options {showAdvanced ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

            </div>

            {/* Collapsible Advanced Settings Panel */}
            {showAdvanced && (
              <div style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem',
                marginTop: '0.5rem'
              }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Download Directory
                  </label>
                  <input 
                    type="text" 
                    value={outputDir} 
                    onChange={e => setOutputDir(e.target.value)} 
                    className="mono" 
                    style={{ width: '100%', padding: '0.45rem', fontSize: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }} 
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Message Scan Limit
                  </label>
                  <select 
                    value={limit} 
                    onChange={e => setLimit(e.target.value)} 
                    style={{ width: '100%', padding: '0.45rem', fontSize: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}
                  >
                    <option value="5">Scan 5 items</option>
                    <option value="15">Scan 15 items</option>
                    <option value="50">Scan 50 items</option>
                  </select>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.25rem' }}>
                  <button 
                    type="button"
                    onClick={() => setShowConfigModal(true)} 
                    className="btn btn-secondary btn-sm"
                  >
                    <Key size={13} /> Telegram API Keys
                  </button>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <input type="checkbox" checked={notify} onChange={e => setNotify(e.target.checked)} /> Desktop Notify
                  </label>
                </div>
              </div>
            )}

          </div>

          {/* Download Progress Status Bar */}
          {progress > 0 && (
            <div style={{ marginBottom: '1.25rem', background: 'var(--bg-main)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="pulse-dot" /> Archive Progress
                </span>
                <span style={{ color: 'var(--accent-primary)' }} className="mono">{progress}% • {speed}</span>
              </div>
              <div style={{ background: 'var(--border-subtle)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ background: 'var(--accent-primary)', height: '100%', width: `${progress}%`, transition: 'width 0.4s ease' }} />
              </div>
            </div>
          )}

          {/* Results Display Area: Tabs & Table */}
          <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            
            {/* Header Tabs */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--bg-subtle)',
              padding: '0.6rem 1rem',
              borderBottom: '1px solid var(--border-subtle)'
            }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => setActiveTab('explorer')}
                  style={{
                    padding: '0.35rem 0.85rem',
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
                  <Folder size={14} /> Archived Media Files ({downloadedFiles.length})
                </button>

                <button
                  onClick={() => setActiveTab('activity')}
                  style={{
                    padding: '0.35rem 0.85rem',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    background: activeTab === 'activity' ? 'var(--text-main)' : 'transparent',
                    color: activeTab === 'activity' ? '#FFF' : 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.375rem'
                  }}
                >
                  <Terminal size={14} /> Live Activity Log
                </button>
              </div>

              <button 
                onClick={resetAll} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-subtle)' }}
                title="Reset Downloader"
              >
                <RotateCcw size={15} />
              </button>
            </div>

            {/* Tab 1: Clean File Table */}
            {activeTab === 'explorer' && (
              <div style={{ padding: '1rem', minHeight: '340px', maxHeight: '440px', overflowY: 'auto', overscrollBehavior: 'contain' }}>
                {downloadedFiles.length === 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '280px', color: 'var(--text-subtle)' }}>
                    <Folder size={42} style={{ marginBottom: '0.75rem', opacity: 0.3 }} />
                    <p style={{ fontWeight: 500 }}>No files downloaded yet.</p>
                    <p style={{ fontSize: '0.8125rem' }}>Click "Start Download" above to archive channel media.</p>
                  </div>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-subtle)', textAlign: 'left', color: 'var(--text-muted)' }}>
                        <th style={{ padding: '0.5rem' }}>Seq #</th>
                        <th style={{ padding: '0.5rem' }}>Filename</th>
                        <th style={{ padding: '0.5rem' }}>Size</th>
                        <th style={{ padding: '0.5rem' }}>Upload Date</th>
                        <th style={{ padding: '0.5rem', textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {downloadedFiles.map((file) => (
                        <tr key={file.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          <td style={{ padding: '0.65rem 0.5rem', fontWeight: 700, color: 'var(--accent-primary)' }} className="mono">
                            {file.serial}
                          </td>
                          <td style={{ padding: '0.65rem 0.5rem', fontWeight: 600 }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                              {file.type === 'pdf' ? <FileText size={15} style={{ color: 'var(--accent-primary)' }} /> : <Video size={15} style={{ color: 'var(--accent-blue)' }} />}
                              {file.filename}
                            </span>
                          </td>
                          <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-muted)' }}>{file.size}</td>
                          <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-muted)' }} className="mono">{file.timestamp}</td>
                          <td style={{ padding: '0.65rem 0.5rem', textAlign: 'right' }}>
                            <button 
                              className="btn btn-secondary btn-sm"
                              onClick={() => alert(`Simulated export of ${file.filename}`)}
                            >
                              <Download size={13} /> Save File
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* Tab 2: Activity Log */}
            {activeTab === 'activity' && (
              <div style={{
                background: 'var(--term-bg)',
                color: 'var(--term-text)',
                padding: '1.25rem',
                minHeight: '340px',
                maxHeight: '440px',
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                fontSize: '0.85rem'
              }} className="mono">
                {logs.length === 0 ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '280px', color: 'var(--term-muted)' }}>
                    Activity logs will appear here during download...
                  </div>
                ) : (
                  logs.map((item, index) => (
                    <div key={index} style={{ marginBottom: '0.4rem', lineHeight: '1.4' }}>
                      <span style={{ color: 'var(--term-muted)', marginRight: '0.5rem' }}>[{item.timestamp}]</span>
                      <span style={{ color: item.type === 'success' ? 'var(--term-green)' : item.type === 'download' ? 'var(--term-cyan)' : 'var(--term-text)' }}>
                        {item.msg}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Telegram API Key Modal */}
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
          <div className="card" style={{ maxWidth: '460px', width: '100%', background: '#FFF' }}>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem' }}>Telegram API Setup</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Free credentials from <a href="https://my.telegram.org" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-primary)' }}>my.telegram.org</a>.
            </p>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>API_ID</label>
              <input 
                type="text"
                value={apiId}
                onChange={e => setApiId(e.target.value)}
                className="mono"
                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>API_HASH</label>
              <input 
                type="text"
                value={apiHash}
                onChange={e => setApiHash(e.target.value)}
                className="mono"
                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button className="btn btn-secondary" onClick={() => setShowConfigModal(false)}>Close</button>
              <button className="btn btn-primary" onClick={() => setShowConfigModal(false)}>Save</button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
