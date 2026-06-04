import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Cpu, HeartPulse, ShoppingBag, GraduationCap, MessageSquare } from 'lucide-react';

const ProjectCard = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Map project names to appropriate futuristic decorative icons
  const getProjectIcon = (name) => {
    switch (name) {
      case 'AI Smart Study Assistant':
        return <GraduationCap size={24} className="text-neon-blue" />;
      case 'AI Customer Care Chatbot':
        return <MessageSquare size={24} className="text-neon-purple" />;
      case 'Patient Satisfaction & Hospital Rating Analysis System':
        return <HeartPulse size={24} className="text-rose-400" />;
      case 'AI-Powered E-Commerce Recommendation System':
        return <ShoppingBag size={24} className="text-amber-400" />;
      case 'Student Performance Prediction System':
        return <Cpu size={24} className="text-emerald-400" />;
      default:
        return <Cpu size={24} className="text-neon-blue" />;
    }
  };

  const getGradient = (name) => {
    switch (name) {
      case 'AI Smart Study Assistant':
        return 'from-blue-600/20 to-cyan-500/20 border-neon-blue/30';
      case 'AI Customer Care Chatbot':
        return 'from-purple-600/20 to-pink-500/20 border-neon-purple/30';
      case 'Patient Satisfaction & Hospital Rating Analysis System':
        return 'from-rose-600/20 to-orange-500/20 border-rose-500/30';
      case 'AI-Powered E-Commerce Recommendation System':
        return 'from-amber-600/20 to-yellow-500/20 border-amber-500/30';
      case 'Student Performance Prediction System':
        return 'from-emerald-600/20 to-teal-500/20 border-emerald-500/30';
      default:
        return 'from-blue-600/20 to-purple-500/20 border-neon-blue/30';
    }
  };

  return (
    <motion.div
      layout="position"
      className="glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col justify-between"
    >
      {/* Banner/Header */}
      <div className={`p-6 bg-gradient-to-br ${getGradient(project.name)} border-b border-white/5 flex items-center justify-between relative`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-center shadow-lg">
            {getProjectIcon(project.name)}
          </div>
          <div>
            <h3 className="font-bold text-white tracking-wide text-base leading-tight md:text-lg">
              {project.name}
            </h3>
            <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-mono">
              {project.tags[0]} // FEATURED
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <p className="text-slate-300 text-sm leading-relaxed">
            {project.desc}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tech.map((t, idx) => (
              <span
                key={idx}
                className="text-[11px] bg-slate-900/80 text-neon-blue px-2.5 py-1 rounded-full border border-neon-blue/20 font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Deep Dive Action Toggle */}
        <div className="mt-5 pt-4 border-t border-white/5">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-xs font-semibold text-white tracking-wide transition-all cursor-pointer"
          >
            {isExpanded ? (
              <>
                Hide Details <ChevronUp size={14} className="text-neon-purple" />
              </>
            ) : (
              <>
                Project Details <ChevronDown size={14} className="text-neon-blue" />
              </>
            )}
          </button>
        </div>

        {/* Collapsible Details Panel */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden text-left"
            >
              <div className="py-4 space-y-4 text-xs border-b border-white/5">
                <div>
                  <span className="font-bold text-neon-blue tracking-wide uppercase block mb-1">🔍 Problem Statement</span>
                  <p className="text-slate-400 leading-relaxed font-sans">{project.details.problem}</p>
                </div>
                <div>
                  <span className="font-bold text-neon-purple tracking-wide uppercase block mb-1">💡 Solution Architecture</span>
                  <p className="text-slate-400 leading-relaxed font-sans">{project.details.solution}</p>
                </div>
                <div>
                  <span className="font-bold text-amber-400 tracking-wide uppercase block mb-1">⚡ Key Technical Features</span>
                  <ul className="list-disc list-inside space-y-1 text-slate-400 leading-relaxed">
                    {project.details.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="font-bold text-rose-400 tracking-wide uppercase block mb-1">🚀 Business & Technical Impact</span>
                  <p className="text-slate-200 font-semibold leading-relaxed font-sans bg-rose-500/10 border border-rose-500/20 px-2.5 py-1.5 rounded-lg">{project.details.impact}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
