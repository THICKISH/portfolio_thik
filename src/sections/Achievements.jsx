import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Layers, Server, ExternalLink, ShieldCheck, Loader2 } from 'lucide-react';

const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/thickish-s-cse-aiml-924ab0348/';
const LEETCODE_PROFILE = 'https://leetcode.com/u/js23vt94tP/';

const Achievements = () => {
  const achievements = [
    {
      title: "NPTEL Certifications",
      category: "Academic Credentials",
      icon: Award,
      color: "from-blue-500 to-cyan-400",
      details: [
        "Programming in Java — Elite + Silver Grade (Top performance tier)",
        "Machine Learning — Elite Grade (Comprehensive ML concepts evaluation)"
      ],
      verifyLink: LINKEDIN_PROFILE,
      verifyLabel: "Verify on LinkedIn"
    },
    {
      title: "Full Stack Developer",
      category: "Professional Certificate",
      icon: Layers,
      color: "from-orange-500 to-yellow-400",
      details: [
        "Certified Full Stack Developer — HTML, CSS, JavaScript, React & Node.js",
        "Built and deployed end-to-end web applications with REST APIs and databases"
      ],
      verifyLink: LINKEDIN_PROFILE,
      verifyLabel: "Verify on LinkedIn"
    },
    {
      title: "MERN Stack Intern",
      category: "Internship Certificate",
      icon: Server,
      color: "from-purple-500 to-pink-500",
      details: [
        "Completed MERN Stack Internship — MongoDB, Express, React & Node.js",
        "Developed full-stack projects with authentication, CRUD APIs, and responsive UI"
      ],
      verifyLink: LINKEDIN_PROFILE,
      verifyLabel: "Verify on LinkedIn"
    },
    {
      title: "Currently Pursuing",
      category: "In Progress",
      icon: Loader2,
      color: "from-sky-500 to-indigo-500",
      details: [
        "Additional NPTEL and professional courses — actively in progress",
        "Full list of ongoing credentials on my LinkedIn profile"
      ],
      verifyLink: LINKEDIN_PROFILE,
      verifyLabel: "View on LinkedIn"
    },
    {
      title: "Coding Profiles",
      category: "Data Structures & Algos",
      icon: Code2,
      color: "from-emerald-400 to-teal-500",
      details: [
        "140+ problems solved on LeetCode — C · Java · C++",
        "89.22% acceptance rate · Contest rating 1,521 · Top 38.46%"
      ],
      verifyLink: LEETCODE_PROFILE,
      verifyLabel: "View LeetCode Profile"
    }
  ];

  return (
    <section id="achievements" className="py-20 px-6 max-w-6xl mx-auto font-sans relative">
      <div className="space-y-12">
        
        {/* Section Title */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans flex items-center justify-center md:justify-start gap-3">
            <span className="text-neon-blue font-mono font-normal">05.</span> Achievements
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Informative text */}
        <p className="text-slate-400 text-sm md:text-base max-w-2xl text-center md:text-left leading-relaxed">
          Here is a summary of certifications, coding practice, and learning milestones that reflect my growth as a developer.
        </p>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {achievements.map((ach, idx) => {
            const AchIcon = ach.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 border border-white/5 relative overflow-hidden flex flex-col justify-between group cursor-pointer"
              >
                {/* Glowing border top */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${ach.color}`} />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-white bg-gradient-to-br bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                        <AchIcon size={20} className="text-neon-blue" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base tracking-wide">
                          {ach.title}
                        </h3>
                        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block mt-0.5">
                          {ach.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-3 pt-2 text-xs md:text-sm text-slate-350 leading-relaxed">
                    {ach.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5">
                        <ShieldCheck size={14} className="text-neon-purple shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer link to verify */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-end">
                  <a
                    href={ach.verifyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[11px] font-bold text-neon-blue hover:text-neon-blue/80 transition-colors uppercase tracking-wider"
                  >
                    {ach.verifyLabel || "Verify Credential"} <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default Achievements;
