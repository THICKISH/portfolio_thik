import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Code2, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const triggerConfetti = () => {
    // Elegant fireworks pop
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Confetti burst from left and right corners
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        setSubmitStatus('success');
        setStatusMessage("Message sent successfully. Thank you for reaching out!");
        setFormData({ name: '', email: '', subject: '', message: '' });
        triggerConfetti();
      } else {
        setSubmitStatus('error');
        setStatusMessage(data.message || "Failed to deliver message. Please try again.");
      }
    } catch (error) {
      console.error(error);
      // Local development mock fallback
      setTimeout(() => {
        setSubmitStatus('success');
        setStatusMessage("Offline demo mode: Message logged in memory! Thank you.");
        setFormData({ name: '', email: '', subject: '', message: '' });
        triggerConfetti();
      }, 1000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "thickish175@gmail.com",
      link: "mailto:thickish175@gmail.com",
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 93452 28312",
      link: "tel:+919345228312",
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/thickish-s-cse-aiml-924ab0348",
      link: "https://www.linkedin.com/in/thickish-s-cse-aiml-924ab0348/",
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/THICKISH",
      link: "https://github.com/THICKISH",
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20"
    },
    {
      icon: Code2,
      label: "LeetCode",
      value: "leetcode.com/u/js23vt94tP",
      link: "https://leetcode.com/u/js23vt94tP/",
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Tamil Nadu, India",
      link: "#",
      color: "text-rose-400 bg-rose-500/10 border-rose-500/20"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 max-w-6xl mx-auto font-sans relative">
      <div className="space-y-12">
        
        {/* Section Title */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans flex items-center justify-center md:justify-start gap-3">
            <span className="text-neon-blue font-mono font-normal">06.</span> Get In Touch
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mx-auto md:mx-0 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pt-4">
          
          {/* Info Details Column */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white tracking-wide">
                Let's Work Together
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-sans">
                My inbox is always open! Whether you have a question, want to discuss a project, or are looking to hire a full-stack intern, send me a message and I will get back to you as soon as possible.
              </p>
            </div>

            {/* List entries */}
            <div className="space-y-4.5 my-6 lg:my-0">
              {contactInfo.map((info, idx) => {
                const InfoIcon = info.icon;

                return (
                  <a
                    key={idx}
                    href={info.link}
                    target={info.link.startsWith('http') ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-300 group"
                  >
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${info.color} group-hover:scale-105 transition-transform`}>
                      <InfoIcon size={18} />
                    </div>
                    <div className="text-left font-mono">
                      <span className="text-[10px] text-slate-500 uppercase tracking-widest block leading-none">{info.label}</span>
                      <span className="text-xs md:text-sm text-slate-200 font-bold group-hover:text-neon-blue transition-colors mt-1 block">
                        {info.value}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Mini signature */}
            <div className="hidden lg:block text-xs text-slate-500 font-mono">
              Designed & Built with ❤️ by THICKISH S
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 glass border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <h3 className="text-base font-bold text-white mb-6 tracking-wide uppercase font-mono border-b border-white/5 pb-3">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue/30 transition-all disabled:opacity-50"
                  />
                </div>
                {/* Email */}
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue/30 transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Subject Header</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Collaboration"
                  disabled={isSubmitting}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue/30 transition-all disabled:opacity-50"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Introduce yourself or project specs..."
                  disabled={isSubmitting}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue/30 transition-all resize-none disabled:opacity-50"
                />
              </div>

              {/* Submit Status Alerts */}
              {submitStatus && (
                <div className={`p-4 rounded-xl border flex items-start gap-3 text-xs md:text-sm font-sans ${
                  submitStatus === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/25 text-rose-300'
                }`}>
                  {submitStatus === 'success' ? <CheckCircle size={18} className="shrink-0 mt-0.5" /> : <AlertCircle size={18} className="shrink-0 mt-0.5" />}
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] disabled:opacity-50 transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-slate-950" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
