import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen, Compass } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto font-sans relative">
      <div className="space-y-12">
        
        {/* Section Title */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans flex items-center justify-center md:justify-start gap-3">
            <span className="text-neon-blue font-mono font-normal">01.</span> About Me
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Biography & Objective */}
          <div className="lg:col-span-7 space-y-6 text-slate-300">
            <h3 className="text-lg font-bold text-white tracking-wide">
              Building Reliable Software for Real-World Use
            </h3>
            
            <p className="text-sm md:text-base leading-relaxed">
              I am a Computer Science Engineering student based in India with a strong interest in full-stack web development. I enjoy turning ideas into working products—from responsive frontends to structured backends and databases.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              I focus on writing clean, maintainable code and shipping practical applications using React, Node.js, and the MERN stack. I also practice data structures and algorithms regularly to strengthen my problem-solving skills.
            </p>

            {/* Career Objective card */}
            <div className="glass border border-white/5 rounded-2xl p-5 md:p-6 space-y-3 relative overflow-hidden">
              <div className="absolute top-0 left-0 bottom-0 w-[4px] bg-gradient-to-b from-neon-blue to-neon-purple" />
              <h4 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                <Compass size={16} className="text-neon-blue" /> Career Objective
              </h4>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                To secure a role as a Full Stack Developer or Software Engineer where I can contribute to building scalable web applications, collaborate with teams, and grow through hands-on development experience.
              </p>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-bold text-white tracking-wide flex items-center gap-2.5">
              <GraduationCap className="text-neon-purple" /> Academic Chronicle
            </h3>

            {/* Timeline element */}
            <div className="relative border-l border-white/10 pl-6 ml-3 space-y-8">
              
              {/* College timeline card */}
              <div className="relative">
                {/* Timeline node */}
                <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border border-neon-blue flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-ping" />
                </span>
                
                <div className="glass border border-white/5 rounded-2xl p-5 space-y-3 shadow-lg">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1"><Calendar size={12} /> 2023 - Present</span>
                    <span className="bg-neon-blue/10 text-neon-blue px-2.5 py-0.5 rounded-full border border-neon-blue/20">B.E.</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm md:text-base">
                      Sri Eshwr College of Engineering
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">
                      Computer Science and Engineering
                    </p>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-xl border border-white/5 text-xs font-mono">
                    <span className="text-slate-500">Cumulative CGPA:</span>
                    <span className="text-neon-blue font-bold">8.25 / 10</span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <BookOpen size={10} /> Core Coursework
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {["Algorithms", "DBMS", "Machine Learning", "Operating Systems", "OOP (Java)"].map((course, i) => (
                        <span key={i} className="text-[9px] bg-white/5 text-slate-300 px-2 py-0.5 rounded border border-white/5">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* High School or alternate timeline node (representing background journey) */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border border-white/10 flex items-center justify-center" />
                
                <div className="glass border border-white/5 rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span className="flex items-center gap-1"><Calendar size={12} /> 2021 - 2023</span>
                    <span>High School</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-300 text-sm">
                      Higher Secondary Certificate (HSC)
                    </h4>
                    <p className="text-xs text-slate-500">
                      Major in Mathematics, Physics, Chemistry, and Computer Science
                    </p>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-500">Aggregate Score:</span>
                    <span className="text-slate-300 font-bold">82.1%</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
