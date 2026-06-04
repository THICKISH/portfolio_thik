import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowUp } from 'lucide-react';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

// Components
import StatCards from './components/StatCards';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visitorCount, setVisitorCount] = useState(142);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor Window Scroll for header progress and Scroll-to-Top visibility
  useEffect(() => {
    const handleScroll = () => {
      // Scroll Top Visibility
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Scroll Progress calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme Toggler
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = "#030014";
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = "#f8fafc";
    }
  }, [isDarkMode]);

  // Visitor Counter API trigger on load
  useEffect(() => {
    const fetchAndIncrementStats = async () => {
      try {
        const response = await fetch('/api/stats/increment', { method: 'POST' });
        const data = await response.json();
        if (data.success) {
          setVisitorCount(data.count);
        }
      } catch (error) {
        console.warn("Unable to connect to backend server. Running counter in offline simulation mode.");
      }
    };
    fetchAndIncrementStats();
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-550 ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Top Fixed Scroll Progress Indicator */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-neon-blue via-cyan-400 to-neon-purple z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Header */}
      <header className="fixed top-4 left-4 right-4 z-40">
        <nav className={`max-w-6xl mx-auto rounded-2xl border transition-all duration-300 ${
          isDarkMode 
            ? 'glass border-white/10 shadow-lg' 
            : 'glass-light border-slate-200/50 shadow-md bg-white/70'
        } px-6 py-4 flex items-center justify-between`}>
          
          {/* Logo Name */}
          <button 
            onClick={() => scrollToSection('top')}
            className="flex items-center gap-2 text-left cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neon-blue to-neon-purple flex items-center justify-center text-slate-950 font-black text-sm shadow-[0_0_10px_rgba(0,240,255,0.3)]">
              T
            </div>
            <span className={`font-bold tracking-wider font-sans group-hover:text-neon-blue transition-colors ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              THICKISH S
            </span>
          </button>

          {/* Desktop Navigation Link Items */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  isDarkMode 
                    ? 'text-slate-400 hover:text-white' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Header Side: Mode Toggle & Mobile Menu Trigger */}
          <div className="flex items-center gap-4">
            
            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                isDarkMode 
                  ? 'bg-slate-900/60 border-white/5 text-yellow-400 hover:border-yellow-400/40 hover:bg-yellow-400/5 shadow-[0_0_10px_rgba(250,204,21,0.05)]' 
                  : 'bg-slate-100 border-slate-200 text-purple-600 hover:border-purple-600/40 hover:bg-purple-600/5 shadow-sm'
              }`}
              aria-label="Toggle Theme Mode"
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Mobile Burger Trigger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2.5 rounded-xl border transition-colors cursor-pointer ${
                isDarkMode ? 'bg-slate-900/60 border-white/5 text-white' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Panel Drawer */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`md:hidden mt-2 rounded-2xl border p-4 flex flex-col gap-3 shadow-xl ${
              isDarkMode ? 'glass border-white/10' : 'bg-white/95 border-slate-200 text-slate-800'
            }`}
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`py-2 text-left text-sm font-semibold uppercase tracking-wider border-b border-white/5 last:border-b-0 cursor-pointer ${
                  isDarkMode ? 'text-slate-350 hover:text-white' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </header>

      {/* Main Body Section Modules */}
      <main id="top" className="pt-28 pb-16 space-y-12">
        
        {/* Landing Hero Screen */}
        <Hero />

        {/* Stats Summary Dashboard Divider Banner */}
        <div className="max-w-6xl mx-auto px-6 py-6">
          <StatCards />
        </div>

        {/* About Me Details Timeline Section */}
        <About />

        {/* Skills Competency Progress Section */}
        <Skills />

        {/* Featured Projects Grid Showcase */}
        <Projects />

        {/* Vertical Tab Experience Section */}
        <Experience />

        {/* Credentials and Milestones Grid Section */}
        <Achievements />

        {/* Contact Form Details and Emailer Section */}
        <Contact />

      </main>

      {/* Scroll-to-Top button */}
      {showScrollTop && (
        <motion.button
          onClick={() => scrollToSection('top')}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          className={`fixed bottom-6 right-6 z-40 p-3.5 rounded-full border cursor-pointer transition-all ${
            isDarkMode 
              ? 'bg-slate-900 border-white/10 text-neon-blue shadow-[0_0_10px_rgba(0,240,255,0.2)] hover:border-neon-blue/40' 
              : 'bg-white border-slate-200 text-slate-700 shadow-md hover:bg-slate-50'
          }`}
          aria-label="Scroll to top of page"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}

      {/* Footer Element */}
      <footer className={`border-t py-12 px-6 ${
        isDarkMode ? 'border-white/5 bg-slate-950/70' : 'border-slate-200 bg-slate-50 text-slate-600'
      }`}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-neon-blue to-neon-purple flex items-center justify-center text-slate-950 font-black text-[10px]">
              T
            </div>
            <span className="font-bold text-xs tracking-wider text-white">THICKISH S</span>
          </div>

          {/* Visitor Stats Counter */}
          <div className="flex items-center gap-2 text-xs font-mono bg-slate-900/60 border border-white/5 px-3 py-1.5 rounded-xl shadow-inner">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-slate-400">Total Visits Captured:</span>
            <span className="text-neon-blue font-bold tracking-wider">{visitorCount}</span>
          </div>

          {/* Social and rights */}
          <div className="text-right text-[11px] text-slate-500 font-mono">
            &copy; 2026 THICKISH S. All rights reserved. 
          </div>

        </div>
      </footer>
    </div>
  );
}

export default App;
