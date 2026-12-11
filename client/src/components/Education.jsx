import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 mb-12"
        >
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-sm">
            <GraduationCap className="w-4 h-4" />
            <span>05. CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Education & Certifications</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education Column */}
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              Academic Background
            </h3>
            {portfolioData.education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                    <p className="text-slate-300 text-sm mt-1">{edu.institution}</p>
                    <p className="text-xs font-mono text-slate-400 mt-2">{edu.period}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold shrink-0">
                    {edu.score}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-400" />
              Certifications & Achievements
            </h3>
            {portfolioData.certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <h4 className="text-lg font-bold text-white">{cert.title}</h4>
                <p className="text-indigo-400 text-sm font-medium mt-0.5">{cert.issuer}</p>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">{cert.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
