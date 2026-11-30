import React from 'react';
import {
  Globe,
  Server,
  Cloud,
  Network,
  Database,
  ShieldAlert,
  ArrowRight,
  Check,
  Info,
  Layers,
} from 'lucide-react';
import { hostingSolutions } from '../data/hostingData';

interface HostingInfrastructureProps {
  onDiscussInfrastructure: () => void;
}

export const HostingInfrastructure: React.FC<HostingInfrastructureProps> = ({
  onDiscussInfrastructure,
}) => {
  const getIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-sky-400' };
    switch (name) {
      case 'Globe':
        return <Globe {...props} />;
      case 'Server':
        return <Server {...props} />;
      case 'Cloud':
        return <Cloud {...props} />;
      case 'Network':
        return <Network {...props} />;
      case 'Database':
        return <Database {...props} />;
      case 'ShieldAlert':
        return <ShieldAlert {...props} />;
      default:
        return <Layers {...props} />;
    }
  };

  return (
    <section id="hosting" className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950">
      {/* Decorative ambient lights */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono text-indigo-400 uppercase tracking-widest mb-4">
            <Server className="w-3.5 h-3.5" />
            <span>Dedicated Hosting & Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Powering Your Business With{' '}
            <span className="gradient-text">Reliable Hosting & Infrastructure.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
            From domain setup to cloud infrastructure, we help businesses launch and manage their
            digital platforms with uncompromising uptime, ironclad security, and responsive technical
            oversight.
          </p>
        </div>

        {/* 6 Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {hostingSolutions.map((item) => (
            <div
              key={item.id}
              className="relative p-6 sm:p-7 rounded-2xl bg-slate-900/80 border border-slate-700/60 hover:border-sky-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/20 backdrop-blur-md flex flex-col justify-between"
            >
              <div>
                {/* Header with icon and optional badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                    {getIcon(item.iconName)}
                  </div>
                  {item.badge && (
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-blue-500/10 text-sky-400 border border-blue-500/30 font-medium">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 mb-5 leading-relaxed">
                  {item.subtitle}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 mb-6">
                  {item.highlights.map((point) => (
                    <div key={point} className="flex items-start space-x-2 text-xs text-slate-300">
                      <div className="p-0.5 rounded-full bg-emerald-500/20 text-emerald-400 mt-0.5 shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Workload footer note */}
              <div className="pt-4 border-t border-slate-800/80">
                <div className="text-[11px] text-slate-400 font-sans">
                  <span className="text-slate-300 font-semibold">Recommended for: </span>
                  {item.recommendedWorkload}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transparent Infrastructure Disclaimer */}
        <div className="mb-14 p-4 sm:p-5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start space-x-3.5 text-xs text-slate-400 max-w-4xl mx-auto">
          <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-slate-300">Transparent Infrastructure Provisioning: </strong>
            Hosting, domains, cloud platforms, and third-party infrastructure are provisioned through
            industry-standard providers (e.g., AWS, Google Cloud, DigitalOcean, Cloudflare, etc.).
            Specifications, operating system licensing, and server pricing depend on the selected
            provider and your workload requirements. KINETIX provides complete configuration,
            hardening, deployment, and ongoing administration.
          </p>
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-950/80 via-indigo-950/60 to-purple-950/80 border border-blue-800/40 p-8 sm:p-10 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Need Hosting or Server Setup?
            </h3>
            <p className="text-sm sm:text-base text-slate-300">
              Speak with our infrastructure team to design a secure, cost-effective hosting or VPS
              architecture tailored precisely to your application.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onDiscussInfrastructure}
                className="inline-flex items-center space-x-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl shadow-lg shadow-blue-950/50 transition-all transform hover:-translate-y-0.5"
              >
                <span>Discuss Your Infrastructure Requirements</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
