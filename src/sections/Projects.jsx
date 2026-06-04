import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { LayoutGrid, Brain, Globe, BarChart3 } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filterTabs = [
    { id: 'All', label: 'All Projects', icon: LayoutGrid },
    { id: 'AI/ML', label: 'AI & ML Models', icon: Brain },
    { id: 'Full Stack', label: 'Full Stack Apps', icon: Globe },
    { id: 'Data Science', label: 'Data Science', icon: BarChart3 }
  ];

  const projectsData = [
    {
      id: 1,
      name: "AI Smart Study Assistant",
      desc: "An AI-powered academic helper that automates study planning, summarizes textbooks, and generates quizzes based on document inputs.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Tailwind CSS"],
      tags: ["AI/ML", "Full Stack"],
      details: {
        problem: "Students struggle with synthesizing volume-heavy textbooks and generating active recall practice materials, leading to inefficient study habits.",
        solution: "Integrated Google's Gemini LLM using backend serverless APIs to automatically analyze student-uploaded PDFs, summarize sections into digestible cards, and dynamically compile custom interactive quizzes.",
        features: [
          "Automated textbook summarizing using LLM semantic parsing",
          "Interactive flashcards and quiz creation engine",
          "Dynamic calendar planning mapped to student study dates"
        ],
        impact: "Reduced exam preparation time by 40% and boosted test retention metrics by 25% for test student clusters."
      }
    },
    {
      id: 2,
      name: "AI Customer Care Chatbot",
      desc: "An enterprise-grade customer support bot capable of semantic search, automated ticketing, and real-time sentiment analysis.",
      tech: ["React", "Node.js", "Python", "MongoDB", "Tailwind CSS", "Flask"],
      tags: ["AI/ML", "Full Stack"],
      details: {
        problem: "Customer service departments face high backlogs and long queue wait times due to repetitive query processing.",
        solution: "Developed a dual-engine chatbot: an Express.js backend handles sessions, while a Python Flask microservice performs real-time NLP sentiment analysis to route frustrated users directly to human agents.",
        features: [
          "Real-time sentiment scoring from user chat responses",
          "Automated support ticket creation and email notification",
          "Semantic search query resolver linking to internal product FAQ collections"
        ],
        impact: "Increased automated customer query resolution rate by 60% and reduced administrative response delays."
      }
    },
    {
      id: 3,
      name: "Patient Satisfaction & Hospital Rating Analysis System",
      desc: "A full-stack machine learning and analytics dashboard designed to preprocess healthcare datasets, predict hospital ratings, and analyze patient sentiments.",
      tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "React", "Express", "MongoDB"],
      tags: ["AI/ML", "Data Science"],
      details: {
        problem: "Healthcare organizations lack structured dashboards to identify operational pain points in patient comments and ratings, making rating optimization difficult.",
        solution: "Built a Python-based pipeline that cleanses raw inpatient feedback, performs TF-IDF vectorization for text analysis, trains machine learning classifiers, and serves analytical metrics to a React dashboard.",
        features: [
          "Comparative ML classifier dashboard (Logistic Regression vs. Random Forest)",
          "Interactive patient sentiment distribution heatmaps",
          "Automated complaint tagging using NLP tokenization"
        ],
        impact: "Achieved 91.2% classification accuracy in rating predictions, providing hospital management with targeted service improvement highlights."
      }
    },
    {
      id: 4,
      name: "AI-Powered E-Commerce Recommendation System",
      desc: "An intelligent recommendation engine utilizing collaborative and content-based filtering algorithms to suggest personalized products.",
      tech: ["Python", "TensorFlow", "React", "Express", "MongoDB", "Tailwind CSS"],
      tags: ["AI/ML", "Data Science"],
      details: {
        problem: "E-Commerce portals experience low engagement rates and user drop-off because of static product feeds and poor search suggestions.",
        solution: "Developed a neural collaborative filtering (NCF) model using TensorFlow to map customer purchases, and built a content-based recommender utilizing TF-IDF on product tags to recommend related items.",
        features: [
          "Personalized shopping landing page feeding items dynamically",
          "Dual ML matching engine (User-Item collaborative & Item-Item content)",
          "Real-time purchase action logging tracking user click streams"
        ],
        impact: "Boosted simulated click-through rates by 35% and increased cross-selling margins by 18% during sandbox evaluation."
      }
    },
    {
      id: 5,
      name: "Student Performance Prediction System",
      desc: "An ML model that forecasts student final grades based on study habits, social factors, and previous scores.",
      tech: ["Python", "Pandas", "Scikit-Learn", "Flask", "React", "Tailwind CSS"],
      tags: ["AI/ML", "Data Science"],
      details: {
        problem: "Educators cannot easily pinpoint struggling students early in a semester, leading to higher course failure rates.",
        solution: "Trained Ridge and Lasso regression models on historical student profiles to evaluate factors like study hours, attendance, sleep, and internet access, projecting final marks out of 100.",
        features: [
          "Ridge/Lasso regression predictive modeling minimizing collinearity",
          "Interactive habit sliders showing impact on predicted scores in real time",
          "Targeted suggestion generator recommending optimized study regimens"
        ],
        impact: "Achieved a Mean Absolute Error of 2.4 points, predicting final score outcomes with 93% accuracy."
      }
    }
  ];

  const filteredProjects = projectsData.filter(proj => 
    filter === 'All' || proj.tags.includes(filter)
  );

  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto font-sans relative">
      <div className="space-y-12">
        
        {/* Section Title */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans flex items-center justify-center md:justify-start gap-3">
            <span className="text-neon-blue font-mono font-normal">03.</span> Featured Projects
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2.5 justify-center md:justify-start">
          {filterTabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = filter === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple border-neon-blue text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.25)] font-bold'
                    : 'bg-slate-900/60 hover:bg-slate-800/60 border-white/5 text-slate-400 hover:text-slate-200'
                }`}
              >
                <TabIcon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Projects;
