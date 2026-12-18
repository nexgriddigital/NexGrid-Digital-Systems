import React, { useState, useEffect } from 'react';
import {
  X,
  Sliders,
  FileText,
  Image as ImageIcon,
  Users,
  KeyRound,
  Save,
  RotateCcw,
  CheckCircle2,
  Trash2,
  Plus,
  LogOut,
  Phone,
  Mail,
} from 'lucide-react';
import { AdminUser, logoutAdmin, updateAdminCredentials } from '../services/authService';
import { BRAND_LOGO_PATH, STUDIO_MEDIA_ASSETS } from '../data/agencyData';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { AdminTabId } from '../types';
import {
  CMSContent,
  CMSArticle,
  ClientLead,
  getCMSContent,
  saveCMSContent,
  resetCMSContent,
  getClientLeads,
  updateLeadStatus,
  deleteClientLead,
} from '../services/cmsService';
import { Toast } from './Toast';

interface AdminCMSModalProps {
  /** Controls CMS dashboard visibility. */
  isOpen: boolean;
  /** Closes the CMS dashboard. */
  onClose: () => void;
  /** Authenticated administrator profile. */
  user: AdminUser;
  /** Callback fired after signing out. */
  onLogout: () => void;
}

const CMS_TABS: {
  id: AdminTabId;
  labelPrefix: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'copy', labelPrefix: '1. Live Copy & Hero', icon: Sliders },
  { id: 'blog', labelPrefix: '2. Blog & Articles', icon: FileText },
  { id: 'media', labelPrefix: '3. Media Gallery', icon: ImageIcon },
  { id: 'leads', labelPrefix: '4. Client Inquiries', icon: Users },
  { id: 'security', labelPrefix: '5. Security & Access', icon: KeyRound },
];

/** Full-screen studio CMS dashboard for live copy edits, blog publishing, media overview, and lead triage. */
export const AdminCMSModal: React.FC<AdminCMSModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTabId>('copy');
  const [content, setContent] = useState<CMSContent>(getCMSContent);
  const [leads, setLeads] = useState<ClientLead[]>(getClientLeads);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('CMS changes saved and applied live.');
  const [brokenMedia, setBrokenMedia] = useState<Record<string, boolean>>({});

  const [isEditingArticle, setIsEditingArticle] = useState(false);
  const [editingArticleData, setEditingArticleData] = useState<Partial<CMSArticle>>({
    title: '',
    category: 'Industry Insights',
    excerpt: '',
    content: '',
    author: 'NexGrid Editorial',
    status: 'published',
    readTime: '3 min read',
  });

  const [newAdminEmail, setNewAdminEmail] = useState(user.email);
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [securityMessage, setSecurityMessage] = useState<string | null>(null);

  useEscapeKey(isOpen, () => {
    if (isEditingArticle) {
      setIsEditingArticle(false);
    } else {
      onClose();
    }
  });

  useEffect(() => {
    if (isOpen) {
      setContent(getCMSContent());
      setLeads(getClientLeads());
      setNewAdminEmail(user.email);
    }
  }, [isOpen, user.email]);

  useEffect(() => {
    const handleLeadsUpdate = (e: CustomEvent<ClientLead[]>) => {
      if (e.detail) {
        setLeads(e.detail);
      } else {
        setLeads(getClientLeads());
      }
    };
    window.addEventListener('nexgrid_leads_update', handleLeadsUpdate as EventListener);
    return () => {
      window.removeEventListener('nexgrid_leads_update', handleLeadsUpdate as EventListener);
    };
  }, []);

  if (!isOpen) return null;

  const handleSaveContent = () => {
    saveCMSContent(content);
    setToastMessage('Website copy and contact details updated live across the site.');
    setShowToast(true);
  };

  const handleResetContent = () => {
    const reset = resetCMSContent();
    setContent(reset);
    setToastMessage('Content reset to studio defaults.');
    setShowToast(true);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticleData.title?.trim()) return;

    let updatedArticles = [...content.articles];
    if (editingArticleData.id) {
      updatedArticles = updatedArticles.map((art) =>
        art.id === editingArticleData.id
          ? ({ ...art, ...editingArticleData } as CMSArticle)
          : art
      );
    } else {
      const newArticle: CMSArticle = {
        id: `art-${Date.now()}`,
        title: editingArticleData.title || 'Untitled Article',
        slug: (editingArticleData.title || 'untitled').toLowerCase().replace(/\s+/g, '-'),
        excerpt: editingArticleData.excerpt || 'Brief summary of this article.',
        content: editingArticleData.content || 'Article body content...',
        author: editingArticleData.author || 'NexGrid Team',
        category: editingArticleData.category || 'General',
        publishedDate: new Date().toISOString().split('T')[0],
        readTime: editingArticleData.readTime || '4 min read',
        status: editingArticleData.status || 'published',
        views: 0,
      };
      updatedArticles = [newArticle, ...updatedArticles];
    }

    const updatedContent = { ...content, articles: updatedArticles };
    setContent(updatedContent);
    saveCMSContent(updatedContent);
    setIsEditingArticle(false);
    setToastMessage('Article saved and updated in the CMS.');
    setShowToast(true);
  };

  const handleDeleteArticle = (id: string) => {
    const updatedArticles = content.articles.filter((a) => a.id !== id);
    const updatedContent = { ...content, articles: updatedArticles };
    setContent(updatedContent);
    saveCMSContent(updatedContent);
    setToastMessage('Article deleted.');
    setShowToast(true);
  };

  const handleToggleArticleStatus = (id: string) => {
    const updatedArticles = content.articles.map((a) => {
      if (a.id === id) {
        return {
          ...a,
          status: (a.status === 'published' ? 'draft' : 'published') as 'published' | 'draft',
        };
      }
      return a;
    });
    const updatedContent = { ...content, articles: updatedArticles };
    setContent(updatedContent);
    saveCMSContent(updatedContent);
  };

  const handleUpdateSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminPassword || newAdminPassword.length < 6) {
      setSecurityMessage('Password must be at least 6 characters.');
      return;
    }
    const res = updateAdminCredentials(newAdminEmail, newAdminPassword);
    if (res.success) {
      setSecurityMessage('Credentials updated successfully. Use them on your next sign-in.');
      setNewAdminPassword('');
    } else {
      setSecurityMessage(res.error || 'Failed to update credentials.');
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#0B1C2E]/45 backdrop-blur-xs"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cms-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl h-[92vh] rounded-2xl bg-[#F4F9FD] border border-[#D6E6F2] shadow-2xl flex flex-col overflow-hidden text-[#0B1C2E]"
      >
        {/* Top Header Bar */}
        <div className="bg-[#FFFFFF] px-5 sm:px-6 py-4 flex items-center justify-between border-b border-[#D6E6F2] shrink-0">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_LOGO_PATH}
              alt="NexGrid Digital logo"
              className="logo-blend h-9 w-9 object-contain shrink-0"
            />
            <div>
              <h3 id="cms-modal-title" className="font-display text-base sm:text-lg font-bold text-[#0B1C2E]">
                NexGrid Content Editor
              </h3>
              <p className="text-[11px] text-[#5A7388]">
                Manage live copy, blog articles, studio media, and incoming inquiries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden sm:inline-block text-xs text-[#3C556B] bg-[#F4F9FD] px-3 py-1.5 rounded-lg border border-[#D6E6F2] truncate max-w-[180px]">
              {user.email}
            </span>

            <button
              type="button"
              onClick={() => {
                logoutAdmin();
                onLogout();
              }}
              title="Log Out"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-[#3C556B] text-xs font-semibold transition-colors cursor-pointer border border-[#D6E6F2] whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CMS dashboard"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-[#5A7388] hover:text-[#0B1C2E] hover:bg-[#EAF4FB] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="bg-[#FFFFFF] border-b border-[#D6E6F2] px-4 sm:px-6 flex items-center justify-between overflow-x-auto shrink-0">
          <div className="flex items-center gap-1 sm:gap-1.5 py-2">
            {CMS_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const label =
                tab.id === 'blog'
                  ? `${tab.labelPrefix} (${content.articles.length})`
                  : tab.id === 'leads'
                  ? `${tab.labelPrefix} (${leads.length})`
                  : tab.labelPrefix;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0369A1] text-white'
                      : 'text-[#3C556B] hover:text-[#0B1C2E] hover:bg-[#EAF4FB]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Body Container */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 bg-[#F4F9FD]">
          {/* TAB 1: LIVE COPY & HERO */}
          {activeTab === 'copy' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="p-4 sm:p-5 rounded-xl border border-[#D6E6F2] bg-[#FFFFFF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-xs text-[#0B1C2E]">Real-Time Website Updates</div>
                  <p className="text-xs text-[#3C556B] mt-0.5">
                    Changes saved here immediately update the hero, contact section, footer, and announcement bar.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveContent}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>

              <div className="bg-[#FFFFFF] p-6 rounded-xl border border-[#D6E6F2] space-y-5">
                <h4 className="font-display text-base font-bold text-[#0B1C2E] border-b border-[#D6E6F2] pb-3">
                  Homepage Hero Section
                </h4>

                <div>
                  <label htmlFor="cms-announcement" className="block text-xs font-semibold text-[#0B1C2E] mb-1.5">
                    Announcement Banner (Top of Page)
                  </label>
                  <label className="flex items-center gap-2 text-xs text-[#3C556B] cursor-pointer mb-2">
                    <input
                      type="checkbox"
                      checked={content.announcementActive}
                      onChange={(e) =>
                        setContent({ ...content, announcementActive: e.target.checked })
                      }
                      className="rounded border-[#CBE0F0] accent-[#0369A1] h-4 w-4"
                    />
                    <span>Show top announcement bar</span>
                  </label>
                  <input
                    id="cms-announcement"
                    type="text"
                    value={content.announcementText}
                    onChange={(e) => setContent({ ...content, announcementText: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                  />
                </div>

                <div>
                  <label htmlFor="cms-hero-headline" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                    Main Hero Headline
                  </label>
                  <input
                    id="cms-hero-headline"
                    type="text"
                    value={content.heroHeadline}
                    onChange={(e) => setContent({ ...content, heroHeadline: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                  />
                  <div className="text-[11px] text-[#5A7388] mt-1">
                    Keep under 60 characters for crisp balance and SEO presentation.
                  </div>
                </div>

                <div>
                  <label htmlFor="cms-hero-subtitle" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                    Hero Subtitle / Value Proposition
                  </label>
                  <textarea
                    id="cms-hero-subtitle"
                    rows={3}
                    value={content.heroSubtitle}
                    onChange={(e) => setContent({ ...content, heroSubtitle: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                  />
                </div>

                <div>
                  <label htmlFor="cms-cta-label" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                    Primary CTA Button Text
                  </label>
                  <input
                    id="cms-cta-label"
                    type="text"
                    value={content.ctaButtonText}
                    onChange={(e) => setContent({ ...content, ctaButtonText: e.target.value })}
                    className="w-full sm:w-1/2 px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                  />
                </div>
              </div>

              <div className="bg-[#FFFFFF] p-6 rounded-xl border border-[#D6E6F2] space-y-4">
                <h4 className="font-display text-base font-bold text-[#0B1C2E] border-b border-[#D6E6F2] pb-3">
                  Studio Contact Details
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cms-email" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                      Official Contact Email
                    </label>
                    <input
                      id="cms-email"
                      type="email"
                      value={content.agencyEmail}
                      onChange={(e) => setContent({ ...content, agencyEmail: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-phone" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                      Direct WhatsApp / Phone
                    </label>
                    <input
                      id="cms-phone"
                      type="text"
                      value={content.agencyPhone}
                      onChange={(e) => setContent({ ...content, agencyPhone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-location" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                      Operating Location
                    </label>
                    <input
                      id="cms-location"
                      type="text"
                      value={content.agencyLocation}
                      onChange={(e) => setContent({ ...content, agencyLocation: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-turnaround" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                      Response Guarantee
                    </label>
                    <input
                      id="cms-turnaround"
                      type="text"
                      value={content.turnaroundTime}
                      onChange={(e) => setContent({ ...content, turnaroundTime: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleResetContent}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5A7388] hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset to Studio Defaults</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveContent}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  <span>Apply &amp; Save Changes</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: BLOG & ARTICLES */}
          {activeTab === 'blog' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-lg font-bold text-[#0B1C2E]">
                    Blog Articles &amp; Insights
                  </h4>
                  <p className="text-xs text-[#3C556B]">
                    Draft, edit, and publish articles directly from your studio editor.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingArticleData({
                      title: '',
                      category: 'SEO & Performance',
                      excerpt: '',
                      content: '',
                      author: 'NexGrid Team',
                      status: 'published',
                      readTime: '4 min read',
                    });
                    setIsEditingArticle(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="h-4 w-4" />
                  <span>Write New Article</span>
                </button>
              </div>

              <div className="space-y-3">
                {content.articles.map((art) => (
                  <div
                    key={art.id}
                    className="p-5 rounded-xl border border-[#D6E6F2] bg-[#FFFFFF] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1 pr-2">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#5A7388]">
                        <span className="font-semibold uppercase tracking-wider text-[#0369A1]">
                          {art.category}
                        </span>
                        <span aria-hidden="true" className="text-[#CBE0F0]">·</span>
                        <span
                          className={`font-semibold ${
                            art.status === 'published' ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {art.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                        <span aria-hidden="true" className="text-[#CBE0F0]">·</span>
                        <span className="tabular-nums">
                          {art.publishedDate} · {art.readTime}
                        </span>
                      </div>
                      <h5 className="font-display text-base font-bold text-[#0B1C2E]">{art.title}</h5>
                      <p className="text-xs text-[#3C556B] line-clamp-2">{art.excerpt}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 border-t border-[#D6E6F2] sm:border-t-0 pt-3 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => handleToggleArticleStatus(art.id)}
                        className="px-2.5 py-1.5 rounded-lg border border-[#CBE0F0] bg-[#F4F9FD] text-xs font-medium text-[#3C556B] hover:text-[#0B1C2E] hover:border-[#0369A1] cursor-pointer whitespace-nowrap"
                      >
                        {art.status === 'published' ? 'Switch to Draft' : 'Publish'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingArticleData(art);
                          setIsEditingArticle(true);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold cursor-pointer"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(art.id)}
                        aria-label={`Delete ${art.title}`}
                        className="p-1.5 rounded-lg text-[#5A7388] hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: MEDIA GALLERY */}
          {activeTab === 'media' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div>
                <h4 className="font-display text-lg font-bold text-[#0B1C2E]">
                  Studio Showcase Media Library
                </h4>
                <p className="text-xs text-[#3C556B]">
                  Bundled local photography currently powering your case studies and featured articles.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STUDIO_MEDIA_ASSETS.map((item) => {
                  const hasFailed = brokenMedia[item.title];
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#D6E6F2] bg-[#FFFFFF] overflow-hidden"
                    >
                      <div className="aspect-[4/3] w-full bg-[#EAF4FB] overflow-hidden">
                        {hasFailed ? (
                          <div className="h-full w-full flex items-center justify-center text-xs font-medium text-[#5A7388]">
                            {item.title}
                          </div>
                        ) : (
                          <img
                            src={item.url}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenMedia((prev) => ({ ...prev, [item.title]: true }))
                            }
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="p-3.5 flex items-center justify-between gap-2">
                        <div className="text-xs font-semibold text-[#0B1C2E] truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] font-mono-code text-[#5A7388] shrink-0 tabular-nums">
                          {item.size} · {item.type}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-6 rounded-xl border border-dashed border-[#CBE0F0] bg-[#FFFFFF] text-center space-y-2">
                <ImageIcon className="h-7 w-7 text-[#0369A1] mx-auto" />
                <div className="text-xs font-semibold text-[#0B1C2E]">
                  Local asset optimization active
                </div>
                <div className="text-[11px] text-[#5A7388] max-w-md mx-auto">
                  All showcase imagery is bundled locally in your build for instant loading and zero third-party hotlink failures.
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CLIENT INQUIRIES & LEADS */}
          {activeTab === 'leads' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-lg font-bold text-[#0B1C2E]">
                    Incoming Client Leads &amp; Estimates
                  </h4>
                  <p className="text-xs text-[#3C556B]">
                    Inquiries captured from your contact form and consultation quote modal.
                  </p>
                </div>
                <span className="text-xs font-semibold font-mono-code text-[#0369A1] tabular-nums shrink-0">
                  {leads.length} Total
                </span>
              </div>

              {leads.length === 0 ? (
                <div className="p-8 text-center bg-[#FFFFFF] rounded-xl border border-[#D6E6F2] text-xs text-[#3C556B]">
                  No inquiries received yet. Submit the contact form or consultation modal to see leads appear here immediately.
                </div>
              ) : (
                <div className="space-y-3">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-5 rounded-xl border border-[#D6E6F2] bg-[#FFFFFF] space-y-3.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D6E6F2] pb-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-sm text-[#0B1C2E]">{lead.name}</span>
                            {lead.company && (
                              <span className="text-xs text-[#5A7388]">({lead.company})</span>
                            )}
                            <span className="text-[10px] font-semibold font-mono-code uppercase text-[#0369A1]">
                              · {lead.status.replace('_', ' ')}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-[#3C556B] mt-1">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3 text-[#5A7388]" />
                              <a href={`mailto:${lead.email}`} className="text-[#0369A1] hover:underline">
                                {lead.email}
                              </a>
                            </span>
                            {lead.phone && (
                              <span className="flex items-center gap-1 tabular-nums">
                                <Phone className="h-3 w-3 text-[#5A7388]" />
                                {lead.phone}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="text-[11px] text-[#5A7388] tabular-nums">{lead.dateReceived}</div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div>
                          <span className="text-[#5A7388] block text-[11px]">Project Type</span>
                          <span className="font-semibold text-[#0B1C2E]">{lead.projectType}</span>
                        </div>
                        <div>
                          <span className="text-[#5A7388] block text-[11px]">Budget</span>
                          <span className="font-semibold text-[#0B1C2E] font-mono-code tabular-nums">
                            {lead.estimatedBudget}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#5A7388] block text-[11px]">Timeline</span>
                          <span className="font-semibold text-[#0B1C2E]">{lead.targetTimeline}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#EAF4FB] text-xs text-[#3C556B]">
                        <span className="font-semibold text-[#0B1C2E] block mb-0.5">Requirements:</span>
                        {lead.notes}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2">
                          <label htmlFor={`lead-status-${lead.id}`} className="text-[11px] text-[#5A7388]">
                            Status:
                          </label>
                          <select
                            id={`lead-status-${lead.id}`}
                            value={lead.status}
                            onChange={(e) => {
                              updateLeadStatus(lead.id, e.target.value as ClientLead['status']);
                              setLeads(getClientLeads());
                            }}
                            className="text-xs font-medium px-2.5 py-1 rounded-lg border border-[#CBE0F0] bg-[#F4F9FD] text-[#0B1C2E] focus:outline-none focus:border-[#0369A1]"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="in_progress">In Progress</option>
                            <option value="closed">Closed</option>
                          </select>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            deleteClientLead(lead.id);
                            setLeads(getClientLeads());
                            setToastMessage('Lead record deleted.');
                            setShowToast(true);
                          }}
                          className="text-xs font-medium text-[#5A7388] hover:text-rose-600 transition-colors cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SECURITY & ACCESS */}
          {activeTab === 'security' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div>
                <h4 className="font-display text-lg font-bold text-[#0B1C2E]">
                  Admin Credentials &amp; Access Control
                </h4>
                <p className="text-xs text-[#3C556B]">
                  Update your local studio sign-in email and password.
                </p>
              </div>

              {securityMessage && (
                <div className="p-3.5 rounded-lg bg-[#EAF4FB] border border-[#CBE0F0] text-xs text-[#0B1C2E] flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#0369A1]" />
                  <span>{securityMessage}</span>
                </div>
              )}

              <form onSubmit={handleUpdateSecurity} className="bg-[#FFFFFF] p-6 rounded-xl border border-[#D6E6F2] space-y-4">
                <div>
                  <label htmlFor="cms-admin-email" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                    Administrator Email
                  </label>
                  <input
                    id="cms-admin-email"
                    type="email"
                    required
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                  />
                </div>

                <div>
                  <label htmlFor="cms-admin-password" className="block text-xs font-semibold text-[#0B1C2E] mb-1">
                    Set New Password
                  </label>
                  <input
                    id="cms-admin-password"
                    type="password"
                    placeholder="Enter at least 6 characters"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] placeholder:text-[#5A7388] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Update Admin Credentials
                  </button>
                </div>
              </form>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D6E6F2] text-xs text-[#3C556B] space-y-1">
                <div className="font-semibold text-[#0B1C2E]">Current Session</div>
                <div>
                  User: {user.name} ({user.email})
                </div>
                <div>Role: {user.role}</div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className="bg-[#FFFFFF] border-t border-[#D6E6F2] px-6 py-3 flex items-center justify-between text-xs text-[#5A7388] shrink-0">
          <span className="font-medium text-[#0B1C2E]">NexGrid Content Editor</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#F4F9FD] border border-[#CBE0F0] hover:border-[#0369A1] text-[#0B1C2E] font-semibold cursor-pointer transition-colors"
          >
            Close Dashboard
          </button>
        </div>
      </div>

      {/* Write/Edit Article Submodal */}
      {isEditingArticle && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setIsEditingArticle(false);
          }}
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-[#0B1C2E]/45 backdrop-blur-xs"
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-[#FFFFFF] border border-[#D6E6F2] shadow-2xl p-6 sm:p-7 max-h-[90vh] overflow-y-auto text-[#0B1C2E]"
          >
            <button
              type="button"
              onClick={() => setIsEditingArticle(false)}
              aria-label="Close article editor"
              className="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-[#5A7388] hover:text-[#0B1C2E] hover:bg-[#EAF4FB] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <h4 className="font-display text-lg font-bold text-[#0B1C2E] mb-4">
              {editingArticleData.id ? 'Edit Article' : 'Write New Blog Article'}
            </h4>

            <form onSubmit={handleSaveArticle} className="space-y-4 text-xs">
              <div>
                <label htmlFor="art-title" className="block font-semibold text-[#0B1C2E] mb-1">
                  Article Title
                </label>
                <input
                  id="art-title"
                  type="text"
                  required
                  placeholder="e.g. 5 Strategies for Higher Conversion Rates"
                  value={editingArticleData.title || ''}
                  onChange={(e) =>
                    setEditingArticleData({ ...editingArticleData, title: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/40 focus:border-[#0369A1]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="art-category" className="block font-semibold text-[#0B1C2E] mb-1">
                    Category
                  </label>
                  <input
                    id="art-category"
                    type="text"
                    value={editingArticleData.category || ''}
                    onChange={(e) =>
                      setEditingArticleData({ ...editingArticleData, category: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E]"
                  />
                </div>
                <div>
                  <label htmlFor="art-readtime" className="block font-semibold text-[#0B1C2E] mb-1">
                    Reading Time
                  </label>
                  <input
                    id="art-readtime"
                    type="text"
                    value={editingArticleData.readTime || ''}
                    onChange={(e) =>
                      setEditingArticleData({ ...editingArticleData, readTime: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="art-excerpt" className="block font-semibold text-[#0B1C2E] mb-1">
                  Article Excerpt / Summary
                </label>
                <textarea
                  id="art-excerpt"
                  rows={2}
                  required
                  placeholder="Short teaser shown on blog cards..."
                  value={editingArticleData.excerpt || ''}
                  onChange={(e) =>
                    setEditingArticleData({ ...editingArticleData, excerpt: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E]"
                />
              </div>

              <div>
                <label htmlFor="art-content" className="block font-semibold text-[#0B1C2E] mb-1">
                  Full Article Body
                </label>
                <textarea
                  id="art-content"
                  rows={6}
                  required
                  placeholder="Write the full content..."
                  value={editingArticleData.content || ''}
                  onChange={(e) =>
                    setEditingArticleData({ ...editingArticleData, content: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] text-[#0B1C2E] font-mono-code text-[11px]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D6E6F2]">
                <label className="flex items-center gap-2 cursor-pointer font-medium text-[#3C556B]">
                  <input
                    type="checkbox"
                    checked={editingArticleData.status === 'published'}
                    onChange={(e) =>
                      setEditingArticleData({
                        ...editingArticleData,
                        status: e.target.checked ? 'published' : 'draft',
                      })
                    }
                    className="rounded border-[#CBE0F0] accent-[#0369A1] h-4 w-4"
                  />
                  <span>Publish immediately</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingArticle(false)}
                    className="px-4 py-2 rounded-lg border border-[#CBE0F0] text-[#3C556B] hover:text-[#0B1C2E] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white font-semibold cursor-pointer"
                  >
                    Save Article
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      <Toast
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        title="NexGrid Content Editor"
        message={toastMessage}
      />
    </div>
  );
};
