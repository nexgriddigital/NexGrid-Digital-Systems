import React, { useState } from 'react';
import {
  Lock,
  Mail,
  KeyRound,
  ArrowRight,
  ShieldCheck,
  X,
  AlertCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  loginAdmin,
  DEFAULT_ADMIN_EMAIL,
  DEFAULT_ADMIN_PASSWORD,
  getStoredCredentials,
  AdminUser,
} from '../services/authService';
import { useEscapeKey } from '../hooks/useEscapeKey';

interface AdminLoginModalProps {
  /** Controls login dialog visibility. */
  isOpen: boolean;
  /** Closes the login dialog. */
  onClose: () => void;
  /** Callback invoked with the authenticated admin profile. */
  onLoginSuccess: (user: AdminUser) => void;
}

/** Studio administrator login dialog granting access to the CMS workspace. */
export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEscapeKey(isOpen, onClose);

  const handleQuickDemoFill = () => {
    const creds = getStoredCredentials();
    setEmail(creds.email);
    setPassword(creds.pass);
    setErrorMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please provide both an email and password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const res = loginAdmin(email, password, rememberMe);
      setIsLoading(false);

      if (res.success && res.user) {
        onLoginSuccess(res.user);
      } else {
        setErrorMessage(res.error || 'Authentication failed. Please verify credentials.');
      }
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1C2E]/45 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-login-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-[#FFFFFF] border border-[#D6E6F2] shadow-2xl p-6 sm:p-8 text-[#0B1C2E]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close login modal"
              className="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-[#5A7388] hover:text-[#0B1C2E] hover:bg-[#EAF4FB] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-11 w-11 rounded-xl bg-[#EAF4FB] border border-[#CBE0F0] text-[#0369A1] flex items-center justify-center shrink-0">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 id="admin-login-title" className="font-display text-xl font-bold text-[#0B1C2E]">
                  NexGrid Admin Login
                </h3>
                <p className="text-xs text-[#3C556B]">
                  Access the Content Editor (CMS) &amp; Leads
                </p>
              </div>
            </div>

            {/* Quick Demo Credentials helper */}
            <div className="mb-6 p-3.5 rounded-xl bg-[#F4F9FD] border border-[#D6E6F2] text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0B1C2E]">Studio Quick-Access</span>
                <button
                  type="button"
                  onClick={handleQuickDemoFill}
                  className="text-[11px] font-semibold text-[#0369A1] hover:text-[#075985] underline cursor-pointer whitespace-nowrap"
                >
                  Auto-fill credentials
                </button>
              </div>
              <div className="mt-1.5 font-mono-code text-[11px] text-[#3C556B] space-y-0.5">
                <div>
                  Email: <span className="text-[#0B1C2E] font-semibold">{DEFAULT_ADMIN_EMAIL}</span>
                </div>
                <div>
                  Password: <span className="text-[#0B1C2E] font-semibold">{DEFAULT_ADMIN_PASSWORD}</span>
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="mb-5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="admin-login-email" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                  Admin Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-[#5A7388] pointer-events-none" />
                  <input
                    id="admin-login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@nexgrid.com"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-login-password" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                  Admin Password
                </label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-[#5A7388] pointer-events-none" />
                  <input
                    id="admin-login-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs text-[#3C556B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-[#CBE0F0] accent-[#0369A1] h-3.5 w-3.5"
                  />
                  <span>Keep me signed in</span>
                </label>
                <span className="text-[11px] text-[#5A7388]">Local studio session</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isLoading ? (
                    <span>Authenticating...</span>
                  ) : (
                    <>
                      <span>Sign In to CMS Dashboard</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-6 pt-4 border-t border-[#D6E6F2] flex items-center justify-center gap-2 text-[11px] text-[#5A7388]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0369A1]" />
              <span>NexGrid Digital Studio Administration</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
