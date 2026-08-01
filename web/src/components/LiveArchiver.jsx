import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, RotateCcw, Download, Terminal, CheckCircle2, 
  FileText, Video, Folder, Settings, Key, Search, Check, CheckSquare, Square
} from 'lucide-react';

export default function LiveArchiver() {
  // Channel & User Inputs
  const [channel, setChannel] = useState('@TrainWithShubham');
  const [username, setUsername] = useState('HerePrakash');
  const [outputDir, setOutputDir] = useState('./downloads/TrainWithShubham');
  
  // Step state: 'input' | 'fetched' | 'downloading' | 'completed'
  const [step, setStep] = useState('fetched');
  const [filterMode, setFilterMode] = useState('both'); // 'both', 'pdf', 'video'
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected items state (IDs)
  const [selectedIds, setSelectedIds] = useState([]);
  
  // Execution state
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [downloadedFiles, setDownloadedFiles] = useState([]);
  const [activeTab, setActiveTab] = useState('resources'); // 'resources' | 'activity'
  const [speed, setSpeed] = useState('18.5 MB/s');
  const [showConfigModal, setShowConfigModal] = useState(false);

  const frameCardRef = useRef(null);
  const intervalRef = useRef(null);

  // Complete Channel Resource Database for TrainWithShubham / DevOps Channels
  const allChannelResources = [
    { id: 1, type: 'pdf', title: '01_Linux_Fundamentals_and_Commands_Handbook', size: '5.2 MB', originalTimestamp: '2026-08-01 08:30:15' },
    { id: 2, type: 'video', title: '02_Bash_Shell_Scripting_Full_Lecture_Video', size: '112.4 MB', originalTimestamp: '2026-08-01 08:45:00' },
    { id: 3, type: 'pdf', title: '03_Git_GitHub_Workflows_and_Rebase_Cheatsheet', size: '3.8 MB', originalTimestamp: '2026-08-01 09:12:30' },
    { id: 4, type: 'video', title: '04_Docker_Containers_Volumes_Networking_Masterclass', size: '185.0 MB', originalTimestamp: '2026-08-01 09:40:00' },
    { id: 5, type: 'pdf', title: '05_Docker_Compose_Multi_Container_Architecture_Notes', size: '4.1 MB', originalTimestamp: '2026-08-01 10:05:22' },
    { id: 6, type: 'video', title: '06_Kubernetes_Cluster_Pods_Services_Lecture', size: '245.8 MB', originalTimestamp: '2026-08-01 10:35:10' },
    { id: 7, type: 'pdf', title: '07_Kubernetes_Deployments_StatefulSets_Handbook', size: '6.9 MB', originalTimestamp: '2026-08-01 11:00:00' },
    { id: 8, type: 'video', title: '08_Helm_Charts_Package_Management_Tutorial', size: '168.2 MB', originalTimestamp: '2026-08-01 11:25:44' },
    { id: 9, type: 'pdf', title: '09_Terraform_Infrastructure_As_Code_HCL_Notes', size: '5.6 MB', originalTimestamp: '2026-08-01 11:50:00' },
    { id: 10, type: 'video', title: '10_Ansible_Automation_Playbooks_Lecture', size: '198.5 MB', originalTimestamp: '2026-08-01 12:15:30' },
    { id: 11, type: 'pdf', title: '11_Jenkins_CI_CD_Declarative_Pipeline_Cheatsheet', size: '4.7 MB', originalTimestamp: '2026-08-01 12:40:00' },
    { id: 12, type: 'video', title: '12_GitHub_Actions_Workflows_Automated_Deployments', size: '154.3 MB', originalTimestamp: '2026-08-01 13:10:15' },
    { id: 13, type: 'pdf', title: '13_Prometheus_Grafana_Monitoring_Guide', size: '7.2 MB', originalTimestamp: '2026-08-01 13:35:00' },
    { id: 14, type: 'video', title: '14_AWS_Cloud_Architecture_EC2_S3_VPC_Lecture', size: '290.1 MB', originalTimestamp: '2026-08-01 14:00:45' },
    { id: 15, type: 'pdf', title: '15_DevSecOps_Security_Scanning_Notes', size: '4.9 MB', originalTimestamp: '2026-08-01 14:25:00' },
    { id: 16, type: 'video', title: '16_System_Design_Scalability_Masterclass', size: '215.6 MB', originalTimestamp: '2026-08-01 14:55:20' }
  ];

  // Initialize selected IDs with all resources
  useEffect(() => {
    setSelectedIds(allChannelResources.map(r => r.id));
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleFetchResources = (e) => {
    if (e) e.preventDefault();
    setStep('fetched');
    addLog(`Authenticated as user @${username}`, 'success');
    addLog(`Fetched all resources from Telegram channel ${channel}`, 'info');
    setSelectedIds(allChannelResources.map(r => r.id));
  };

  // Filtered resources list based on media type & search query
  const displayedResources = allChannelResources.filter(item => {
    const matchesFilter = filterMode === 'both' || item.type === filterMode;
    const matchesSearch = searchQuery === '' || item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === displayedResources.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(displayedResources.map(r => r.id));
    }
  };

  const toggleSelectItem = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(item => item !== id));
    } else {
      setSelectedIds(prev => [...prev, id]);
    }
  };

  const startBatchDownload = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    const itemsToDownload = allChannelResources.filter(r => selectedIds.includes(r.id));
    if (itemsToDownload.length === 0) return;

    setIsRunning(true);
    setStep('downloading');
    setProgress(0);
    setLogs([]);
    setDownloadedFiles([]);
    setActiveTab('resources');

    if (frameCardRef.current) {
      frameCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    addLog(`User @${username} initiating download for channel ${channel}...`, 'success');
    addLog(`Queued ${itemsToDownload.length} resources for sequential download in ${outputDir}`, 'info');

    let currentIdx = 0;

    intervalRef.current = setInterval(() => {
      if (currentIdx >= itemsToDownload.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsRunning(false);
        setStep('completed');
        setProgress(100);
        addLog(`Successfully downloaded all ${itemsToDownload.length} resources from ${channel}!`, 'success');
        return;
      }

      const item = itemsToDownload[currentIdx];
      const seqStr = String(currentIdx + 1).padStart(4, '0');
      const dateCompact = item.originalTimestamp.replace(/[- :]/g, '').slice(0, 14);
      const filename = `${seqStr}_${dateCompact}_${item.title}.${item.type === 'pdf' ? 'pdf' : 'mp4'}`;

      addLog(`Downloaded [${currentIdx + 1}/${itemsToDownload.length}] ${filename}`, 'download');
      
      const newFileItem = {
        id: item.id,
        serial: seqStr,
        filename: filename,
        title: item.title,
        type: item.type,
        size: item.size,
        timestamp: item.originalTimestamp,
        path: `${outputDir}/${filename}`
      };

      setDownloadedFiles(prev => [...prev, newFileItem]);
      currentIdx++;
      setProgress(Math.round((currentIdx / itemsToDownload.length) * 100));

      const speeds = ['18.2 MB/s', '21.6 MB/s', '19.4 MB/s', '24.1 MB/s', '17.8 MB/s'];
      setSpeed(speeds[currentIdx % speeds.length]);

    }, 700);
  };

  const addLog = (msg, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, msg, type }]);
  };

  const resetAll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setStep('fetched');
    setProgress(0);
    setLogs([]);
    setDownloadedFiles([]);
  };

  return (
    <section id="downloader" style={{ background: 'transparent' }}>
      <div className="container">
        
        {/* Main Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2rem auto' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
            Telegram Channel Media Downloader
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.5 }}>
            Download all videos, notes, and PDFs from any Telegram channel all at once.
          </p>
        </div>

        {/* Downloader Container */}
        <div 
          ref={frameCardRef}
          className="card" 
          style={{
            maxWidth: '980px',
            margin: '0 auto',
            padding: '1.75rem',
            background: '#FFFFFF',
            border: isRunning ? '2px solid var(--accent-primary)' : '1px solid var(--border-medium)',
            boxShadow: isRunning ? '0 0 24px rgba(200, 109, 81, 0.15)' : 'var(--shadow-md)',
            borderRadius: 'var(--radius-lg)',
            transition: 'all 0.3s ease'
          }}
        >

          {/* STEP 1: Ask User for Target Channel & Username */}
          <div style={{
            background: 'var(--bg-subtle)',
            padding: '1.25rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            border: '1px solid var(--border-subtle)'
          }}>
            <form onSubmit={handleFetchResources} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                
                {/* Target Channel */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-main)' }}>
                    1. Target Telegram Channel link / @username:
                  </label>
                  <input 
                    type="text"
                    value={channel}
                    onChange={e => setChannel(e.target.value)}
                    placeholder="e.g. @TrainWithShubham or t.me/TrainWithShubham"
                    className="mono"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      fontSize: '0.9rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-medium)',
                      background: '#FFFFFF',
                      color: 'var(--text-main)',
                      outline: 'none'
                    }}
                  />
                </div>

                {/* Telegram User */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-main)' }}>
                    2. Telegram Account Username / Session:
                  </label>
                  <input 
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="e.g. HerePrakash"
                    className="mono"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      fontSize: '0.9rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-medium)',
                      background: '#FFFFFF',
                      color: 'var(--text-main)',
                      outline: 'none'
                    }}
                  />
                </div>

              </div>

              {/* Quick Presets & Submit */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', fontWeight: 600 }}>Quick Presets:</span>
                  {['@TrainWithShubham', '@DevOps_Full_Course', '@Python_Masterclass'].map(preset => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setChannel(preset);
                        setOutputDir(`./downloads/${preset.replace('@', '')}`);
                      }}
                      className="mono"
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-main)',
                        fontSize: '0.75rem',
                        padding: '0.2rem 0.55rem',
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer'
                      }}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <button 
                  type="submit" 
                  className="btn btn-secondary btn-sm"
                  style={{ fontWeight: 700 }}
                >
                  <Search size={14} /> Scan Channel Resources
                </button>
              </div>
            </form>
          </div>

          {/* STEP 2 & 3: Resource Discovery List & Batch Download Action */}
          {step !== 'input' && (
            <div>
              
              {/* Header Bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1rem'
              }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    Resources in <span style={{ color: 'var(--accent-primary)' }}>{channel}</span>
                  </h3>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                    Discovered {allChannelResources.length} total media items ({allChannelResources.filter(r=>r.type==='video').length} Videos, {allChannelResources.filter(r=>r.type==='pdf').length} PDFs).
                  </p>
                </div>

                {/* Primary Download All Button */}
                <button 
                  className="btn btn-accent btn-lg" 
                  onClick={startBatchDownload}
                  disabled={isRunning || selectedIds.length === 0}
                  style={{ padding: '0.75rem 1.75rem', fontSize: '0.95rem' }}
                >
                  <Download size={18} />
                  {isRunning 
                    ? `Downloading (${downloadedFiles.length}/${selectedIds.length})...` 
                    : `Download All ${selectedIds.length} Resources at Once`}
                </button>
              </div>

              {/* Progress Indicator */}
              {progress > 0 && (
                <div style={{
                  marginBottom: '1.25rem',
                  background: 'var(--bg-main)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="pulse-dot" /> Downloading to <code className="mono">{outputDir}</code>
                    </span>
                    <span style={{ color: 'var(--accent-primary)' }} className="mono">{progress}% • {speed}</span>
                  </div>
                  <div style={{ background: 'var(--border-subtle)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ background: 'var(--accent-primary)', height: '100%', width: `${progress}%`, transition: 'width 0.3s ease' }} />
                  </div>
                </div>
              )}

              {/* Filter Tabs & Search Bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1rem'
              }}>
                
                {/* Media Filter Tabs */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  {[
                    { id: 'both', label: `All (${allChannelResources.length})` },
                    { id: 'video', label: `Videos (${allChannelResources.filter(r => r.type === 'video').length})` },
                    { id: 'pdf', label: `PDFs (${allChannelResources.filter(r => r.type === 'pdf').length})` }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setFilterMode(tab.id)}
                      style={{
                        padding: '0.35rem 0.75rem',
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid',
                        borderColor: filterMode === tab.id ? 'var(--accent-primary)' : 'var(--border-subtle)',
                        background: filterMode === tab.id ? 'var(--accent-light)' : 'var(--bg-subtle)',
                        color: filterMode === tab.id ? 'var(--accent-primary)' : 'var(--text-muted)',
                        cursor: 'pointer'
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Search & Select All controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Filter by keyword (e.g. Docker)..."
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.8125rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-medium)',
                      outline: 'none',
                      minWidth: '220px'
                    }}
                  />

                  <button
                    onClick={toggleSelectAll}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: 'var(--accent-primary)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    {selectedIds.length === displayedResources.length ? <CheckSquare size={15} /> : <Square size={15} />}
                    Select All ({displayedResources.length})
                  </button>
                </div>

              </div>

              {/* Resource List Table / Grid */}
              <div style={{
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                maxHeight: '440px',
                overflowY: 'auto',
                background: 'var(--bg-main)'
              }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-subtle)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.65rem', width: '40px' }}>
                        <input 
                          type="checkbox"
                          checked={selectedIds.length === displayedResources.length && displayedResources.length > 0}
                          onChange={toggleSelectAll}
                        />
                      </th>
                      <th style={{ padding: '0.65rem' }}>Resource Name</th>
                      <th style={{ padding: '0.65rem' }}>Type</th>
                      <th style={{ padding: '0.65rem' }}>Size</th>
                      <th style={{ padding: '0.65rem' }}>Original Date</th>
                      <th style={{ padding: '0.65rem', textAlign: 'right' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedResources.map((item) => {
                      const isSelected = selectedIds.includes(item.id);
                      const isDownloaded = downloadedFiles.some(f => f.id === item.id);

                      return (
                        <tr 
                          key={item.id} 
                          style={{
                            borderBottom: '1px solid var(--border-subtle)',
                            background: isDownloaded ? 'rgba(45, 122, 88, 0.05)' : isSelected ? '#FFFFFF' : 'transparent',
                            transition: 'background var(--transition-fast)'
                          }}
                        >
                          <td style={{ padding: '0.65rem' }}>
                            <input 
                              type="checkbox" 
                              checked={isSelected} 
                              onChange={() => toggleSelectItem(item.id)} 
                            />
                          </td>
                          <td style={{ padding: '0.65rem', fontWeight: 600 }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                              {item.type === 'pdf' ? (
                                <FileText size={16} style={{ color: 'var(--accent-primary)' }} />
                              ) : (
                                <Video size={16} style={{ color: 'var(--accent-blue)' }} />
                              )}
                              {item.title}
                            </span>
                          </td>
                          <td style={{ padding: '0.65rem' }}>
                            <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', background: item.type === 'pdf' ? 'var(--accent-light)' : 'var(--bg-subtle)' }}>
                              {item.type.toUpperCase()}
                            </span>
                          </td>
                          <td style={{ padding: '0.65rem', color: 'var(--text-muted)' }}>{item.size}</td>
                          <td style={{ padding: '0.65rem', color: 'var(--text-muted)' }} className="mono">{item.originalTimestamp}</td>
                          <td style={{ padding: '0.65rem', textAlign: 'right' }}>
                            {isDownloaded ? (
                              <span style={{ color: 'var(--accent-sage)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                                <CheckCircle2 size={15} /> Downloaded
                              </span>
                            ) : (
                              <button 
                                className="btn btn-secondary btn-sm"
                                onClick={() => {
                                  setSelectedIds([item.id]);
                                  startBatchDownload();
                                }}
                                style={{ padding: '0.2rem 0.55rem', fontSize: '0.75rem' }}
                              >
                                Download
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Terminal CLI Command Snippet */}
              <div style={{
                marginTop: '1.25rem',
                background: '#1a1a1a',
                color: '#e0e0e0',
                padding: '0.85rem 1.1rem',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                fontSize: '0.8125rem'
              }} className="mono">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Terminal size={15} style={{ color: '#4ade80' }} />
                  <span>python main.py -c {channel} -o {outputDir}</span>
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(`python main.py -c ${channel} -o ${outputDir}`)}
                  style={{
                    background: '#333',
                    border: '1px solid #444',
                    color: '#fff',
                    fontSize: '0.75rem',
                    padding: '0.25rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer'
                  }}
                >
                  Copy Command
                </button>
              </div>

            </div>
          )}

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
