import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Globe, Database, Brain, BarChart3, Wrench } from 'lucide-react';

const MAX_SKILLS_PER_CATEGORY = 4;

const SkillChart = () => {
  const [activeCategory, setActiveCategory] = useState('Web Development');

  const categories = [
    { id: 'Web Development', label: 'Web Dev & APIs', icon: Globe },
    { id: 'Programming', label: 'Languages', icon: Terminal },
    { id: 'Database', label: 'Databases', icon: Database },
    { id: 'Cloud & Tools', label: 'Cloud & DevOps', icon: Wrench },
    { id: 'Data Science', label: 'Data Science', icon: BarChart3 },
    { id: 'AI/ML', label: 'Machine Learning', icon: Brain },
  ];

  const skillData = {
    'AI/ML': [
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing',
      'Computer Vision',
    ],
    'Data Science': [
      'Pandas & Data Wrangling',
      'NumPy',
      'Matplotlib & Seaborn',
      'Statistical Analysis',
    ],
    'Web Development': [
      'React.js',
      'Node.js & Express',
      'HTML & CSS',
      'Tailwind CSS',
    ],
    Programming: [
      'Python',
      'Java',
      'C++',
      'C',
    ],
    Database: [
      'MongoDB',
      'MySQL',
      'PostgreSQL',
    ],
    'Cloud & Tools': [
      'Git & GitHub',
      'Docker',
      'AWS (S3/EC2)',
      'Vercel & Netlify',
    ],
  };

  const activeCategoryData = categories.find((c) => c.id === activeCategory);
  const IconComponent = activeCategoryData?.icon ?? Brain;
  const skills = (skillData[activeCategory] ?? []).slice(0, MAX_SKILLS_PER_CATEGORY);

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 items-stretch">
      <div className="w-full lg:w-1/3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-3 pb-4 lg:pb-0 scrollbar-none snap-x">
        {categories.map((cat) => {
          const CatIcon = cat.icon;
          const isSelected = activeCategory === cat.id;
          const count = Math.min(skillData[cat.id].length, MAX_SKILLS_PER_CATEGORY);

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 snap-center w-48 lg:w-full flex items-center gap-3.5 px-4.5 py-4 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-neon-blue/15 to-neon-purple/15 border-neon-blue/50 text-white shadow-[0_0_15px_rgba(0,240,255,0.15)]'
                  : 'bg-slate-900/40 hover:bg-slate-800/40 border-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  isSelected
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                <CatIcon size={18} />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-wide">{cat.label}</h4>
                <p className="text-[10px] text-slate-500 truncate mt-0.5">
                  {count} skills
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex-1 glass border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col">
        <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-neon-blue">
            <IconComponent size={20} />
          </div>
          <div>
            <h3 className="font-bold text-white tracking-wide">{activeCategoryData?.label}</h3>
            <p className="text-xs text-slate-400">Key tools and technologies</p>
          </div>
        </div>

        <motion.ul
          key={activeCategory}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex flex-wrap gap-3"
        >
          {skills.map((skill) => (
            <li
              key={skill}
              className="px-4 py-2.5 rounded-lg bg-slate-950/80 border border-white/10 text-sm font-medium text-slate-200 hover:border-neon-blue/40 hover:text-white transition-colors"
            >
              {skill}
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
};

export default SkillChart;
