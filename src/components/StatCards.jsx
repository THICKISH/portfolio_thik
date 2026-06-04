import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Code, GraduationCap } from 'lucide-react';

const StatCards = () => {
  const stats = [
    {
      value: '10+',
      label: 'Projects Built',
      icon: Briefcase,
      color: 'from-blue-500 to-cyan-400',
      shadow: 'rgba(0, 240, 255, 0.25)',
      desc: 'Web & full-stack applications'
    },
    {
      value: '140+',
      label: 'LeetCode',
      icon: Code,
      color: 'from-purple-500 to-pink-500',
      shadow: 'rgba(189, 0, 255, 0.25)',
      desc: 'Problems solved in Java/C++'
    },
    {
      value: '8.25',
      label: 'Academic CGPA',
      icon: GraduationCap,
      color: 'from-emerald-400 to-teal-500',
      shadow: 'rgba(16, 185, 129, 0.25)',
      desc: 'Computer Science Engineering'
    },
    {
      value: '5+',
      label: 'Certifications',
      icon: Award,
      color: 'from-orange-500 to-yellow-400',
      shadow: 'rgba(245, 158, 11, 0.25)',
      desc: 'NPTEL, DeepLearning.AI'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
      {stats.map((stat, idx) => {
        const StatIcon = stat.icon;

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass-card rounded-2xl p-5 md:p-6 text-left relative overflow-hidden group cursor-pointer"
          >
            {/* Background glowing circle */}
            <div 
              className={`absolute -top-12 -right-12 w-28 h-28 rounded-full bg-gradient-to-br ${stat.color} opacity-5 blur-2xl group-hover:opacity-15 transition-opacity duration-300`}
            />

            {/* Glowing Accent Bar */}
            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${stat.color}`} />

            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-white bg-gradient-to-br ${stat.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                <StatIcon size={20} className="text-neon-blue" />
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                {stat.value}
              </h3>
              <p className="text-xs md:text-sm font-semibold text-slate-300 tracking-wide">
                {stat.label}
              </p>
              <p className="text-[10px] md:text-xs text-slate-500">
                {stat.desc}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default StatCards;
