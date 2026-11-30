import React, { useState } from 'react';
import { techStackData } from '../data/techStackData';
import {
  Code,
  Server,
  Database,
  Cloud,
  CheckCircle,
  Terminal,
  Cpu,
  Layers,
} from 'lucide-react';

export const TechStack: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<
    'All' | 'Frontend' | 'Backend' | 'Databases' | 'Cloud and Deployment'
  >('All');

  const categories = [
    { label: 'All Technologies', key: 'All', icon: Layers },
    { label: 'Frontend', key: 'Frontend', icon: Code },
    { label: 'Backend & APIs', key: 'Backend', icon: Server },
    { label: 'Databases', key: 'Databases', icon: Database },
    { label: 'Cloud & DevOps', key: 'Cloud and Deployment', icon: Cloud },
  ] as const;

  const filteredItems =
    activeCategory === 'All'
      ? techStackData
      : techStackData.filter((item) => item.category === activeCategory);

  return (
    <section id="technologies" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 uppercase tracking-widest mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>Modern Engineering Foundations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technologies We Use
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            We build with battle-tested frameworks, cloud providers, and databases that ensure high
            performance, maintainability, and long-term stability.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    activeCategory === cat.key
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                      : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Technology Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredItems.map((tech) => (
            <div
              key={tech.name}
              className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/90 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:border-blue-500/40 transition-colors">
                    <Cpu className="w-5 h-5 text-sky-400 group-hover:text-blue-300" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                    {tech.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors mb-1">
                  {tech.name}
                </h3>
                <div className="text-xs font-mono text-indigo-400 mb-2">{tech.level}</div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {tech.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/60 flex items-center space-x-1.5 text-[11px] text-slate-400">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Production Ready</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
