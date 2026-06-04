import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen, X, Sparkles } from 'lucide-react';

const BlogSection = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articles = [
    {
      id: 1,
      category: 'LLM & AI Agents',
      date: 'May 28, 2026',
      readTime: '5 min read',
      title: 'Unlocking Gemini 2.5: Dynamic System Instructions in React Applications',
      summary: 'Explore how to leverage LLM prompt engineering and serverless functions to construct highly contextual chatbot assistants within frontend client portals.',
      content: `## The Era of Context-Driven Frontend AI Agents

Artificial Intelligence has shifted from isolated backend models to interactive frontend experiences. As full-stack engineers, deploying AI on portfolios or web applications is no longer just about sending API requests—it's about setting up structured, contextual system guidance.

### Architecture Overview
To integrate an assistant like Google's Gemini 2.5 Flash, a direct browser call presents significant risks (such as exposing API keys in client bundles). The standard production architecture consists of:
1. **Frontend Client**: React client collecting user messages and showing chat logs.
2. **Backend Proxy Layer**: Node.js + Express server hosting routes, injecting environment keys, and maintaining history.
3. **LLM Provider**: Gemini API processing prompts with injected context.

### Designing the Context Prompt
The magic lies in the System Instruction. Providing the LLM with structured details (skills, bio, education) in JSON format within the developer instruction block forces the model to respond accurately as your representative:
\`\`\`javascript
const systemInstruction = \`You are Aura, the portfolio AI agent for Thickish S. 
Here is his profile context: \${JSON.stringify(portfolioData)}
Maintain a professional and helpful tone.\`;
\`\`\`
By passing this system context as part of the backend instructions, we achieve a highly specialized, low-latency agent capable of impressive candidate representations.`,
      tags: ['React', 'Node.js', 'LLM', 'AI-Agent']
    },
    {
      id: 2,
      category: 'Data Science',
      date: 'May 12, 2026',
      readTime: '7 min read',
      title: 'Predicting Patient Sentiments: Classification Models vs. NLP Lexicons',
      summary: 'A deep dive into building predictive hospital systems using Scikit-Learn. We compare Logistic Regression, Random Forests, and NLP VADER sentiments.',
      content: `## Predicting Patient Sentiments in Modern Healthcare Informatics

Patient feedback contains rich quantitative indicators. In our "Patient Satisfaction & Hospital Rating Analysis System," we explore how data-driven pipelines transform qualitative reviews into actionable clinical optimization strategies.

### The Pipeline Architecture
1. **Preprocessing & Cleansing**: Handling missing records, encoding categorical items (such as departments), and scaling numeric parameters (like wait times).
2. **NLP Sentiment Modeling**: Extracting valence indicators from text reviews. Using TF-IDF vectorization alongside ML models outputs high-fidelity semantic weights.
3. **ML Classifier Comparison**: Evaluating classification performance on target ratings.

### Model Performance Metrics
During tests, we compared three classifiers:
• **Logistic Regression**: 86.4% Accuracy (high interpretability, excellent baseline)
• **Decision Trees**: 82.1% Accuracy (prone to overfitting on small datasets)
• **Random Forest Classifier**: 91.2% Accuracy (best performance, resilient to noise)

By implementing Random Forests, hospitals can categorize complaints automatically and predict inpatient discharge satisfaction scores, allowing administrators to address service gaps before ratings drop.`,
      tags: ['Python', 'Scikit-Learn', 'NLP', 'Data-Science']
    },
    {
      id: 3,
      category: 'Machine Learning',
      date: 'April 20, 2026',
      readTime: '6 min read',
      title: 'Grading Habits: Predicting Student Final Marks with Regression Models',
      summary: 'Analyzing how machine learning regression models evaluate study hours, social metrics, and attendance records to forecast final course grades.',
      content: `## Forecasting Student Performance with Regression

How do daily habits impact academic performance? Through statistical modeling, we can forecast student marks and identify at-risk learners early in the semester.

### Feature Engineering & Input Weights
In the Student Performance Prediction System, we mapped inputs like weekly study hours, attendance, parental support rating, and sleep schedules. Correlation matrices highlight:
1. **Attendance Rate**: Correlation score of **0.82** (highest positive impact).
2. **Weekly Study Hours**: Correlation score of **0.71**.
3. **Screen Time**: Correlation score of **-0.34** (slight negative impact).

### Training the Linear & Ensemble Regressors
We trained a Ridge Regression model to predict numerical scores out of 100. Ridge regularization (L2) prevents overfitting caused by collinearity among study hours and sleep metrics. 

\`\`\`python
from sklearn.linear_model import Ridge
model = Ridge(alpha=1.0)
model.fit(X_train, y_train)
\`\`\`

The final model scored a mean absolute error (MAE) of just **2.4 marks**, demonstrating that basic behavioral metrics can accurately forecast student success.`,
      tags: ['Machine Learning', 'Python', 'Flask', 'Regression']
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article, idx) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            whileHover={{ y: -5 }}
            className="glass-card rounded-2xl overflow-hidden flex flex-col border border-white/5 cursor-pointer"
            onClick={() => setSelectedArticle(article)}
          >
            {/* Top Tag & Time */}
            <div className="p-6 pb-0 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span className="text-neon-blue uppercase tracking-wider font-semibold">{article.category}</span>
              <div className="flex items-center gap-1.5">
                <Clock size={12} /> {article.readTime}
              </div>
            </div>

            {/* Core Text */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="font-bold text-white text-base leading-snug hover:text-neon-blue transition-colors duration-200">
                  {article.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {article.summary}
                </p>
              </div>

              {/* Action Button */}
              <div className="flex items-center justify-between pt-5 mt-4 border-t border-white/5 text-[11px] font-semibold text-slate-300 group hover:text-white transition-colors duration-300">
                <div className="flex items-center gap-1">
                  <Calendar size={12} className="text-slate-500" /> {article.date}
                </div>
                <span className="flex items-center gap-1 text-neon-blue group-hover:underline">
                  Read Article <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Slide-out Full Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto glass border border-white/10 rounded-2xl p-6 md:p-8 text-left shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-slate-400 hover:text-white bg-white/5 p-2 rounded-xl border border-white/5 hover:border-white/10 transition-colors duration-200 cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Meta details */}
              <div className="flex items-center gap-3.5 text-xs text-slate-500 font-mono mb-4">
                <span className="text-neon-blue font-bold uppercase">{selectedArticle.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar size={12} /> {selectedArticle.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {selectedArticle.readTime}</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-6 pr-10 leading-tight">
                {selectedArticle.title}
              </h2>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-8">
                {selectedArticle.tags.map((t, i) => (
                  <span key={i} className="text-[10px] bg-slate-900 text-neon-purple px-2 py-0.5 rounded border border-neon-purple/20 font-mono">
                    #{t}
                  </span>
                ))}
              </div>

              {/* Markdown Content (Custom styled) */}
              <div className="prose prose-invert max-w-none text-slate-300 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                {selectedArticle.content.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('## ')) {
                    return <h3 key={index} className="text-lg md:text-xl font-bold text-white pt-4">{paragraph.replace('## ', '')}</h3>;
                  }
                  if (paragraph.startsWith('### ')) {
                    return <h4 key={index} className="text-base md:text-lg font-semibold text-neon-blue pt-2">{paragraph.replace('### ', '')}</h4>;
                  }
                  if (paragraph.startsWith('• ') || paragraph.startsWith('- ')) {
                    return (
                      <ul key={index} className="list-disc list-inside pl-4 space-y-1.5 text-slate-400">
                        {paragraph.split('\n').map((li, liIdx) => (
                          <li key={liIdx}>{li.replace(/^[•-]\s+/, '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  if (paragraph.startsWith('\`\`\`')) {
                    // Simple mock code-block parser
                    const lines = paragraph.split('\n');
                    const code = lines.slice(1, -1).join('\n');
                    return (
                      <pre key={index} className="bg-slate-950 p-4 rounded-xl border border-white/5 font-mono text-xs text-emerald-400 overflow-x-auto leading-normal my-4">
                        <code>{code}</code>
                      </pre>
                    );
                  }
                  return <p key={index} className="text-slate-300 font-normal leading-relaxed">{paragraph}</p>;
                })}
              </div>

              {/* Bottom Note */}
              <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1 text-neon-blue"><Sparkles size={12} /> Written by Thickish S</span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-slate-400 hover:text-white font-medium hover:underline cursor-pointer"
                >
                  Close Reader
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BlogSection;
