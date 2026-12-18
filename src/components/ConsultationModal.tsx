import React, { useState } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Download, ExternalLink, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  sendTelegramNotification,
  ConsultationSubmission,
  formatConsultationPlainText,
} from '../services/telegramService';
import { saveClientLead } from '../services/cmsService';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { ConsultationEstimate } from '../types';
import { Toast } from './Toast';

interface ConsultationModalProps {
  /** Controls modal visibility. */
  isOpen: boolean;
  /** Closes the consultation modal. */
  onClose: () => void;
  /** Cost and schedule summary carried over from the estimator. */
  estimate: ConsultationEstimate;
}

/** Modal dialog for booking a consultation with an attached estimator summary, CMS lead logging, and Telegram delivery. */
export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  estimate,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    directUrl?: string;
    error?: string;
  } | null>(null);
  const [showToast, setShowToast] = useState(false);

  useEscapeKey(isOpen, onClose);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Please provide a phone number or Telegram handle.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedCompany = formData.company.trim();
    const trimmedNotes = formData.notes.trim();

    const submission: ConsultationSubmission = {
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      company: trimmedCompany,
      notes: trimmedNotes,
      estimate,
    };

    const addonsNote =
      estimate.addonsList.length > 0 ? ` Add-ons: ${estimate.addonsList.join(', ')}.` : '';
    saveClientLead({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      company: trimmedCompany || undefined,
      projectType: estimate.projectType,
      estimatedBudget: estimate.estimatedPrice,
      targetTimeline: estimate.estimatedWeeks,
      notes: `${trimmedNotes || 'Requested consultation from estimator.'} (Scope: ${estimate.scopeLevel}.${addonsNote})`,
    });

    const res = await sendTelegramNotification(submission);
    setIsSubmitting(false);
    setIsSuccess(true);
    setSubmissionResult(res);
    setShowToast(true);
  };

  const handleDownloadCopy = () => {
    const submission: ConsultationSubmission = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      notes: formData.notes,
      estimate,
    };
    const content = formatConsultationPlainText(submission);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexgrid-consultation-quote-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDone = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0B1C2E]/45 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="consultation-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-[#FFFFFF] border border-[#D6E6F2] shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[92vh] text-[#0B1C2E]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close consultation modal"
                className="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-[#5A7388] hover:text-[#0B1C2E] hover:bg-[#EAF4FB] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {isSuccess ? (
                <div className="py-6 text-center space-y-5">
                  <div className="mx-auto h-14 w-14 rounded-full bg-[#EAF4FB] border border-[#CBE0F0] text-[#0369A1] flex items-center justify-center">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>

                  <div className="space-y-2">
                    <h3
                      id="consultation-modal-title"
                      className="font-display text-2xl font-bold text-[#0B1C2E]"
                    >
                      Consultation Request Received
                    </h3>
                    <p className="text-sm text-[#3C556B] max-w-md mx-auto">
                      Your details and attached quote summary have been saved for our team and prepared for Telegram delivery.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F4F9FD] border border-[#D6E6F2] text-left max-w-md mx-auto space-y-2 text-xs">
                    <div className="font-semibold text-[#0B1C2E] flex items-center justify-between gap-2">
                      <span>Delivery Status</span>
                      {submissionResult?.success ? (
                        <span className="text-emerald-700 font-semibold">Delivered via Telegram</span>
                      ) : (
                        <span className="text-[#0369A1] font-semibold">Saved &amp; ready for Telegram</span>
                      )}
                    </div>
                    <div className="text-[#3C556B] leading-relaxed">
                      <strong className="text-[#0B1C2E]">Client:</strong> {formData.name} ({formData.phone})
                      <br />
                      <strong className="text-[#0B1C2E]">Attached Quote:</strong> {estimate.projectType} ·{' '}
                      <span className="tabular-nums">{estimate.estimatedPrice}</span> · {estimate.estimatedWeeks}
                    </div>
                    {submissionResult?.error === 'NO_TOKEN_CONFIGURED' && (
                      <div className="pt-2 border-t border-[#D6E6F2] text-[11px] text-[#5A7388]">
                        Your request is saved inside the Admin CMS leads inbox. You can also launch Telegram below for instant chat.
                      </div>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap justify-center items-center gap-3">
                    {submissionResult?.directUrl && (
                      <a
                        href={submissionResult.directUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Open in Telegram Chat</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleDownloadCopy}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B1C2E] bg-[#F4F9FD] border border-[#CBE0F0] hover:border-[#0369A1] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Quote (.txt)</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDone}
                      className="px-4 py-2.5 text-xs font-semibold text-[#3C556B] hover:text-[#0B1C2E] border border-[#D6E6F2] hover:border-[#0369A1] rounded-lg cursor-pointer transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1">
                      Free Project Consultation
                    </div>
                    <h2
                      id="consultation-modal-title"
                      className="font-display text-2xl font-bold text-[#0B1C2E]"
                    >
                      Book Consultation with Your Attached Quote
                    </h2>
                    <p className="text-xs sm:text-sm text-[#3C556B] mt-1">
                      Share your contact information below. Both your inquiry and your customized estimator summary go straight to our team.
                    </p>
                  </div>

                  {/* Attached Estimate Summary */}
                  <div className="rounded-xl border border-[#D6E6F2] bg-[#F4F9FD] p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#0B1C2E]">
                        Attached Estimate Summary
                      </span>
                      <span className="text-[11px] font-mono-code font-medium text-[#0369A1]">
                        Fixed Price Guarantee
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#D6E6F2]">
                      <div>
                        <div className="font-display font-bold text-base text-[#0B1C2E]">
                          {estimate.projectType}
                        </div>
                        <div className="text-xs text-[#3C556B]">
                          Scope: <strong className="text-[#0B1C2E]">{estimate.scopeLevel}</strong>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-left sm:text-right">
                          <div className="text-[10px] uppercase tracking-wider font-semibold text-[#5A7388]">
                            Estimated Total
                          </div>
                          <div className="text-xl font-bold text-[#0B1C2E] font-mono-code tabular-nums">
                            {estimate.estimatedPrice}
                          </div>
                        </div>
                        <div className="text-left sm:text-right border-l border-[#CBE0F0] pl-4">
                          <div className="text-[10px] uppercase tracking-wider font-semibold text-[#5A7388]">
                            Timeline
                          </div>
                          <div className="text-base font-bold text-[#0369A1] font-mono-code tabular-nums">
                            {estimate.estimatedWeeks}
                          </div>
                        </div>
                      </div>
                    </div>

                    {estimate.addonsList.length > 0 && (
                      <div className="pt-2.5 border-t border-[#D6E6F2]">
                        <div className="text-[11px] font-semibold text-[#0B1C2E] mb-1">
                          Selected Features &amp; Add-ons:
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#3C556B]">
                          {estimate.addonsList.map((addon, idx) => (
                            <span key={idx}>✓ {addon}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="text-[11px] text-[#5A7388] flex items-center gap-1.5 pt-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0369A1] shrink-0" />
                      <span>Includes 100% code ownership, speed optimization, and 30-day warranty.</span>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="consult-name" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                          Your Name *
                        </label>
                        <input
                          id="consult-name"
                          type="text"
                          placeholder="e.g. Alex Morgan"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full px-3 py-2 text-xs rounded-lg border bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1] ${
                            errors.name ? 'border-rose-500' : 'border-[#CBE0F0]'
                          }`}
                        />
                        {errors.name && <div className="text-[11px] text-rose-600 mt-1">{errors.name}</div>}
                      </div>

                      <div>
                        <label htmlFor="consult-email" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                          Email Address *
                        </label>
                        <input
                          id="consult-email"
                          type="email"
                          placeholder="alex@yourcompany.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full px-3 py-2 text-xs rounded-lg border bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1] ${
                            errors.email ? 'border-rose-500' : 'border-[#CBE0F0]'
                          }`}
                        />
                        {errors.email && <div className="text-[11px] text-rose-600 mt-1">{errors.email}</div>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="consult-phone" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                          Phone / Telegram Handle *
                        </label>
                        <input
                          id="consult-phone"
                          type="text"
                          placeholder="e.g. +251 906697634 or @username"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full px-3 py-2 text-xs rounded-lg border bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1] ${
                            errors.phone ? 'border-rose-500' : 'border-[#CBE0F0]'
                          }`}
                        />
                        {errors.phone && <div className="text-[11px] text-rose-600 mt-1">{errors.phone}</div>}
                      </div>

                      <div>
                        <label htmlFor="consult-company" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                          Business / Company Name
                        </label>
                        <input
                          id="consult-company"
                          type="text"
                          placeholder="e.g. Acme Studio or Website Link"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="consult-notes" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                        Additional Project Notes or Goals
                      </label>
                      <textarea
                        id="consult-notes"
                        rows={2}
                        placeholder="Share specific goals, target launch dates, or features you want to discuss..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div className="text-[11px] text-[#5A7388] flex items-center gap-1.5 order-2 sm:order-1">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#0369A1]" />
                        <span>Direct dispatch to our engineers</span>
                      </div>

                      <div className="flex items-center gap-2.5 w-full sm:w-auto order-1 sm:order-2">
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-3.5 py-2.5 text-xs font-medium text-[#3C556B] hover:text-[#0B1C2E] cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0369A1] hover:bg-[#075985] active:scale-[0.98] disabled:opacity-50 rounded-lg transition-all cursor-pointer whitespace-nowrap"
                        >
                          {isSubmitting ? (
                            <span>Sending Request...</span>
                          ) : (
                            <>
                              <Send className="h-3.5 w-3.5" />
                              <span>Send Consultation &amp; Quote</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="text-center text-[11px] text-[#5A7388] pt-1">
                      Guaranteed response within 4 business hours · Zero sales pressure
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Toast
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        title="Consultation Quote Sent"
        message="Your request and estimate summary have been saved to our studio inbox and prepared for Telegram."
        actionLabel={submissionResult?.directUrl ? 'Open Telegram Chat' : undefined}
        actionUrl={submissionResult?.directUrl || undefined}
      />
    </>
  );
};
