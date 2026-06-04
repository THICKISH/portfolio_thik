import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, MessageSquare, Loader2, Sparkles } from 'lucide-react';

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      role: 'bot',
      text: "Hello! I am Aura, Thickish S's AI Portfolio Assistant. Ask me anything about his engineering journey, projects, skills, or contact info!"
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  const quickPrompts = [
    "Tell me about his projects",
    "What are his skills?",
    "Show achievements",
    "Get contact info"
  ];

  // Auto Scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isOpen]);

  const handleSend = async (textToSend) => {
    const query = textToSend || message;
    if (!query.trim()) return;

    // Add user message
    const updatedHistory = [...chatHistory, { role: 'user', text: query }];
    setChatHistory(updatedHistory);
    if (!textToSend) setMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: query,
          chatHistory: updatedHistory.slice(-6) // Send last few messages for context if needed
        })
      });

      const data = await response.json();
      if (data.success) {
        setChatHistory(prev => [...prev, { role: 'bot', text: data.reply }]);
      } else {
        setChatHistory(prev => [...prev, { role: 'bot', text: "I'm sorry, I encountered an issue connecting to the AI brain. Please try again!" }]);
      }
    } catch (err) {
      console.error(err);
      // Mock fallback if offline/cors issues
      setTimeout(() => {
        setChatHistory(prev => [...prev, { 
          role: 'bot', 
          text: "I had trouble connecting to the backend, but here is a brief: Thickish S is a Computer Science Engineering student specializing in AI, Machine Learning, and Full Stack React/Node development. Check out his projects below or contact him directly at thickishs@gmail.com!"
        }]);
      }, 1000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-[360px] md:w-[380px] h-[520px] rounded-2xl glass border border-white/10 shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-slate-900 border border-neon-blue flex items-center justify-center text-neon-blue shadow-[0_0_10px_rgba(0,240,255,0.4)]">
                    <Bot size={22} className="animate-pulse" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border border-slate-900 animate-ping"></span>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border border-slate-900"></span>
                </div>
                <div>
                  <h3 className="font-semibold text-white tracking-wide text-sm flex items-center gap-1.5">
                    Aura
                    <span className="text-[10px] bg-neon-blue/20 text-neon-blue px-1.5 py-0.5 rounded-full border border-neon-blue/30 flex items-center gap-0.5">
                      <Sparkles size={8} /> AI AGENT
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Ask about Thickish S</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors duration-200"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatHistory.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950 font-medium rounded-tr-none'
                        : 'bg-white/5 border border-white/5 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 text-slate-400 rounded-2xl rounded-tl-none px-4 py-2.5 text-sm flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-neon-blue" />
                    <span>Aura is thinking...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions */}
            <div className="px-4 pb-2 pt-1 flex flex-wrap gap-1.5 border-t border-white/5 bg-slate-950/20">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p)}
                  className="text-xs bg-slate-900/60 hover:bg-neon-purple/20 text-slate-300 hover:text-neon-purple px-2.5 py-1.5 rounded-full border border-white/5 hover:border-neon-purple/40 transition-all duration-200"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input Box */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="p-3 border-t border-white/10 bg-slate-950/60 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask me something..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue/30 transition-all"
              />
              <button
                type="submit"
                className="bg-neon-blue hover:bg-neon-blue/80 text-slate-950 p-2.5 rounded-xl flex items-center justify-center transition-colors shadow-[0_0_10px_rgba(0,240,255,0.3)]"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)] relative cursor-pointer group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={26} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Bot size={26} />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Glow pulsing ring around button */}
        <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple opacity-30 blur-sm group-hover:opacity-75 transition-opacity duration-300 animate-pulse-slow"></span>
      </motion.button>
    </div>
  );
};

export default AIChatBot;
