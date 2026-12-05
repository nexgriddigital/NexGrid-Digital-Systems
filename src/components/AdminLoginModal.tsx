import React, { useState } from 'react';
import {
  Lock,
  Mail,
  KeyRound,
  ArrowRight,
  ShieldCheck,
  X,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  loginAdmin,
  DEFAULT_ADMIN_EMAIL,
  DEFAULT_ADMIN_PASSWORD,
  getStoredCredentials,
  AdminUser,
} from '../services/authService';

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
    }, 350);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-login-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md rounded-2xl bg-[#23262B] border border-[#3A3E45] shadow-2xl p-6 sm:p-8 text-[#F5F6F7]"
          >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-[#C8CCD1] hover:text-[#FFFFFF] hover:bg-[#3A3E45]/60 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-11 w-11 rounded-xl bg-[#141619] border border-[#3A3E45] text-[#FFFFFF] flex items-center justify-center">
            <Lock className="h-5 w-5 text-[#C8CCD1]" />
          </div>
          <div>
            <h3 id="admin-login-title" className="font-display text-xl font-bold text-[#FFFFFF]">
              NexGrid Admin Login
            </h3>
            <p className="text-xs text-[#C8CCD1]">
              Access the Easy Content Editor (CMS) &amp; Leads
            </p>
          </div>
        </div>

        {/* Quick Demo Credentials helper card */}
        <div className="mb-6 p-3.5 rounded-xl bg-[#141619] border border-[#3A3E45] text-xs">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5 font-bold text-[#F5F6F7]">
              <Sparkles className="h-3.5 w-3.5 text-[#C8CCD1]" />
              <span>Studio Quick-Access:</span>
            </div>
            <button
              type="button"
              onClick={handleQuickDemoFill}
              className="text-[11px] font-bold text-[#FFFFFF] hover:text-[#C8CCD1] underline cursor-pointer"
            >
              Auto-fill credentials
            </button>
          </div>
          <div className="mt-1.5 font-mono-code text-[11px] text-[#C8CCD1] space-y-0.5">
            <div>Email: <span className="text-[#FFFFFF] font-semibold">{DEFAULT_ADMIN_EMAIL}</span></div>
            <div>Password: <span className="text-[#FFFFFF] font-semibold">{DEFAULT_ADMIN_PASSWORD}</span></div>
          </div>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="mb-5 p-3 rounded-lg bg-rose-950/50 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
              Admin Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-[#9BA1A8]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@nexgrid.com"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] placeholder:text-[#7E848D] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
              Admin Password
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-[#9BA1A8]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] placeholder:text-[#7E848D] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs text-[#C8CCD1] cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[#3A3E45] bg-[#141619] accent-[#FFFFFF] h-3.5 w-3.5"
              />
              <span>Keep me signed in</span>
            </label>
            <span className="text-[11px] text-[#9BA1A8]">Encrypted session</span>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-lg bg-[#FFFFFF] text-[#141619] text-xs font-bold hover:bg-[#F5F6F7] transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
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

        <div className="mt-6 pt-4 border-t border-[#3A3E45] flex items-center justify-center gap-2 text-[11px] text-[#C8CCD1]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#FFFFFF]" />
          <span>Role-Based Access Control · NexGrid Studio Security</span>
        </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
