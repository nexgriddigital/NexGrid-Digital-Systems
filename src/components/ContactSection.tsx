import React, { useState, useEffect } from 'react';
import { ContactFormData } from '../types';
import { Check, Mail, Phone, Clock, Download, ArrowRight, MessageCircle, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { sendTelegramNotification, ConsultationSubmission } from '../services/telegramService';
import { CMSContent, getCMSContent, saveClientLead } from '../services/cmsService';
import { Toast } from './Toast';

interface ContactSectionProps {
  /** Optional prefilled inquiry fields passed from the estimator or portfolio cards. */
  initialData?: Partial<ContactFormData>;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Two-column project inquiry form synced live with CMS contact info, Telegram delivery, and lead persistence. */
export const ContactSection: React.FC<ContactSectionProps> = ({ initialData }) => {
  const [cmsContent, setCmsContent] = useState<CMSContent>(getCMSContent);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    projectType: 'Business & Marketing Website',
    estimatedBudget: 'ETB 35,000 – ETB 65,000',
    targetTimeline: '3 to 4 weeks',
    projectScopeNotes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [directTelegramUrl, setDirectTelegramUrl] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('Inquiry received and queued for review.');

  useEffect(() => {
    const handleCmsUpdate = (e: CustomEvent<CMSContent>) => {
      if (e.detail) setCmsContent(e.detail);
    };
    window.addEventListener('nexgrid_cms_update', handleCmsUpdate as EventListener);
    return () => window.removeEventListener('nexgrid_cms_update', handleCmsUpdate as EventListener);
  }, []);

  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({ ...prev, ...initialData }));
    }
  }, [initialData]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please tell us your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide an email address so we can reply.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.projectScopeNotes.trim() || formData.projectScopeNotes.trim().length < 5) {
      newErrors.projectScopeNotes = 'Please share a brief note about what you need.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const submission: ConsultationSubmission = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: 'Website contact form',
      company: formData.company.trim(),
      notes: formData.projectScopeNotes.trim(),
      estimate: {
        projectType: formData.projectType,
        scopeLevel: formData.targetTimeline,
        estimatedPrice: formData.estimatedBudget,
        estimatedWeeks: formData.targetTimeline,
        addonsList: [],
        inclusions: ['100% Code Ownership', 'Sub-second speed', '30-Day Warranty'],
      },
    };

    const res = await sendTelegramNotification(submission);
    if (res.directUrl) setDirectTelegramUrl(res.directUrl);

    saveClientLead({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: 'Website Form',
      company: formData.company.trim(),
      projectType: formData.projectType,
      estimatedBudget: formData.estimatedBudget,
      targetTimeline: formData.targetTimeline,
      notes: formData.projectScopeNotes.trim(),
    });

    setToastMessage(
      res.success
        ? 'Your inquiry was delivered straight to our team. We reply within 4 business hours.'
        : 'Inquiry saved! You can also continue the conversation directly on Telegram.'
    );
    setShowToast(true);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleDownloadBrief = () => {
    const briefContent = `NEXGRID DIGITAL — PROJECT BRIEF
Date: ${new Date().toLocaleDateString()}
Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company || 'Not specified'}
Project Type: ${formData.projectType}
Budget Target: ${formData.estimatedBudget}
Timeline: ${formData.targetTimeline}

PROJECT DETAILS:
${formData.projectScopeNotes}

Studio Email: ${cmsContent.agencyEmail}`;

    const blob = new Blob([briefContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexgrid-project-brief-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const inputBaseClass =
    'w-full rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B1C2E] placeholder:text-[#7E96AA] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 focus:border-[#0284C7]';

  return (
    <section id="contact" className="py-18 lg:py-24 border-b border-[#D6E6F2] bg-[#F4F9FD]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Details synced with CMS */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#0369A1]">Start a project</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1C2E] [text-wrap:balance]">
                Tell us what you&apos;re building.
              </h2>
              <p className="text-base leading-relaxed text-[#3C556B]">
                {cmsContent.turnaroundTime} with practical recommendations and a fixed-price quote.
              </p>
            </div>

            <div className="space-y-4 border-y border-[#D6E6F2] py-6 text-sm">
              <a
                href={`mailto:${cmsContent.agencyEmail}`}
                className="flex items-center gap-3 text-[#3C556B] hover:text-[#0369A1]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#0284C7]" />
                <span className="font-medium text-[#0B1C2E]">{cmsContent.agencyEmail}</span>
              </a>

              <a
                href={`tel:${cmsContent.agencyPhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-[#3C556B] hover:text-[#0369A1]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0284C7]" />
                <span className="font-medium text-[#0B1C2E]">{cmsContent.agencyPhone}</span>
              </a>

              <div className="flex items-center gap-3 text-[#3C556B]">
                <Clock className="h-4 w-4 shrink-0 text-[#0284C7]" />
                <span>{cmsContent.workingHours}</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-[#3C556B]">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#0284C7]" />
                <span>Zero sales pressure or commitment</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#0284C7]" />
                <span>Itemized fixed-price proposal</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#0284C7]" />
                <span>Direct reply from the lead engineer</span>
              </li>
            </ul>
          </motion.div>

          {/* Right Column: Clean White Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#D6E6F2] bg-[#FFFFFF] p-6 sm:p-8 shadow-sm shadow-sky-900/5">
              {isSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF4FB] text-[#0369A1]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B1C2E]">
                    Thank you, {formData.name.split(' ')[0] || 'there'}.
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-[#3C556B]">
                    We received your project brief and will reply to{' '}
                    <strong className="text-[#0B1C2E]">{formData.email}</strong> within 4 business hours.
                  </p>

                  <div className="flex flex-wrap justify-center gap-3 pt-4">
                    {directTelegramUrl && (
                      <a
                        href={directTelegramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0369A1] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#075985]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Continue on Telegram</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleDownloadBrief}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#CBE0F0] bg-[#F4F9FD] px-4 py-2.5 text-xs font-semibold text-[#075985] hover:border-[#0284C7]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Brief (.txt)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="cursor-pointer px-4 py-2.5 text-xs font-medium text-[#5A7388] hover:text-[#0B1C2E]"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#0B1C2E]">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`${inputBaseClass} ${errors.name ? 'border-rose-500' : 'border-[#CBE0F0]'}`}
                      />
                      {errors.name && <div className="mt-1 text-[11px] text-rose-700">{errors.name}</div>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#0B1C2E]">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`${inputBaseClass} ${errors.email ? 'border-rose-500' : 'border-[#CBE0F0]'}`}
                      />
                      {errors.email && <div className="mt-1 text-[11px] text-rose-700">{errors.email}</div>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-company" className="mb-1.5 block text-xs font-semibold text-[#0B1C2E]">
                        Business / Company
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Company or project name"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className={`${inputBaseClass} border-[#CBE0F0]`}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-type" className="mb-1.5 block text-xs font-semibold text-[#0B1C2E]">
                        Project Type
                      </label>
                      <select
                        id="contact-type"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className={`${inputBaseClass} border-[#CBE0F0]`}
                      >
                        <option>Business &amp; Marketing Website</option>
                        <option>E-Commerce &amp; Online Store</option>
                        <option>Client Portal &amp; Web App</option>
                        <option>Website Redesign &amp; Speed Makeover</option>
                        <option>Other / Custom Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-budget" className="mb-1.5 block text-xs font-semibold text-[#0B1C2E]">
                        Estimated Budget
                      </label>
                      <input
                        id="contact-budget"
                        type="text"
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        className={`${inputBaseClass} border-[#CBE0F0]`}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-timeline" className="mb-1.5 block text-xs font-semibold text-[#0B1C2E]">
                        Target Launch Timing
                      </label>
                      <input
                        id="contact-timeline"
                        type="text"
                        value={formData.targetTimeline}
                        onChange={(e) => setFormData({ ...formData, targetTimeline: e.target.value })}
                        className={`${inputBaseClass} border-[#CBE0F0]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-notes" className="mb-1.5 block text-xs font-semibold text-[#0B1C2E]">
                      Project Summary *
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={4}
                      placeholder="Briefly describe your goals, audience, and any features you need..."
                      value={formData.projectScopeNotes}
                      onChange={(e) => setFormData({ ...formData, projectScopeNotes: e.target.value })}
                      className={`${inputBaseClass} ${errors.projectScopeNotes ? 'border-rose-500' : 'border-[#CBE0F0]'}`}
                    />
                    {errors.projectScopeNotes && (
                      <div className="mt-1 text-[11px] text-rose-700">{errors.projectScopeNotes}</div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0369A1] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-sm transition-all hover:bg-[#075985] active:scale-[0.98] disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'Sending inquiry...' : 'Send Project Inquiry'}</span>
                    {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <Toast
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        title="Inquiry Received"
        message={toastMessage}
        actionLabel={directTelegramUrl ? 'Open Telegram Chat' : undefined}
        actionUrl={directTelegramUrl || undefined}
      />
    </section>
  );
};
