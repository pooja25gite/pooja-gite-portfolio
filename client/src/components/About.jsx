import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Sparkles, GitBranch, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;

  const highlights = [
    { icon: Sparkles, title: '2 Years Experience', desc: 'Full-stack web development & production systems' },
    { icon: GitBranch, title: 'Full SDLC Ownership', desc: 'Requirement analysis, REST APIs, testing & deployment' },
    { icon: CheckCircle2, title: 'Modern Tooling', desc: 'Postman API validation, Agile/Scrum, GitHub Copilot & Cursor' },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 mb-12"
        >
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-sm">
            <UserCheck className="w-4 h-4" />
            <span>01. ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Professional Summary</h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl p-7 sm:p-8 leading-relaxed text-slate-300 text-base sm:text-lg"
          >
            <p>{personal.summary}</p>
          </motion.div>

          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-base">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
