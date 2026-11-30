import React from 'react';
import { X, CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import type { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectServiceForInquiry,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm">
      <div
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 sm:p-8 my-8 text-left transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-mono text-blue-400 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Service Overview • {service.category}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">{service.title}</h3>
          <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
            {service.shortDesc}
          </p>
        </div>

        {/* Deliverables / Scope Included */}
        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
            Included Capabilities & Specializations
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {service.features.map((item) => (
              <div
                key={item}
                className="flex items-start space-x-2.5 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tangible Outcomes */}
        <div className="mb-6 p-4 rounded-xl bg-slate-950/40 border border-slate-800/80">
          <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2 flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Key Project Deliverables</span>
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {service.deliverables.map((deliv) => (
              <li key={deliv} className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"></span>
                <span>{deliv}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Best For */}
        <div className="mb-8 text-xs text-slate-400">
          <strong className="text-slate-300">Recommended for: </strong>
          {service.bestFor}
        </div>

        {/* Actions */}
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
              onSelectServiceForInquiry(service.title);
              onClose();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md transition-all"
          >
            <span>Inquire About This Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
