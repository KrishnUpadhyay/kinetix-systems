import React from 'react';
import {
  Layers,
  Smartphone,
  TrendingUp,
  ShieldCheck,
  CheckCircle,
  Headphones,
  Sparkles,
} from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    {
      title: 'Modern Technology Stack',
      icon: Layers,
      description:
        'We develop exclusively with current, industry-standard frameworks and tools (React, Node.js, Python, Docker) to deliver speed, reliability, and code longevity.',
    },
    {
      title: 'Responsive Design',
      icon: Smartphone,
      description:
        'Every web platform and interface we craft is meticulously tested across smartphones, tablets, laptops, and ultra-wide desktop monitors.',
    },
    {
      title: 'Scalable Solutions',
      icon: TrendingUp,
      description:
        'Our database schemas, microservice APIs, and cloud configurations are designed to absorb growing user traffic and expanding feature requirements.',
    },
    {
      title: 'Secure Development Practices',
      icon: ShieldCheck,
      description:
        'Security is integrated into our workflow: SSL enforcement, environment variable protection, input sanitization, firewall setups, and regular dependency updates.',
    },
    {
      title: 'End-to-End Digital Services',
      icon: CheckCircle,
      description:
        'From domain purchase assistance and UI/UX design to VPS server provisioning, database deployment, and custom coding, we handle the entire lifecycle.',
    },
    {
      title: 'Ongoing Technical Support',
      icon: Headphones,
      description:
        'We do not disappear after deployment. We offer maintenance packages, server health monitoring, security patches, and direct technical consultation.',
    },
  ];

  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Why Choose KINETIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Your Technology Partner From Idea to Deployment.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            We bridge the gap between creative visual design and reliable backend infrastructure,
            giving businesses the solid foundation they need to scale with confidence.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 sm:p-7 rounded-2xl bg-slate-900/60 border border-slate-800/90 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between group hover:shadow-xl hover:shadow-blue-950/20"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-sky-400 mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
