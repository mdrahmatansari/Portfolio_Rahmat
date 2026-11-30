import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Toast from './components/Toast';
import ResumeModal from './components/ResumeModal';

import Hero from './sections/Hero';
import QuickStats from './sections/QuickStats';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Entrepreneurship from './sections/Entrepreneurship';
import Education from './sections/Education';
import LearningJourney from './sections/LearningJourney';
import Services from './sections/Services';
import GithubActivity from './sections/GithubActivity';
import ResumeCta from './sections/ResumeCta';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Locked permanently to vibrant Dark Mode (single mode)
    document.documentElement.classList.add('dark');
    localStorage.setItem('rahmat_portfolio_theme', 'dark');
  }, []);

  const showToast = ({ type, message }) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 transition-colors duration-300 overflow-x-hidden selection:bg-indigo-600 selection:text-white relative">
      {/* Ambient background glows for rich colorful atmosphere */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed top-1/3 right-10 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-1/4 left-10 w-[600px] h-[400px] bg-emerald-600/8 rounded-full blur-[150px] pointer-events-none -z-10" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <QuickStats />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Entrepreneurship />
        <Education />
        <LearningJourney />
        <Services />
        <GithubActivity />
        <ResumeCta onOpenResume={() => setIsResumeOpen(true)} />
        <Contact onShowToast={showToast} />
      </main>

      <Footer />

      <BackToTop />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
