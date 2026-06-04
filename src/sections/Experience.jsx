import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);

  const experienceData = [
    {
      role: "Full Stack Intern",
      company: "Full Stack Internship",
      duration: "2025 - 2026",
      location: "Tamil Nadu, India",
      points: [
        "Built responsive web applications using HTML, CSS, JavaScript, React, and Node.js.",
        "Developed RESTful APIs and integrated frontend with backend services and databases.",
        "Implemented user authentication, form validation, and dynamic UI components.",
        "Deployed full-stack projects and collaborated on real-world client requirements."
      ]
    },
    {
      role: "MERN Stack Intern",
      company: "MERN Stack Internship",
      duration: "2025 - 2026",
      location: "Remote / Tamil Nadu, India",
      points: [
        "Developed full-stack applications using MongoDB, Express, React, and Node.js.",
        "Designed MongoDB schemas and built CRUD APIs with Express and JWT authentication.",
        "Created interactive React dashboards with state management and API integration.",
        "Delivered MERN-based projects from database design through deployment."
      ]
    },
    {
      role: "Cloud Intern",
      company: "Cloud Internship",
      duration: "2025 - 2026",
      location: "Remote / India",
      points: [
        "Gained hands-on experience with cloud platforms, deployment, and infrastructure basics.",
        "Configured cloud-hosted applications and managed deployment pipelines.",
        "Worked with containerization concepts and cloud storage for application hosting.",
        "Supported cloud-based project deployments and environment configuration."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 max-w-6xl mx-auto font-sans relative">
      <div className="space-y-12">
        
        {/* Section Title */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans flex items-center justify-center md:justify-start gap-3">
            <span className="text-neon-blue font-mono font-normal">04.</span> Professional Journey
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Tabbed Interface Container */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch pt-4">
          
          {/* Vertical Sidebar Tabs */}
          <div className="w-full md:w-1/4 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible gap-2 pb-3 md:pb-0 scrollbar-none snap-x">
            {experienceData.map((exp, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex-shrink-0 snap-center w-48 md:w-full px-4 py-3 rounded-xl text-left text-xs md:text-sm font-semibold tracking-wide border cursor-pointer transition-all duration-300 ${
                  activeTab === idx
                    ? 'bg-gradient-to-r from-neon-blue/15 to-neon-purple/15 border-neon-purple text-white shadow-[0_0_15px_rgba(189,0,255,0.15)] font-bold'
                    : 'bg-slate-900/40 hover:bg-slate-800/40 border-white/5 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ChevronRight size={14} className={activeTab === idx ? 'text-neon-purple' : 'text-slate-600'} />
                  {exp.company}
                </div>
              </button>
            ))}
          </div>

          {/* Experience Description Panel */}
          <div className="flex-1 glass border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-neon-purple/5 blur-2xl rounded-full" />

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    {experienceData[activeTab].role}
                  </h3>
                  <p className="text-xs text-neon-blue font-semibold tracking-wide">
                    @{experienceData[activeTab].company}
                  </p>
                </div>
                <div className="text-right font-mono text-[11px] text-slate-400 space-y-1">
                  <span className="flex items-center gap-1.5 justify-end"><Calendar size={12} className="text-neon-purple" /> {experienceData[activeTab].duration}</span>
                  <span className="block text-[10px] text-slate-500">{experienceData[activeTab].location}</span>
                </div>
              </div>

              {/* Points list */}
              <ul className="space-y-3.5 pt-2">
                {experienceData[activeTab].points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                    <CheckCircle2 size={16} className="text-neon-blue shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Tag details */}
            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5"><Briefcase size={12} /> Reference available upon request</span>
              <span className="text-neon-blue font-bold uppercase tracking-wider">INTERNSHIP JOURNEY</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
