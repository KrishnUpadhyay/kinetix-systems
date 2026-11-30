import React, { useState } from 'react';
import { portfolioProjects } from '../data/portfolioData';
import type { PortfolioProject } from '../types';
import { ProjectModal } from './ProjectModal';
import { ExternalLink, Layers, ShieldCheck } from 'lucide-react';

interface PortfolioProps {
  onStartSimilarProject: (projectTitle: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onStartSimilarProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects');
  const [activeModalProject, setActiveModalProject] = useState<PortfolioProject | null>(null);

  const categories = [
    'All Projects',
    'Websites',
    'E-Commerce',
    'Web Applications',
    'Dashboards',
    'Infrastructure',
  ];

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 uppercase tracking-widest mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Architecture & Solution Demos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured Projects & Prototypes
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Explore our representative demo implementations and architectures. We engineer every
            system with responsive aesthetics, modern performance standards, and maintainable
            codebases.
          </p>

          {/* Transparent Notice */}
          <div className="mt-4 inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>Clearly labeled demo projects illustrating our design and technical standards.</span>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden hover:border-slate-700 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-blue-950/30"
            >
              <div>
                {/* Project Image Preview */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>

                  {/* Badge */}
                  <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-950/80 text-sky-400 border border-slate-700 backdrop-blur-md">
                      {project.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 text-[11px] font-mono text-slate-300 bg-slate-950/70 px-2 py-0.5 rounded">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-950 text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-950 text-slate-400 border border-slate-800">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-5 sm:p-6 pt-0 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(project)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-blue-600 border border-slate-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>View Project Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Specs Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onInquireProject={(title) => onStartSimilarProject(title)}
      />
    </section>
  );
};
