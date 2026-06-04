import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Code2, Briefcase } from 'lucide-react';

const Hero = () => {
  const words = ["Full Stack Developer", "MERN Stack Developer", "Software Engineer", "Web Developer"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const timer = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(timer);
  }, []);

  // Typing effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 40 : 100); // Speed up deleting

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, index]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center py-16 px-6 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Text Section */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-white/10 text-xs font-medium text-slate-300 tracking-wide"
          >
            <Briefcase size={12} /> Computer Science Engineering Student
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Hi, I'm <span className="bg-gradient-to-r from-neon-blue via-cyan-400 to-neon-purple bg-clip-text text-transparent drop-shadow-sm font-sans">THICKISH S</span>
          </motion.h1>

          {/* Dynamic Typing Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center lg:justify-start gap-2.5 text-lg sm:text-xl md:text-2xl text-slate-300 min-h-[40px]"
          >
            <Code2 size={20} className="text-neon-blue shrink-0" />
            <span>I'm a </span>
            <span className="font-semibold text-white border-b-2 border-neon-blue/30 pb-0.5">
              {words[index].substring(0, subIndex)}
              <span className={`text-neon-blue font-bold ${blink ? 'opacity-100' : 'opacity-0'}`}>|</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            Computer Science Engineering student focused on building clean, responsive web applications with the MERN stack, solid backend APIs, and practical problem-solving through code.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950 font-extrabold text-sm shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(189,0,255,0.5)] transform hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              View Projects <ArrowRight size={16} />
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-white/20 text-slate-200 hover:text-white font-semibold text-sm transform hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Contact Me <Mail size={16} />
            </button>

            <a
              href="/resume.pdf"
              download="Thickish_S_Resume.pdf"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-slate-300 hover:text-white font-semibold text-sm transition-all"
            >
              <Download size={16} className="text-neon-blue" /> Resume
            </a>
          </motion.div>
        </div>

        {/* Profile Image Section */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-80 md:h-80"
          >
            <div className="absolute -inset-1 rounded-full border-2 border-neon-blue/30"></div>

            {/* Profile Frame */}
            <div className="absolute inset-1 rounded-full overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center shadow-xl">
              <img
                src="/profile.png"
                alt="Portrait of Thickish S in a black button-down shirt"
                className="w-full h-full object-cover object-[center_20%] scale-105"
              />
            </div>
            
            {/* Floating details badge */}
            <div className="absolute -bottom-4 -right-4 bg-slate-950/95 border border-white/10 px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-lg">
              <div className="p-1.5 rounded-lg bg-neon-blue/15 border border-neon-blue/25 text-neon-blue">
                <Code2 size={16} />
              </div>
              <div className="text-left">
                <span className="text-[9px] text-slate-500 uppercase tracking-widest block leading-none">Focus</span>
                <span className="text-xs text-white font-bold tracking-wide">Full Stack Web</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
