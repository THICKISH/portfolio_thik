import React from 'react';
import SkillChart from '../components/SkillChart';

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto font-sans relative">
      <div className="space-y-12">
        
        {/* Section Title */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans flex items-center justify-center md:justify-start gap-3">
            <span className="text-neon-blue font-mono font-normal">02.</span> Core Competencies
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Informative text */}
        <p className="text-slate-400 text-sm md:text-base max-w-2xl text-center md:text-left leading-relaxed">
          My core strengths are in full-stack web development, programming fundamentals, and databases. Select a category to see up to four key skills in each area.
        </p>

        {/* Skill Chart Grid Component */}
        <div className="pt-4">
          <SkillChart />
        </div>
        
      </div>
    </section>
  );
};

export default Skills;
