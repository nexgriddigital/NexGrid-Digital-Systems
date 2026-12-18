import React, { useEffect, useState } from 'react';
import { CheckCircle2, X, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface ToastProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  duration?: number;
  actionLabel?: string;
  actionUrl?: string;
}

/** Non-blocking notification toast styled in the crisp white & glacial-blue system. */
export const Toast: React.FC<ToastProps> = ({
  isOpen,
  onClose,
  title = 'Update Confirmed',
  message,
  duration = 5500,
  actionLabel,
  actionUrl,
}) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!isOpen) {
      setProgress(100);
      return;
    }

    setProgress(100);
    const startTime = Date.now();

    const dismissTimer = window.setTimeout(onClose, duration);
    const progressInterval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      setProgress(Math.max(0, 100 - (elapsed / duration) * 100));
    }, 50);

    return () => {
      window.clearTimeout(dismissTimer);
      window.clearInterval(progressInterval);
    };
  }, [isOpen, duration, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100%-2.5rem)] sm:w-full"
        >
          <div className="relative overflow-hidden rounded-xl border border-[#D6E6F2] bg-[#FFFFFF]/95 p-4 text-[#0B1C2E] shadow-xl shadow-sky-900/10 backdrop-blur-md">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF4FB] text-[#0369A1]">
                <CheckCircle2 className="h-4 w-4" />
              </div>

              <div className="flex-1 pr-2">
                <div className="text-xs font-semibold text-[#0B1C2E]">{title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#3C556B]">{message}</p>

                {actionUrl && (
                  <a
                    href={actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0369A1] hover:text-[#075985] underline underline-offset-2"
                  >
                    <span>{actionLabel || 'Open link'}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close notification"
                className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#5A7388] hover:bg-[#EAF4FB] hover:text-[#0B1C2E]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#EAF4FB]">
              <div
                className="h-full origin-left bg-linear-to-r from-[#0369A1] to-[#38BDF8]"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
