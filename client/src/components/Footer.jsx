import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-slate-800/80 text-center text-sm text-slate-400">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.</p>
        <p className="font-mono text-xs text-slate-500">
          Built with React.js • Tailwind CSS • Framer Motion • Node.js & Express • PostgreSQL
        </p>
      </div>
    </footer>
  );
}
