import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Layers, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-dark-900/40">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 mb-12"
        >
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-sm">
            <FolderGit2 className="w-4 h-4" />
            <span>04. FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Projects</h2>
          <p className="text-slate-400 max-w-2xl">
            End-to-end web applications, CMS interfaces, and cross-platform tools built with React.js, Tailwind CSS, Node.js, Express, and PostgreSQL.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-7">
          {portfolioData.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              className={`glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden ${
                project.featured ? 'border-cyan-500/30' : ''
              }`}
            >
              {project.featured && (
                <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-r from-cyan-500 to-indigo-600 text-[11px] font-bold uppercase tracking-wider text-white rounded-bl-xl flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {project.badge}
                </div>
              )}

              <div>
                <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-cyan-400 mb-5">
                  <Layers className="w-5 h-5" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-xs font-mono text-cyan-400 mb-4">{project.role}</p>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">{project.description}</p>

                <ul className="space-y-2 mb-6 text-xs sm:text-sm text-slate-400">
                  {project.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-dark-950/80 border border-slate-800 text-xs font-mono text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
