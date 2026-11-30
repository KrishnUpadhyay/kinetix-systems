import React from 'react';
import { Lightbulb, Shield, TrendingUp, CheckCircle, Target } from 'lucide-react';

export const About: React.FC = () => {
  const valueCards = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      color: 'from-blue-500 to-cyan-500',
      badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      description: 'Modern technologies and creative solutions.',
      details:
        'We adopt proven, contemporary tech stacks to build clean architectures that elevate your business above outdated systems.',
    },
    {
      icon: Shield,
      title: 'Reliability',
      color: 'from-indigo-500 to-purple-500',
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
      description: 'Dependable development and infrastructure.',
      details:
        'We emphasize security hardening, clean codebases, continuous backups, and proactive server management you can count on.',
    },
    {
      icon: TrendingUp,
      title: 'Scalability',
      color: 'from-purple-500 to-pink-500',
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      description: 'Solutions designed to grow with your business.',
      details:
        'Our modular applications and cloud setups accommodate expanding traffic, extra users, and evolving feature demands without disruption.',
    },
  ];

  const targetAudiences = [
    'Small and medium-sized businesses',
    'Startups & emerging ventures',
    'Entrepreneurs & solo founders',
    'Local businesses modernizing operations',
    'E-commerce & retail brands',
    'Educational institutions & portals',
    'Enterprises seeking digital transformation',
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 uppercase tracking-widest mb-4">
            <span>About KINETIX Systems</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technology That Moves Your Business Forward.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
            KINETIX Systems is a technology-focused IT services company dedicated to helping
            businesses establish, improve, and scale their digital presence. We combine modern
            development technologies with reliable infrastructure solutions to deliver practical,
            scalable, and user-friendly digital experiences.
          </p>
        </div>

        {/* 3 Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {valueCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-950/20"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} p-0.5`}>
                    <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${card.badgeColor}`}>
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm font-semibold text-slate-200 mb-3">
                  {card.description}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {card.details}
                </p>
              </div>
            );
          })}
        </div>

        {/* Audience & Commitment Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/60 border border-slate-800 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center space-x-2 text-sky-400 text-xs font-mono uppercase tracking-wider mb-2">
                <Target className="w-4 h-4" />
                <span>Who We Serve</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Tailored Digital Solutions For Real Business Needs
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Whether you need a brand-new corporate website, an end-to-end e-commerce platform, or
                hardened server infrastructure, we eliminate technical roadblocks so you can focus on
                growing your business.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {targetAudiences.map((audience) => (
                  <div
                    key={audience}
                    className="flex items-center space-x-2.5 p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs sm:text-sm text-slate-300"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{audience}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
