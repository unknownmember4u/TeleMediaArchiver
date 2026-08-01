import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LiveArchiver from './components/LiveArchiver';
import CliBuilder from './components/CliBuilder';
import Features from './components/Features';
import InstallGuide from './components/InstallGuide';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <LiveArchiver />
        <CliBuilder />
        <Features />
        <InstallGuide />
      </main>
      <Footer />
    </div>
  );
}
