import React, { useState } from 'react';
import {
  Globe,
  ShoppingCart,
  Code2,
  Layout,
  Server,
  Cpu,
  Cloud,
  Database,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import type { ServiceItem } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Development', 'E-Commerce', 'Engineering', 'Design', 'Infrastructure', 'Databases', 'Support'];

  const filteredServices =
    selectedCategory === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  // Icon mapping
  const renderIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-sky-400 group-hover:text-white transition-colors' };
    switch (name) {
      case 'Globe':
        return <Globe {...props} />;
      case 'ShoppingCart':
        return <ShoppingCart {...props} />;
      case 'Code2':
        return <Code2 {...props} />;
      case 'Layout':
        return <Layout {...props} />;
      case 'Server':
        return <Server {...props} />;
      case 'Cpu':
        return <Cpu {...props} />;
      case 'Cloud':
        return <Cloud {...props} />;
      case 'Database':
        return <Database {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 uppercase tracking-widest mb-4">
            <span>Comprehensive IT Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our Core Services
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Delivering modern, scalable, and reliable technology solutions engineered for tangible
            business impact. Every service is backed by production-tested standards.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/40'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 9 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-950/30 backdrop-blur-sm"
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-300">
                    {renderIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                    {service.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-sky-300 transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                {/* Key Sub-items List */}
                <div className="space-y-1.5 mb-6">
                  {service.features.slice(0, 4).map((f) => (
                    <div key={f} className="text-xs text-slate-300 flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"></span>
                      <span className="truncate">{f}</span>
                    </div>
                  ))}
                  {service.features.length > 4 && (
                    <div className="text-[11px] text-slate-400 italic pl-3.5">
                      + {service.features.length - 4} more specialized capabilities
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-semibold text-sky-400 group-hover:text-sky-300 inline-flex items-center space-x-1 hover:underline"
                >
                  <span>Learn More & Scope</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-950 hover:bg-blue-600 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                >
                  Inquire
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectServiceForInquiry={(title) => {
          onSelectService(title);
        }}
      />
    </section>
  );
};
