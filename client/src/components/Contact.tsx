import React, { useState, useEffect } from 'react';
import {
  Mail,
  MessageSquare,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { kinetixConfig } from '../config/kinetixConfig';
import type { InquiryFormData, InquirySubmissionResponse } from '../types';

interface ContactProps {
  initialService?: string;
  onOpenLeadsInspector?: () => void;
}

export const Contact: React.FC<ContactProps> = ({ initialService, onOpenLeadsInspector }) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    service: kinetixConfig.serviceOptions[0],
    budget: kinetixConfig.budgetOptions[1],
    description: '',
    honeypot: '', // bot trap
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<InquirySubmissionResponse | null>(null);

  // Sync initial service if passed from other sections
  useEffect(() => {
    if (initialService) {
      // Find matching or closest service option
      const found = kinetixConfig.serviceOptions.find((opt) =>
        opt.toLowerCase().includes(initialService.toLowerCase()) ||
        initialService.toLowerCase().includes(opt.toLowerCase())
      );
      if (found) {
        setFormData((prev) => ({ ...prev, service: found }));
      } else {
        setFormData((prev) => ({ ...prev, service: 'Other', description: `[Requested Interest: ${initialService}]\n` + prev.description }));
      }
    }
  }, [initialService]);

  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full Name is required';
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = 'Please enter a valid full name';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.service) {
      errors.service = 'Please select a required service';
    }

    if (!formData.description.trim()) {
      errors.description = 'Please describe your project requirements';
    } else if (formData.description.trim().length < 10) {
      errors.description = 'Project description should be at least 10 characters';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const response = await fetch(kinetixConfig.api.inquiriesEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data: InquirySubmissionResponse = await response.json();

      if (response.ok && data.success) {
        setSubmissionResult({
          success: true,
          referenceCode: data.referenceCode,
          message: data.message || 'Your project inquiry has been received successfully!',
        });
        // Reset form except budget/service
        setFormData({
          fullName: '',
          businessName: '',
          email: '',
          phone: '',
          service: kinetixConfig.serviceOptions[0],
          budget: kinetixConfig.budgetOptions[1],
          description: '',
          honeypot: '',
        });
        setFieldErrors({});
      } else {
        setSubmissionResult({
          success: false,
          error: data.error || 'Failed to submit inquiry. Please try again.',
          validationErrors: data.validationErrors,
        });
        if (data.validationErrors) {
          setFieldErrors(data.validationErrors);
        }
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setSubmissionResult({
        success: false,
        error:
          'Network or server error. Please ensure the backend is running or contact us directly via WhatsApp/Email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppClick = () => {
    const encoded = encodeURIComponent(kinetixConfig.whatsapp.defaultMessage);
    window.open(`https://wa.me/${kinetixConfig.whatsapp.phoneNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 uppercase tracking-widest mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>Start Your Project</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something <span className="gradient-text">Powerful Together.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Have a project in mind, need infrastructure advice, or want to modernize your current
            platform? Fill out the details below, and our engineering team will get back to you with
            actionable guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact & Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-6">
              <h3 className="text-xl font-bold text-white">Direct Communication Channels</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                We value responsive and transparent communication. For direct inquiries or quick
                discussions, reach us through your preferred channel.
              </p>

              {/* Email */}
              <a
                href={`mailto:${kinetixConfig.contact.email}`}
                className="flex items-start space-x-3.5 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-blue-500/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-sky-400 group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Business Inquiries</div>
                  <div className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                    {kinetixConfig.contact.email}
                  </div>
                </div>
              </a>

              {/* WhatsApp Business */}
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="w-full flex items-start space-x-3.5 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-emerald-500/40 transition-colors group text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">WhatsApp Instant Chat</div>
                  <div className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors flex items-center space-x-1.5">
                    <span>Chat With Our Team</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>

              {/* LinkedIn */}
              <a
                href={kinetixConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-3.5 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-500/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shrink-0">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28M7.85 18.5V10.13H5.06V18.5h2.79z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Professional Network</div>
                  <div className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                    LinkedIn Company Page
                  </div>
                </div>
              </a>

              {/* Response SLA Note */}
              <div className="pt-4 border-t border-slate-800 flex items-center space-x-3 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                <span>
                  Response Commitment: <strong>{kinetixConfig.contact.responseCommitment}</strong>
                </span>
              </div>
            </div>

            {/* Privacy & Anti-Spam Guarantee */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3 text-xs text-slate-400">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                Your project details are kept strictly confidential. We never sell or share client
                data with third parties.
              </span>
            </div>

            {/* Quick Admin Leads Inspector link (for testing lead storage) */}
            {onOpenLeadsInspector && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={onOpenLeadsInspector}
                  className="text-[11px] font-mono text-slate-400 hover:text-sky-400 underline transition-colors"
                >
                  [Developer / Admin Lead Database Inspector]
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Functional Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl relative">
              {/* Submission Result Notification */}
              {submissionResult && (
                <div
                  className={`mb-6 p-4 rounded-xl border flex items-start space-x-3 ${
                    submissionResult.success
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                  }`}
                >
                  {submissionResult.success ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-semibold text-sm">
                      {submissionResult.success ? 'Inquiry Submitted Successfully!' : 'Submission Error'}
                    </div>
                    <div className="text-xs mt-1">
                      {submissionResult.message || submissionResult.error}
                    </div>
                    {submissionResult.referenceCode && (
                      <div className="mt-2 text-xs font-mono bg-emerald-900/50 px-2 py-1 rounded inline-block">
                        Reference Code: {submissionResult.referenceCode}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot field for bot protection (hidden from humans) */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="website_url_field"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Name & Business Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alexander Wright"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (fieldErrors.fullName) setFieldErrors({ ...fieldErrors, fullName: '' });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border ${
                        fieldErrors.fullName ? 'border-rose-500' : 'border-slate-800'
                      } text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 transition-colors`}
                    />
                    {fieldErrors.fullName && (
                      <p className="text-rose-400 text-[11px] mt-1">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Business Name <span className="text-slate-400">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Nexus Innovations LLC"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="alexander@company.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border ${
                        fieldErrors.email ? 'border-rose-500' : 'border-slate-800'
                      } text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 transition-colors`}
                    />
                    {fieldErrors.email && (
                      <p className="text-rose-400 text-[11px] mt-1">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Phone Number <span className="text-slate-400">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Service Required & Project Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Service Required <span className="text-rose-400">*</span>
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      {kinetixConfig.serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-slate-900 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Project Budget <span className="text-slate-400">(Estimated)</span>
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      {kinetixConfig.budgetOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-slate-900 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Project Description <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Briefly describe your objectives, target audience, specific features, or technical requirements..."
                    value={formData.description}
                    onChange={(e) => {
                      setFormData({ ...formData, description: e.target.value });
                      if (fieldErrors.description) setFieldErrors({ ...fieldErrors, description: '' });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border ${
                      fieldErrors.description ? 'border-rose-500' : 'border-slate-800'
                    } text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 transition-colors`}
                  />
                  {fieldErrors.description && (
                    <p className="text-rose-400 text-[11px] mt-1">{fieldErrors.description}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-900/40 hover:shadow-blue-600/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        <span>Logging Inquiry...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Project Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
