import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, Linkedin, Terminal, Database, Layout } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Animated Ambient Blobs */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-3xl animate-blob" />
      <div className="absolute top-40 -right-20 w-96 h-96 bg-indigo-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-purple-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Text Column */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-cyan-400 text-xs font-mono tracking-wide"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            Available for Full-Stack & Frontend Opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white"
          >
            Hi, I&apos;m <span className="text-gradient">{personal.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl font-semibold text-slate-200"
          >
            {personal.title} — Building Scalable, Animated Web Applications
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl"
          >
            2 years of experience crafting responsive UIs with <span className="text-cyan-300 font-medium">React.js & Tailwind CSS</span> and engineering robust REST APIs with <span className="text-indigo-300 font-medium">Node.js, Express & PostgreSQL</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all group"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            {/* <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card text-slate-200 font-semibold hover:border-cyan-400/50 transition-all"
            >
              Get In Touch
            </a> */}
          </motion.div>

          {/* Direct Contact Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap items-center gap-5 pt-4 text-sm text-slate-400"
          >
            <a href={`mailto:${personal.email}`} className="flex items-center gap-2 hover:text-cyan-400 transition">
              <Mail className="w-4 h-4 text-cyan-400" />
              {personal.email}
            </a>
            <a href={`tel:${personal.phone}`} className="flex items-center gap-2 hover:text-cyan-400 transition">
              <Phone className="w-4 h-4 text-cyan-400" />
              {personal.phone}
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-cyan-400 transition"
            >
              <Linkedin className="w-4 h-4 text-cyan-400" />
              LinkedIn Profile
            </a>
          </motion.div>
        </div>

        {/* Right Floating Code / Architecture Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="lg:col-span-5"
        >
          <div className="glass-card rounded-2xl p-6 border border-slate-700/60 shadow-2xl animate-float">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs font-mono text-slate-400">developer.config.js</span>
            </div>

            <pre className="text-xs sm:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed">
{`const developer = {
  name: "Pooja Gite",
  experience: "2 Years",
  frontend: ["React.js", "Tailwind CSS", "TypeScript"],
  backend: ["Node.js", "Express", "REST APIs"],
  database: "PostgreSQL",
  featuredWork: "PMPML Booking System (CMS & UI)",
  workflow: ["Agile/Scrum", "Git/GitHub", "Postman"]
};`}
            </pre>

            <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-slate-800">
              <div className="p-3 rounded-xl bg-dark-900/80 text-center">
                <Layout className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                <p className="text-xs font-semibold text-white">Frontend</p>
                <p className="text-[11px] text-slate-400">React & Tailwind</p>
              </div>
              <div className="p-3 rounded-xl bg-dark-900/80 text-center">
                <Terminal className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
                <p className="text-xs font-semibold text-white">Backend</p>
                <p className="text-[11px] text-slate-400">Node & Express</p>
              </div>
              <div className="p-3 rounded-xl bg-dark-900/80 text-center">
                <Database className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                <p className="text-xs font-semibold text-white">Database</p>
                <p className="text-[11px] text-slate-400">PostgreSQL</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
