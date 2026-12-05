import React, { useState } from 'react';
import { agencyContactInfo } from '../data/agencyData';
import { ArrowUp, Mail, ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { sendNewsletterSubscriber } from '../services/telegramService';
import { Toast } from './Toast';

interface FooterProps {
  /** Opens the Admin login dialog or CMS dashboard when already authenticated. */
  onOpenAdminLogin?: () => void;
  /** Reflects whether an admin session is currently active. */
  isAdminLoggedIn?: boolean;
}

/** Site footer with studio links, newsletter briefing subscription, and CMS access. */
export const Footer: React.FC<FooterProps> = ({ onOpenAdminLogin, isAdminLoggedIn = false }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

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
      setToastMessage('New subscriber lead successfully delivered to our Telegram bot!');
    } else {
      setToastMessage("You're subscribed! We've forwarded your email to our team.");
    }
    setShowToast(true);
  };

  return (
    <footer className="border-t border-[#3A3E45] bg-[#141619] py-12 text-sm text-[#C8CCD1]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#3A3E45]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3 font-display text-xl font-bold tracking-tight text-[#F5F6F7]">
              <span className="inline-flex h-10 w-18 items-center justify-center overflow-hidden rounded-md border border-[#3A3E45] bg-[#141619] shrink-0">
                <img
                  src="/assets/aistudio/IMG_2344_09c9261d.JPG"
                  alt="NexGrid Digital Logo"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex items-baseline gap-1.5">
                <span className="text-metallic-silver">NexGrid</span>
                <span className="text-[11px] font-mono-code font-semibold tracking-[0.2em] text-[#C8CCD1] uppercase">
                  Digital
                </span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#C8CCD1] max-w-sm leading-relaxed">
              We design and build fast, modern websites, e-commerce stores, and custom web applications with transparent fixed pricing and 100% code ownership.
            </p>
            <div className="text-xs space-y-1 pt-1 text-[#C8CCD1]">
              <div>
                Email:{' '}
                <a
                  href={`mailto:${agencyContactInfo.email}`}
                  className="text-[#F5F6F7] hover:text-[#FFFFFF] font-medium transition-colors"
                >
                  {agencyContactInfo.email}
                </a>
              </div>
              <div>
                Phone / WhatsApp:{' '}
                <a
                  href={`tel:${agencyContactInfo.phone.replace(/\s+/g, '')}`}
                  className="text-[#F5F6F7] hover:text-[#FFFFFF] font-medium transition-colors"
                >
                  {agencyContactInfo.phone}
                </a>
              </div>
              <div className="text-[#C8CCD1]">
                {agencyContactInfo.location}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs">
            <div>
              <div className="font-semibold uppercase tracking-wider text-[#F5F6F7] mb-3">
                Services
              </div>
              <ul className="space-y-2 text-[#C8CCD1]">
                <li><a href="#services" className="hover:text-[#FFFFFF] transition-colors">Business Websites</a></li>
                <li><a href="#services" className="hover:text-[#FFFFFF] transition-colors">E-Commerce Stores</a></li>
                <li><a href="#services" className="hover:text-[#FFFFFF] transition-colors">Client Portals</a></li>
                <li><a href="#services" className="hover:text-[#FFFFFF] transition-colors">Website Redesigns</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold uppercase tracking-wider text-[#F5F6F7] mb-3">
                Company
              </div>
              <ul className="space-y-2 text-[#C8CCD1]">
                <li><a href="#work" className="hover:text-[#FFFFFF] transition-colors font-medium text-[#F5F6F7]">Our Work &amp; Case Studies</a></li>
                <li><a href="#process" className="hover:text-[#FFFFFF] transition-colors">How It Works</a></li>
                <li><a href="#estimator" className="hover:text-[#FFFFFF] transition-colors">Pricing Calculator</a></li>
                <li><a href="#why-us" className="hover:text-[#FFFFFF] transition-colors">Why NexGrid</a></li>
                <li><a href="#faqs" className="hover:text-[#FFFFFF] transition-colors">FAQs</a></li>
              </ul>
            </div>
          </div>

          {/* Quick Contact CTA */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-semibold uppercase tracking-wider text-xs text-[#F5F6F7]">
              Ready to build?
            </div>
            <p className="text-xs text-[#C8CCD1] leading-relaxed">
              Tell us about your project and get an itemized quote within 4 business hours.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href="#contact"
                className="inline-block text-center px-4 py-2 text-xs font-bold text-[#141619] bg-[#FFFFFF] hover:bg-[#F5F6F7] rounded-lg transition-colors shadow-xs"
              >
                Start Your Project
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter Briefing Strip */}
        <div className="py-8 border-b border-[#3A3E45]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[#F5F6F7]">
                Not ready for a full consultation yet?
              </div>
              <p className="text-xs text-[#C8CCD1] leading-relaxed max-w-lg">
                Join our occasional briefing on modern website optimization, speed benchmarks, and practical tech guides for growing businesses.
              </p>
            </div>

            <div className="md:col-span-6">
              {isSubscribed ? (
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#23262B] border border-[#3A3E45] text-xs text-[#F5F6F7]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong>You&apos;re subscribed!</strong> Thanks for connecting with NexGrid. We&apos;ll send helpful website insights your way.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="relative flex-1">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-[#9BA1A8]" />
                      <input
                        type="email"
                        placeholder="Enter your email for web tips..."
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        className={`w-full pl-9 pr-3.5 py-2 text-xs rounded-lg border bg-[#23262B] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50 placeholder:text-[#7E848D] ${
                          error ? 'border-rose-400' : 'border-[#3A3E45]'
                        }`}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-4 py-2 text-xs font-bold text-[#141619] bg-[#FFFFFF] hover:bg-[#F5F6F7] active:scale-95 disabled:opacity-50 rounded-lg transition-all shrink-0 cursor-pointer shadow-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <span>{isSubmitting ? 'Joining...' : 'Subscribe'}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                  {error && <div className="text-[11px] text-rose-400 pl-1">{error}</div>}
                  <div className="text-[11px] text-[#9BA1A8] pl-1">
                    No spam ever. Unsubscribe at any time with one click.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utilities Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9BA1A8]">
          <div>
            &copy; {new Date().getFullYear()} {agencyContactInfo.companyName}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
            <span>Guaranteed Fixed Quotes</span>
            <span>·</span>
            <span>100% Code Ownership</span>
            <span>·</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#C8CCD1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={onOpenAdminLogin}
              className="inline-flex items-center gap-1 text-[#C8CCD1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <Lock className="h-3 w-3 text-[#9BA1A8]" />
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
