import React from 'react';
import { Search, Compass, Terminal, Rocket, CheckCircle2 } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Discover',
      icon: Search,
      subtitle: "Understand the client's business, requirements, and goals.",
      details:
        'We review your existing systems, user workflows, target objectives, and constraints to establish clear milestones and deliverable scopes.',
      deliverables: ['Requirements Brief', 'Technical Scope Document', 'Project Timeline & Budget'],
    },
    {
      step: '02',
      title: 'Design',
      icon: Compass,
      subtitle: 'Create the project structure, UI/UX, and technical architecture.',
      details:
        'We create wireframes, component design systems, and database schemas ensuring both high visual appeal and performant system architecture.',
      deliverables: ['UI/UX Interactive Mockups', 'Architecture Topology Plan', 'Database Schemas'],
    },
    {
      step: '03',
      title: 'Develop',
      icon: Terminal,
      subtitle: 'Build, test, and optimize the solution.',
      details:
        'Our team implements clean, modular frontend and backend code, with automated tests, security checks, and continuous performance tuning.',
      deliverables: ['Clean Production Codebase', 'API Integration & Documentation', 'Cross-Browser Verification'],
    },
    {
      step: '04',
      title: 'Deploy & Support',
      icon: Rocket,
      subtitle: 'Launch the project, configure hosting, and provide agreed maintenance.',
      details:
        'We handle DNS configuration, SSL setup, server hardening, CI/CD pipelines, and provide responsive post-launch maintenance.',
      deliverables: ['Live Production Deployment', 'Automated Daily Backups', 'Technical Support & SLA'],
    },
  ];

  return (
    <section id="process" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 uppercase tracking-widest mb-4">
            <span>Execution Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our Development Process
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            A transparent, milestone-driven framework engineered to turn your project requirements
            into high-performing, resilient digital platforms.
          </p>
        </div>

        {/* 4-Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative p-6 sm:p-7 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-extrabold font-mono text-slate-700 group-hover:text-blue-500 transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-sky-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-200 mb-3 leading-snug">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {item.details}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="pt-4 border-t border-slate-800/80 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Key Deliverables
                  </div>
                  {item.deliverables.map((deliv) => (
                    <div key={deliv} className="flex items-center space-x-1.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="truncate">{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
