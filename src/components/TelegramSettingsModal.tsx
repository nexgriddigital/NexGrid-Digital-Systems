import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, AlertCircle, Bot, Key, ExternalLink, RefreshCw, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  getTelegramConfig,
  saveTelegramConfig,
  testTelegramBot,
  autoDetectChatId,
  TelegramConfig,
} from '../services/telegramService';
import { useEscapeKey } from '../hooks/useEscapeKey';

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
  const [detectNotice, setDetectNotice] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
    link?: string;
    linkText?: string;
  } | null>(null);

  useEscapeKey(isOpen, onClose);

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
        message: 'Cannot save: Your Chat ID matches your Bot ID. Telegram bots cannot message themselves.',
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
        text: `Connected to ${res.senderName || 'user'} (Chat ID: ${res.chatId}).`,
      });
      setTestResult(null);
    } else {
      const botHandle = res.botUsername ? `@${res.botUsername}` : 'your bot';
      const botUrl = res.botUsername ? `https://t.me/${res.botUsername}` : undefined;
      setDetectNotice({
        type: 'info',
        text:
          res.error ||
          `No messages received yet. Open ${botHandle} in Telegram, send /start or "hello", then click Auto-Detect again.`,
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
        message: `Forbidden: ${config.chatId} is the bot's own ID. Use your personal user ID or click "Auto-Detect Chat ID".`,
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
        message: 'Test message delivered successfully to your Telegram chat.',
      });
    } else {
      setTestResult({
        success: false,
        message: res.error || 'Failed to deliver test message. Verify your token and chat ID.',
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
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1C2E]/45 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="telegram-settings-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-[#FFFFFF] border border-[#D6E6F2] shadow-2xl p-6 sm:p-7 overflow-y-auto max-h-[92vh] text-[#0B1C2E]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Telegram settings dialog"
              className="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-[#5A7388] hover:text-[#0B1C2E] hover:bg-[#EAF4FB] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-xl bg-[#EAF4FB] text-[#0369A1] flex items-center justify-center shrink-0 border border-[#CBE0F0]">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 id="telegram-settings-title" className="font-display text-lg font-bold text-[#0B1C2E]">
                  Telegram Bot Notification Settings
                </h3>
                <p className="text-xs text-[#3C556B]">
                  Receive live consultation requests &amp; quote summaries directly on Telegram
                </p>
              </div>
            </div>

            <div className="mb-5 p-3.5 rounded-xl bg-[#F4F9FD] border border-[#D6E6F2] text-xs text-[#3C556B] space-y-2">
              <div className="font-semibold text-[#0B1C2E] flex items-center gap-1.5">
                <Key className="h-3.5 w-3.5 text-[#0369A1]" />
                <span>How to connect your Bot &amp; get your personal Chat ID:</span>
              </div>
              <ol className="list-decimal list-inside space-y-1.5 pl-1 text-[11px] text-[#3C556B]">
                <li>
                  Open{' '}
                  <a
                    href="https://t.me/BotFather"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#0369A1] hover:underline inline-flex items-center gap-0.5"
                  >
                    @BotFather <ExternalLink className="h-2.5 w-2.5" />
                  </a>{' '}
                  to create or copy your <strong className="text-[#0B1C2E]">Bot Token</strong>.
                </li>
                <li>
                  Open your bot{' '}
                  <a
                    href="https://t.me/NexGridDigital_bot"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#0369A1] hover:underline inline-flex items-center gap-0.5"
                  >
                    @NexGridDigital_bot <ExternalLink className="h-2.5 w-2.5" />
                  </a>{' '}
                  and send <strong className="text-[#0B1C2E]">Start</strong> or &ldquo;hello&rdquo;.
                </li>
                <li>
                  Click <strong className="text-[#0B1C2E]">&ldquo;Auto-Detect My Chat ID&rdquo;</strong> below, or message{' '}
                  <a
                    href="https://t.me/userinfobot"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#0369A1] hover:underline inline-flex items-center gap-0.5"
                  >
                    @userinfobot <ExternalLink className="h-2.5 w-2.5" />
                  </a>{' '}
                  for your personal user ID.
                </li>
              </ol>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label htmlFor="tg-bot-token" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                  Telegram Bot Token (from @BotFather)
                </label>
                <input
                  id="tg-bot-token"
                  type="text"
                  placeholder="e.g. 1234567890:ABCdefGhIJKlmNoPQRsTUVwxyZ"
                  value={config.botToken}
                  onChange={(e) => {
                    setConfig({ ...config, botToken: e.target.value });
                    setDetectNotice(null);
                  }}
                  className="w-full px-3.5 py-2.5 text-xs font-mono-code rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label htmlFor="tg-chat-id" className="text-xs font-semibold text-[#0B1C2E]">
                    Your Personal Telegram Chat ID
                  </label>
                  <button
                    type="button"
                    onClick={handleAutoDetectChatId}
                    disabled={isDetecting || !config.botToken.trim()}
                    className="text-[11px] font-semibold text-[#0369A1] hover:text-[#075985] disabled:text-[#5A7388] flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    {isDetecting ? (
                      <RefreshCw className="h-3 w-3 animate-spin" />
                    ) : (
                      <Search className="h-3 w-3" />
                    )}
                    <span>{isDetecting ? 'Detecting...' : 'Auto-Detect My Chat ID'}</span>
                  </button>
                </div>
                <input
                  id="tg-chat-id"
                  type="text"
                  placeholder="e.g. 987654321 (Your personal user ID, NOT the bot's ID)"
                  value={config.chatId}
                  onChange={(e) => {
                    setConfig({ ...config, chatId: e.target.value });
                    setDetectNotice(null);
                    setTestResult(null);
                  }}
                  className={`w-full px-3.5 py-2.5 text-xs font-mono-code rounded-lg border bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 ${
                    isEnteringBotIdAsChatId
                      ? 'border-rose-500 focus:ring-rose-300'
                      : 'border-[#CBE0F0] focus:ring-[#0284C7]/40 focus:border-[#0369A1]'
                  }`}
                />

                {isEnteringBotIdAsChatId && (
                  <div className="mt-1.5 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-[11px] text-rose-700 leading-tight">
                    <strong>That is your Bot&apos;s ID ({botIdFromToken}).</strong> A bot cannot message itself. Enter your personal Chat ID or click <em>Auto-Detect My Chat ID</em> above.
                  </div>
                )}

                {detectNotice && (
                  <div
                    className={`mt-1.5 p-2.5 rounded-lg text-[11px] leading-relaxed flex items-start gap-1.5 ${
                      detectNotice.type === 'success'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : detectNotice.type === 'error'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-[#EAF4FB] text-[#0B1C2E] border border-[#CBE0F0]'
                    }`}
                  >
                    {detectNotice.type === 'success' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : detectNotice.type === 'error' ? (
                      <AlertCircle className="h-3.5 w-3.5 text-rose-600 shrink-0 mt-0.5" />
                    ) : (
                      <RefreshCw className="h-3.5 w-3.5 text-[#0369A1] shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <span>{detectNotice.text}</span>
                      {detectNotice.link && (
                        <div className="mt-1">
                          <a
                            href={detectNotice.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#0369A1] hover:underline"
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
                <label htmlFor="tg-handle" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                  Direct Telegram Username / Handle (fallback link)
                </label>
                <input
                  id="tg-handle"
                  type="text"
                  placeholder="e.g. nexgriddigital"
                  value={config.telegramHandle}
                  onChange={(e) => setConfig({ ...config, telegramHandle: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                />
                <div className="text-[11px] text-[#5A7388] mt-1">
                  Used to open direct Telegram chat if no bot token is configured.
                </div>
              </div>

              {testResult && (
                <div
                  className={`p-3 rounded-lg text-xs flex items-start gap-2 ${
                    testResult.success
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {testResult.success ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{testResult.message}</span>
                </div>
              )}

              {savedSuccess && (
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Settings saved. Your bot is ready to receive consultations.</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleTest}
                  disabled={isTesting || !config.botToken.trim() || !config.chatId.trim() || isEnteringBotIdAsChatId}
                  className="px-3.5 py-2 text-xs font-semibold text-[#0B1C2E] bg-[#F4F9FD] border border-[#CBE0F0] hover:border-[#0369A1] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{isTesting ? 'Testing...' : 'Send Test Notification'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3.5 py-2 text-xs font-medium text-[#3C556B] hover:text-[#0B1C2E] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isEnteringBotIdAsChatId}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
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
