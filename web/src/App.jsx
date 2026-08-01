import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import LiveArchiver from './components/LiveArchiver';
import Features from './components/Features';
import CliBuilder from './components/CliBuilder';
import InstallGuide from './components/InstallGuide';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <HowItWorks />
        <LiveArchiver />
        <Features />
        <CliBuilder />
        <InstallGuide />
      </main>
      <Footer />
    </div>
  );
}
