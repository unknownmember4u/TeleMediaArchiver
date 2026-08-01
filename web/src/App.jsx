import React from 'react';
import Navbar from './components/Navbar';
import LiveArchiver from './components/LiveArchiver';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-main)' }}>
      <Navbar />
      <main style={{ flex: 1, paddingTop: '2.5rem', paddingBottom: '4rem' }}>
        <LiveArchiver />
      </main>
      <Footer />
    </div>
  );
}
