import React, { useEffect, useState } from 'react';
import { agencyContactInfo, BRAND_LOGO_PATH } from '../data/agencyData';
import { CMSContent, getCMSContent } from '../services/cmsService';
import { ArrowUp, Mail, ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { sendNewsletterSubscriber } from '../services/telegramService';
import { Toast } from './Toast';

interface FooterProps {
  /** Opens the Admin login dialog or CMS dashboard when already authenticated. */
  onOpenAdminLogin?: () => void;
  /** Reflects whether an admin session is currently active. */
  isAdminLoggedIn?: boolean;
}

/** Site footer with studio links, live CMS contact info, newsletter briefing signup, and CMS access. */
export const Footer: React.FC<FooterProps> = ({ onOpenAdminLogin, isAdminLoggedIn = false }) => {
  const [cms, setCms] = useState<CMSContent>(getCMSContent);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const handleCmsUpdate = (e: CustomEvent<CMSContent>) => {
      if (e.detail) {
        setCms(e.detail);
      } else {
        setCms(getCMSContent());
      }
    };
    window.addEventListener('nexgrid_cms_update', handleCmsUpdate as EventListener);
    return () => {
      window.removeEventListener('nexgrid_cms_update', handleCmsUpdate as EventListener);
    };
  }, []);

  const contactEmail = cms.agencyEmail || agencyContactInfo.email;
  const contactPhone = cms.agencyPhone || agencyContactInfo.phone;
  const contactLocation = cms.agencyLocation || agencyContactInfo.location;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    const res = await sendNewsletterSubscriber(trimmed);
    setIsSubmitting(false);
    setIsSubscribed(true);

    if (res.success) {
      setToastMessage('Subscribed! Your email has been sent to our studio briefing list.');
    } else {
      setToastMessage("You're subscribed! We've queued your email for our team.");
    }
    setShowToast(true);
  };

  return (
    <footer className="border-t border-[#D6E6F2] bg-[#FFFFFF] py-14 text-sm text-[#3C556B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D6E6F2]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="inline-flex items-center gap-2.5 group">
              <img
                src={BRAND_LOGO_PATH}
                alt="NexGrid Digital phoenix mark"
                className="logo-blend h-10 w-10 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="flex items-baseline gap-1.5">
                <span className="font-display text-xl font-bold tracking-tight text-[#0B1C2E]">
                  NexGrid
                </span>
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0369A1]">
                  Digital
                </span>
              </span>
            </a>

            <p className="text-sm text-[#3C556B] max-w-sm leading-relaxed">
              We design and build fast, modern websites, e-commerce stores, and custom web applications with transparent fixed pricing and 100% code ownership.
            </p>

            <div className="text-xs space-y-1.5 pt-1 text-[#5A7388]">
              <div>
                Email:{' '}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-[#0B1C2E] hover:text-[#0369A1] font-medium transition-colors"
                >
                  {contactEmail}
                </a>
              </div>
              <div>
                Phone / WhatsApp:{' '}
                <a
                  href={`tel:${contactPhone.replace(/\s+/g, '')}`}
                  className="text-[#0B1C2E] hover:text-[#0369A1] font-medium transition-colors tabular-nums"
                >
                  {contactPhone}
                </a>
              </div>
              <div>{contactLocation}</div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs">
            <div>
              <div className="font-semibold uppercase tracking-wider text-[#0B1C2E] mb-3.5">
                Services
              </div>
              <ul className="space-y-2.5 text-[#3C556B]">
                <li>
                  <a href="#services" className="hover:text-[#0369A1] transition-colors">
                    Business Websites
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0369A1] transition-colors">
                    E-Commerce Stores
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0369A1] transition-colors">
                    Client Portals
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0369A1] transition-colors">
                    Website Redesigns
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="font-semibold uppercase tracking-wider text-[#0B1C2E] mb-3.5">
                Company
              </div>
              <ul className="space-y-2.5 text-[#3C556B]">
                <li>
                  <a href="#work" className="hover:text-[#0369A1] transition-colors font-medium text-[#0B1C2E]">
                    Our Work
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#0369A1] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#estimator" className="hover:text-[#0369A1] transition-colors">
                    Pricing Calculator
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-[#0369A1] transition-colors">
                    Why NexGrid
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="hover:text-[#0369A1] transition-colors">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Contact CTA */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-semibold uppercase tracking-wider text-xs text-[#0B1C2E]">
              Ready to build?
            </div>
            <p className="text-xs text-[#3C556B] leading-relaxed">
              Tell us about your project and get an itemized quote within 4 business hours.
            </p>
            <div className="pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors whitespace-nowrap"
              >
                Start Your Project
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter Briefing Strip */}
        <div className="py-8 border-b border-[#D6E6F2]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6 space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0B1C2E]">
                Not ready for a full consultation yet?
              </div>
              <p className="text-xs text-[#3C556B] leading-relaxed max-w-lg">
                Join our occasional briefing on website performance, conversion craft, and practical digital guides for growing businesses.
              </p>
            </div>

            <div className="md:col-span-6">
              {isSubscribed ? (
                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#EAF4FB] border border-[#CBE0F0] text-xs text-[#0B1C2E]">
                  <CheckCircle2 className="h-4 w-4 text-[#0369A1] shrink-0" />
                  <span>
                    <strong>You&apos;re subscribed!</strong> Thanks for connecting with NexGrid. We&apos;ll send helpful website insights your way.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-1.5" noValidate>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="relative flex-1">
                      <label htmlFor="footer-newsletter-email" className="sr-only">
                        Email address for NexGrid briefing
                      </label>
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-[#5A7388] pointer-events-none" />
                      <input
                        id="footer-newsletter-email"
                        type="email"
                        placeholder="Enter your email for web tips..."
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        className={`w-full pl-9 pr-3.5 py-2.5 text-xs rounded-lg border bg-[#F4F9FD] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1] placeholder:text-[#5A7388] ${
                          error ? 'border-rose-500' : 'border-[#CBE0F0]'
                        }`}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-4 py-2.5 text-xs font-semibold text-white bg-[#0369A1] hover:bg-[#075985] active:scale-[0.98] disabled:opacity-50 rounded-lg transition-all shrink-0 cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <span>{isSubmitting ? 'Joining...' : 'Subscribe'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {error && <div className="text-[11px] text-rose-600 pl-1">{error}</div>}
                  <div className="text-[11px] text-[#5A7388] pl-1">
                    No spam ever. Unsubscribe anytime with one click.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utilities Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A7388]">
          <div>
            &copy; {new Date().getFullYear()} {agencyContactInfo.companyName}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs">
            <span>Fixed Quotes</span>
            <span aria-hidden="true" className="text-[#CBE0F0]">·</span>
            <span>100% Code Ownership</span>
            <span aria-hidden="true" className="text-[#CBE0F0]">·</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#3C556B] hover:text-[#0369A1] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
            <span aria-hidden="true" className="text-[#CBE0F0]">·</span>
            <button
              type="button"
              onClick={onOpenAdminLogin}
              className="inline-flex items-center gap-1 text-[#3C556B] hover:text-[#0369A1] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Lock className="h-3 w-3 text-[#5A7388]" />
              <span>{isAdminLoggedIn ? 'Admin CMS' : 'Admin Login'}</span>
            </button>
          </div>
        </div>
      </div>

      <Toast
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        title="Subscribed to NexGrid Briefing"
        message={toastMessage}
      />
    </footer>
  );
};
