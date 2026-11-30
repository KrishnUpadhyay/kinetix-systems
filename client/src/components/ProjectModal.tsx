import React from 'react';
import { X, CheckCircle2, ArrowRight, ShieldAlert } from 'lucide-react';
import type { PortfolioProject } from '../types';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireProject: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquireProject,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
      <div
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 sm:p-8 my-8 text-left transition-all overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Thumbnail Header */}
        <div className="relative -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 h-56 sm:h-64 overflow-hidden bg-slate-950">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>

          <div className="absolute bottom-4 left-6 sm:left-8 right-6">
            <div className="flex items-center space-x-2 mb-1.5">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-500/20 text-sky-300 border border-blue-500/30">
                {project.badge}
              </span>
              <span className="text-xs font-mono text-slate-300">
                Category: {project.category}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{project.title}</h3>
          </div>
        </div>

        {/* Honest Demo Disclaimer Notice */}
        <div className="mb-5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center space-x-2.5 text-xs text-amber-300">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>
            <strong>Transparency Notice: </strong>This project is a representative demonstration &
            architecture prototype built by KINETIX Systems to showcase capabilities and technical
            standards.
          </span>
        </div>

        {/* Tagline & Description */}
        <div className="mb-6">
          <p className="text-sm sm:text-base font-semibold text-slate-200 mb-2">
            {project.tagline}
          </p>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Architecture Specs / Metrics */}
        {project.demoMetrics && (
          <div className="mb-6 grid grid-cols-3 gap-3">
            {project.demoMetrics.map((m) => (
              <div
                key={m.label}
                className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center"
              >
                <div className="text-xs text-slate-400">{m.label}</div>
                <div className="text-sm sm:text-base font-bold text-sky-400 font-mono mt-0.5">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Key Features */}
        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
            Core Solution Capabilities
          </h4>
          <div className="space-y-2">
            {project.keyFeatures.map((feat) => (
              <div key={feat} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies Used */}
        <div className="mb-8">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Technologies Implemented
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-950 text-slate-300 border border-slate-800"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onInquireProject(project.title);
              onClose();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md transition-all"
          >
            <span>Request Similar Solution</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
