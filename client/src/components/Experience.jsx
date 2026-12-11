import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 mb-12"
        >
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-sm">
            <Briefcase className="w-4 h-4" />
            <span>03. CAREER JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Work Experience</h2>
        </motion.div>

        <div className="relative border-l-2 border-slate-800 ml-3 sm:ml-6 space-y-10">
          {portfolioData.experience.map((exp, idx) => (
            <motion.div
              key={exp.company + exp.period}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative pl-8 sm:pl-10"
            >
              {/* Animated Timeline Dot */}
              <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-cyan-400 ring-4 ring-dark-950 shadow-md shadow-cyan-400/50" />

              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-cyan-400 font-semibold text-base mt-0.5">{exp.company}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-mono text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-2.5 text-slate-300 text-sm sm:text-base">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-cyan-400 mt-1.5 text-xs">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
