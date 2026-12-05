import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, AlertCircle, Bot, Key, ExternalLink, Sparkles, RefreshCw } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getTelegramConfig, saveTelegramConfig, testTelegramBot, autoDetectChatId, TelegramConfig } from '../services/telegramService';

interface TelegramSettingsModalProps {
  /** Controls settings dialog visibility. */
  isOpen: boolean;
  /** Closes the Telegram settings dialog. */
  onClose: () => void;
}

/** Studio owner settings dialog for configuring Telegram Bot token, Chat ID, and testing delivery. */
export const TelegramSettingsModal: React.FC<TelegramSettingsModalProps> = ({ isOpen, onClose }) => {
  const [config, setConfig] = useState<TelegramConfig>({
    botToken: '',
    chatId: '',
    telegramHandle: 'nexgriddigital',
  });
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectNotice, setDetectNotice] = useState<{ type: 'success' | 'error' | 'info'; text: string; link?: string; linkText?: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setConfig(getTelegramConfig());
      setTestResult(null);
      setSavedSuccess(false);
      setDetectNotice(null);
    }
  }, [isOpen]);

  const botIdFromToken = config.botToken.trim().split(':')[0];
  const isEnteringBotIdAsChatId = Boolean(botIdFromToken && config.chatId.trim() === botIdFromToken);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEnteringBotIdAsChatId) {
      setTestResult({
        success: false,
        message: 'Cannot save: Your Chat ID is currently set to your Bot ID. Telegram bots cannot message themselves.',
      });
      return;
    }
    saveTelegramConfig(config);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleAutoDetectChatId = async () => {
    if (!config.botToken.trim()) {
      setDetectNotice({
        type: 'error',
        text: 'Please enter your Telegram Bot Token first.',
      });
      return;
    }

    setIsDetecting(true);
    setDetectNotice(null);

    const res = await autoDetectChatId(config.botToken.trim());
    setIsDetecting(false);

    if (res.success && res.chatId) {
      setConfig((prev) => ({ ...prev, chatId: res.chatId! }));
      setDetectNotice({
        type: 'success',
        text: `Found your chat! Connected to ${res.senderName || 'user'} (Chat ID: ${res.chatId}).`,
      });
      setTestResult(null);
    } else {
      const botHandle = res.botUsername ? `@${res.botUsername}` : 'your bot';
      const botUrl = res.botUsername ? `https://t.me/${res.botUsername}` : undefined;
      setDetectNotice({
        type: 'info',
        text: res.error || `No messages received yet. Please open ${botHandle} in Telegram, send /start or "hello", then click Auto-Detect again!`,
        link: botUrl,
        linkText: botUrl ? `Open ${botHandle} on Telegram` : undefined,
      });
    }
  };

  const handleTest = async () => {
    if (!config.botToken.trim() || !config.chatId.trim()) {
      setTestResult({
        success: false,
        message: 'Please provide both a Telegram Bot Token and Chat ID to run the test.',
      });
      return;
    }

    if (isEnteringBotIdAsChatId) {
      setTestResult({
        success: false,
        message: `Forbidden: ${config.chatId} is the bot's own ID! A bot cannot send messages to itself. Use your personal user ID or click "Auto-Detect Chat ID".`,
      });
      return;
    }

    setIsTesting(true);
    setTestResult(null);
    const res = await testTelegramBot(config.botToken.trim(), config.chatId.trim());
    setIsTesting(false);
    if (res.success) {
      setTestResult({
        success: true,
        message: 'Test message delivered successfully to your Telegram chat!',
      });
    } else {
      setTestResult({
        success: false,
        message: res.error || 'Failed to deliver test message. Please verify your token and chat ID.',
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg rounded-2xl bg-[#23262B] border border-[#3A3E45] shadow-2xl p-6 sm:p-7 overflow-y-auto max-h-[92vh] text-[#F5F6F7]"
          >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-[#C8CCD1] hover:text-[#FFFFFF] hover:bg-[#3A3E45]/60 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="h-10 w-10 rounded-xl bg-[#141619] text-[#FFFFFF] flex items-center justify-center shrink-0 border border-[#3A3E45]">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
              Telegram Bot Notification Settings
            </h3>
            <p className="text-xs text-[#C8CCD1]">
              Receive live consultation requests &amp; quote summaries directly on Telegram
            </p>
          </div>
        </div>

        {/* Quick Instructions */}
        <div className="mb-5 p-3.5 rounded-xl bg-[#141619] border border-[#3A3E45] text-xs text-[#C8CCD1] space-y-2">
          <div className="font-semibold text-[#F5F6F7] flex items-center gap-1.5">
            <Key className="h-3.5 w-3.5 text-[#C8CCD1]" />
            <span>How to connect your Bot &amp; get your personal Chat ID:</span>
          </div>
          <ol className="list-decimal list-inside space-y-1.5 pl-1 text-[11px] text-[#C8CCD1]">
            <li>
              Open{' '}
              <a
                href="https://t.me/BotFather"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#FFFFFF] hover:underline inline-flex items-center gap-0.5"
              >
                @BotFather <ExternalLink className="h-2.5 w-2.5" />
              </a>{' '}
              to get your <strong className="text-[#F5F6F7]">Bot Token</strong>.
            </li>
            <li>
              Open your bot{' '}
              <a
                href="https://t.me/NexGridDigital_bot"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#FFFFFF] hover:underline inline-flex items-center gap-0.5"
              >
                @NexGridDigital_bot <ExternalLink className="h-2.5 w-2.5" />
              </a>{' '}
              and click <strong className="text-[#F5F6F7]">Start</strong> (or send &ldquo;hello&rdquo;).
            </li>
            <li>
              Click <strong className="text-[#F5F6F7]">&ldquo;Auto-Detect My Chat ID&rdquo;</strong> below, or message{' '}
              <a
                href="https://t.me/userinfobot"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#FFFFFF] hover:underline inline-flex items-center gap-0.5"
              >
                @userinfobot <ExternalLink className="h-2.5 w-2.5" />
              </a>{' '}
              to get your personal user ID.
            </li>
          </ol>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#F5F6F7] mb-1">
              Telegram Bot Token (from @BotFather)
            </label>
            <input
              type="text"
              placeholder="e.g. 1234567890:ABCdefGhIJKlmNoPQRsTUVwxyZ"
              value={config.botToken}
              onChange={(e) => {
                setConfig({ ...config, botToken: e.target.value });
                setDetectNotice(null);
              }}
              className="w-full px-3.5 py-2.5 text-xs font-mono-code rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] placeholder:text-[#7E848D] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#F5F6F7]">
                Your Personal Telegram Chat ID
              </label>
              <button
                type="button"
                onClick={handleAutoDetectChatId}
                disabled={isDetecting || !config.botToken.trim()}
                className="text-[11px] font-semibold text-[#FFFFFF] hover:text-[#C8CCD1] disabled:text-[#7E848D] flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <Sparkles className={`h-3 w-3 ${isDetecting ? 'animate-spin' : ''}`} />
                <span>{isDetecting ? 'Detecting...' : 'Auto-Detect My Chat ID'}</span>
              </button>
            </div>
            <input
              type="text"
              placeholder="e.g. 987654321 (Your personal user ID, NOT the bot's ID)"
              value={config.chatId}
              onChange={(e) => {
                setConfig({ ...config, chatId: e.target.value });
                setDetectNotice(null);
                setTestResult(null);
              }}
              className={`w-full px-3.5 py-2.5 text-xs font-mono-code rounded-lg border bg-[#141619] text-[#F5F6F7] placeholder:text-[#7E848D] focus:outline-none focus:ring-2 ${
                isEnteringBotIdAsChatId
                  ? 'border-rose-400 focus:ring-rose-400'
                  : 'border-[#3A3E45] focus:ring-[#C8CCD1]/50'
              }`}
            />

            {/* Warning if user typed bot ID */}
            {isEnteringBotIdAsChatId && (
              <div className="mt-1.5 p-2 rounded-md bg-rose-950/50 border border-rose-500/40 text-[11px] text-rose-200 leading-tight">
                <strong>That is your Bot&apos;s ID ({botIdFromToken})!</strong> A bot cannot send messages to itself. You must enter your <strong>personal</strong> Telegram Chat ID so the bot can message you. Click <em>&ldquo;Auto-Detect My Chat ID&rdquo;</em> above or message <a href="https://t.me/userinfobot" target="_blank" rel="noreferrer" className="underline font-bold">@userinfobot</a>.
              </div>
            )}

            {/* Auto-detect notification message */}
            {detectNotice && (
              <div
                className={`mt-1.5 p-2.5 rounded-md text-[11px] leading-relaxed flex items-start gap-1.5 ${
                  detectNotice.type === 'success'
                    ? 'bg-emerald-950/40 text-emerald-200 border border-emerald-500/40'
                    : detectNotice.type === 'error'
                    ? 'bg-rose-950/40 text-rose-200 border border-rose-500/40'
                    : 'bg-[#141619] text-[#F5F6F7] border border-[#3A3E45]'
                }`}
              >
                {detectNotice.type === 'success' ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                ) : detectNotice.type === 'error' ? (
                  <AlertCircle className="h-3.5 w-3.5 text-rose-400 shrink-0 mt-0.5" />
                ) : (
                  <RefreshCw className="h-3.5 w-3.5 text-[#C8CCD1] shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <span>{detectNotice.text}</span>
                  {detectNotice.link && (
                    <div className="mt-1">
                      <a
                        href={detectNotice.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#FFFFFF] hover:underline"
                      >
                        {detectNotice.linkText || 'Open in Telegram'} <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#F5F6F7] mb-1">
              Direct Telegram Username / Handle (fallback link)
            </label>
            <input
              type="text"
              placeholder="e.g. nexgriddigital"
              value={config.telegramHandle}
              onChange={(e) => setConfig({ ...config, telegramHandle: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] placeholder:text-[#7E848D] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
            />
            <div className="text-[10px] text-[#9BA1A8] mt-1">
              Used to open direct Telegram chat if bot token is not available.
            </div>
          </div>

          {/* Test Feedback */}
          {testResult && (
            <div
              className={`p-3 rounded-lg text-xs flex items-start gap-2 ${
                testResult.success
                  ? 'bg-emerald-950/40 text-emerald-200 border border-emerald-500/40'
                  : 'bg-rose-950/40 text-rose-200 border border-rose-500/40'
              }`}
            >
              {testResult.success ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          {savedSuccess && (
            <div className="p-2.5 rounded-lg bg-emerald-950/40 text-emerald-200 border border-emerald-500/40 text-xs flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Settings saved! Your bot is ready to receive consultations.</span>
            </div>
          )}

          {/* Action buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleTest}
              disabled={isTesting || !config.botToken.trim() || !config.chatId.trim() || isEnteringBotIdAsChatId}
              className="px-3.5 py-2 text-xs font-semibold text-[#F5F6F7] bg-[#141619] border border-[#3A3E45] hover:border-[#C8CCD1] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{isTesting ? 'Testing...' : 'Send Test Notification'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 text-xs font-medium text-[#C8CCD1] hover:text-[#FFFFFF] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isEnteringBotIdAsChatId}
                className="px-4 py-2 text-xs font-bold text-[#141619] bg-[#FFFFFF] hover:bg-[#F5F6F7] rounded-lg transition-colors cursor-pointer shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Settings
              </button>
            </div>
          </div>
        </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
