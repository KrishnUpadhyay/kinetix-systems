import React from 'react';
import { X, Shield } from 'lucide-react';
import { kinetixConfig } from '../config/kinetixConfig';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md">
      <div
        className="relative w-full max-w-2xl bg-[#323232] border border-[#DDD0C8]/30 shadow-2xl p-6 sm:p-8 my-8 text-left max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#A69D97] hover:text-[#DDD0C8] hover:bg-[#262626] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2.5 mb-4 text-[#DDD0C8] font-mono text-xs uppercase tracking-wider">
          <Shield className="w-4 h-4" />
          <span>{type === 'privacy' ? 'DATA PRIVACY & INTEGRITY' : 'TERMS OF ENGAGEMENT'}</span>
        </div>

        <h3 className="text-2xl font-bold text-[#DDD0C8] font-condensed uppercase mb-4">
          {type === 'privacy' ? 'Privacy Governance Policy' : 'Terms & Conditions of Service'}
        </h3>

        <div className="text-xs sm:text-sm text-[#A69D97] space-y-4 leading-relaxed font-light">
          {type === 'privacy' ? (
            <>
              <p>
                <strong className="text-[#DDD0C8]">1. Data Confidentiality:</strong> At {kinetixConfig.company.name}, we treat all client specifications, project roadmaps, and contact records under strict non-disclosure principles.
              </p>
              <p>
                <strong className="text-[#DDD0C8]">2. Information Collected:</strong> We collect contact data (full name, email, phone, business entity) and architecture scope descriptions solely to formulate technical proposals and manage engagements.
              </p>
              <p>
                <strong className="text-[#DDD0C8]">3. Zero Monetization:</strong> We never sell, lease, or monetize client data with marketing networks or tracking brokers.
              </p>
              <p>
                <strong className="text-[#DDD0C8]">4. Infrastructure Isolation:</strong> For services involving cloud hosting and VPS provisioning, infrastructure credentials and SSL keys are isolated to verified project repositories.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong className="text-[#DDD0C8]">1. Scope of Work:</strong> {kinetixConfig.company.name} executes software development, infrastructure configuration, and technical maintenance under explicit milestone agreements.
              </p>
              <p>
                <strong className="text-[#DDD0C8]">2. Third-Party Infrastructure:</strong> Cloud hosting, VPS hardware, domain registries, and SSL providers are provisioned through respective third parties (e.g., AWS, Cloudflare). Service guarantees correspond with provider SLAs.
              </p>
              <p>
                <strong className="text-[#DDD0C8]">3. Code Ownership:</strong> Upon settlement of project milestones, proprietary source code developed specifically for the client is transferred under agreed contract terms.
              </p>
            </>
          )}
        </div>

        <div className="pt-6 mt-6 border-t border-[#DDD0C8]/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-acid"
            style={{ padding: '10px 24px', fontSize: '0.8rem' }}
          >
            I Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
};
