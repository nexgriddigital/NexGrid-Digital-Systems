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
  Sparkles,
  Check,
  Phone,
  Mail,
} from 'lucide-react';
import { AdminUser, logoutAdmin, updateAdminCredentials } from '../services/authService';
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
  isOpen: boolean;
  onClose: () => void;
  user: AdminUser;
  onLogout: () => void;
}

const CMS_TABS: { id: AdminTabId; labelPrefix: string; icon: React.ComponentType<{ className?: string }> }[] = [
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
  const [content, setContent] = useState<CMSContent>(getCMSContent());
  const [leads, setLeads] = useState<ClientLead[]>(getClientLeads());
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('CMS changes saved successfully and applied live!');
  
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

  useEffect(() => {
    if (isOpen) {
      setContent(getCMSContent());
      setLeads(getClientLeads());
      setNewAdminEmail(user.email);
    }
  }, [isOpen, user.email]);

  if (!isOpen) return null;

  const handleSaveContent = () => {
    saveCMSContent(content);
    setToastMessage('Website copy & CMS configuration successfully saved and updated on live pages!');
    setShowToast(true);
  };

  const handleResetContent = () => {
    const reset = resetCMSContent();
    setContent(reset);
    setToastMessage('Content reset to factory studio defaults.');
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
    setToastMessage('Article saved and updated in the CMS database.');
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
      setSecurityMessage('Credentials updated successfully. Please use them on your next login.');
      setNewAdminPassword('');
    } else {
      setSecurityMessage(res.error || 'Failed to update credentials.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-5xl h-[92vh] rounded-2xl bg-[#141619] border border-[#3A3E45] shadow-2xl flex flex-col overflow-hidden text-[#F5F6F7] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header Bar */}
        <div className="bg-[#23262B] text-[#F5F6F7] px-5 sm:px-6 py-4 flex items-center justify-between border-b border-[#3A3E45] shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-[#FFFFFF] flex items-center justify-center text-[#141619] font-bold text-sm shadow-xs">
              <Check className="h-5 w-5 stroke-[3]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#FFFFFF]">
                  NexGrid Easy Content Editor (CMS)
                </h3>
                <span className="text-[11px] font-medium text-[#C8CCD1] hidden sm:inline">
                  · Included in Marketing
                </span>
              </div>
              <p className="text-[11px] text-[#C8CCD1]">
                Edit copy, photos, and publish blog articles without code
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[#F5F6F7] bg-[#141619] px-3 py-1.5 rounded-lg border border-[#3A3E45]">
              <span className="truncate max-w-[160px]">{user.email}</span>
            </div>

            <button
              onClick={() => {
                logoutAdmin();
                onLogout();
              }}
              title="Log Out"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141619] hover:border-rose-400 text-[#C8CCD1] hover:text-[#FFFFFF] text-xs font-semibold transition-colors cursor-pointer border border-[#3A3E45]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close CMS"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-[#C8CCD1] hover:text-[#FFFFFF] hover:bg-[#3A3E45]/60 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* CMS Navigation Tabs Bar */}
        <div className="bg-[#181B1F] border-b border-[#3A3E45] px-4 sm:px-6 flex items-center justify-between overflow-x-auto shrink-0">
          <div className="flex items-center space-x-1 sm:space-x-2 py-2">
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
                  className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#141619] shadow-xs'
                      : 'text-[#C8CCD1] hover:text-[#FFFFFF] hover:bg-[#23262B]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Live CMS Sync Active</span>
            </span>
          </div>
        </div>

        {/* Tab Body Container */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 bg-[#141619]">
          
          {/* TAB 1: LIVE COPY & HERO */}
          {activeTab === 'copy' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              {/* Highlight Banner */}
              <div className="p-4 rounded-xl border border-[#3A3E45] bg-[#23262B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-xs text-[#FFFFFF] flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#C8CCD1]" />
                    <span>Real-Time Website Updates</span>
                  </div>
                  <p className="text-xs text-[#C8CCD1] mt-0.5">
                    Changes made here directly update the Hero, contact information, and public announcement banner without code.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveContent}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFFFF] hover:bg-[#F5F6F7] text-[#141619] text-xs font-bold shadow-xs cursor-pointer whitespace-nowrap"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>

              {/* Form Fields */}
              <div className="bg-[#23262B] p-6 rounded-xl border border-[#3A3E45] space-y-5">
                <h4 className="font-display text-base font-bold text-[#FFFFFF] border-b border-[#3A3E45] pb-3">
                  Homepage Hero Section
                </h4>

                <div>
                  <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                    Announcement Banner (Top of Page)
                  </label>
                  <div className="flex items-center gap-3 mb-2">
                    <label className="flex items-center gap-2 text-xs text-[#C8CCD1] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={content.announcementActive}
                        onChange={(e) =>
                          setContent({ ...content, announcementActive: e.target.checked })
                        }
                        className="rounded border-[#3A3E45] bg-[#141619] accent-[#FFFFFF] h-4 w-4"
                      />
                      <span>Show top notification bar</span>
                    </label>
                  </div>
                  <input
                    type="text"
                    value={content.announcementText}
                    onChange={(e) => setContent({ ...content, announcementText: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                    Main Hero Headline
                  </label>
                  <input
                    type="text"
                    value={content.heroHeadline}
                    onChange={(e) => setContent({ ...content, heroHeadline: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                  />
                  <div className="text-[11px] text-[#9BA1A8] mt-1">
                    Keep under 60 characters for best Google SEO presentation.
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                    Hero Subtitle / Value Proposition
                  </label>
                  <textarea
                    rows={3}
                    value={content.heroSubtitle}
                    onChange={(e) => setContent({ ...content, heroSubtitle: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                    Primary CTA Button Text
                  </label>
                  <input
                    type="text"
                    value={content.ctaButtonText}
                    onChange={(e) => setContent({ ...content, ctaButtonText: e.target.value })}
                    className="w-full sm:w-1/2 px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                  />
                </div>
              </div>

              {/* Agency Contact & Operating Hours */}
              <div className="bg-[#23262B] p-6 rounded-xl border border-[#3A3E45] space-y-4">
                <h4 className="font-display text-base font-bold text-[#FFFFFF] border-b border-[#3A3E45] pb-3">
                  Agency Contact &amp; Operating Credentials
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={content.agencyEmail}
                      onChange={(e) => setContent({ ...content, agencyEmail: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                      Direct WhatsApp / Phone
                    </label>
                    <input
                      type="text"
                      value={content.agencyPhone}
                      onChange={(e) => setContent({ ...content, agencyPhone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                      Physical / Operating Location
                    </label>
                    <input
                      type="text"
                      value={content.agencyLocation}
                      onChange={(e) => setContent({ ...content, agencyLocation: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                      Client Response Guarantee
                    </label>
                    <input
                      type="text"
                      value={content.turnaroundTime}
                      onChange={(e) => setContent({ ...content, turnaroundTime: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleResetContent}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#C8CCD1] hover:text-rose-400 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset to Studio Defaults</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveContent}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-[#FFFFFF] hover:bg-[#F5F6F7] text-[#141619] text-xs font-bold transition-colors shadow-xs cursor-pointer"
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
                  <h4 className="font-display text-lg font-bold text-[#FFFFFF]">
                    Publish Blog Articles Without Code
                  </h4>
                  <p className="text-xs text-[#C8CCD1]">
                    Manage articles, write announcements, and update Google SEO metadata with 1-click publishing.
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFFFF] hover:bg-[#F5F6F7] text-[#141619] text-xs font-bold transition-colors shadow-xs cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Write New Article</span>
                </button>
              </div>

              {/* Articles List */}
              <div className="space-y-3">
                {content.articles.map((art) => (
                  <div
                    key={art.id}
                    className="p-4 sm:p-5 rounded-xl border border-[#3A3E45] bg-[#23262B] hover:border-[#C8CCD1]/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1 pr-4">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#C8CCD1]">
                        <span className="font-bold uppercase tracking-wider text-[#F5F6F7]">
                          {art.category}
                        </span>
                        <span aria-hidden="true" className="text-[#3A3E45]">·</span>
                        <span
                          className={`font-bold ${
                            art.status === 'published'
                              ? 'text-emerald-400'
                              : 'text-amber-300'
                          }`}
                        >
                          {art.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                        <span aria-hidden="true" className="text-[#3A3E45]">·</span>
                        <span className="text-[#9BA1A8]">
                          {art.publishedDate} · {art.readTime}
                        </span>
                      </div>
                      <h5 className="font-display text-base font-bold text-[#FFFFFF]">
                        {art.title}
                      </h5>
                      <p className="text-xs text-[#C8CCD1] line-clamp-2">
                        {art.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 border-t border-[#3A3E45] sm:border-t-0 pt-3 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => handleToggleArticleStatus(art.id)}
                        className="px-2.5 py-1.5 rounded-lg border border-[#3A3E45] bg-[#141619] text-xs font-semibold text-[#C8CCD1] hover:text-[#FFFFFF] hover:border-[#C8CCD1] cursor-pointer"
                      >
                        {art.status === 'published' ? 'Switch to Draft' : 'Publish Live'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingArticleData(art);
                          setIsEditingArticle(true);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#F5F6F7] text-[#141619] text-xs font-bold cursor-pointer"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(art.id)}
                        className="p-1.5 rounded-lg text-[#9BA1A8] hover:text-rose-400 hover:bg-rose-950/40 cursor-pointer"
                        title="Delete Article"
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
                <h4 className="font-display text-lg font-bold text-[#FFFFFF]">
                  Media &amp; WebP Photo Gallery
                </h4>
                <p className="text-xs text-[#C8CCD1]">
                  All uploaded photography is automatically converted to WebP compression for sub-second page loads.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    title: 'Brand Hero Showcase',
                    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
                    size: '48 KB',
                    type: 'WebP',
                  },
                  {
                    title: 'Modern Retail Storefront',
                    url: 'https://images.unsplash.com/photo-1556742049-0a67e5572293?auto=format&fit=crop&w=600&q=80',
                    size: '56 KB',
                    type: 'WebP',
                  },
                  {
                    title: 'Executive Portal Interface',
                    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
                    size: '41 KB',
                    type: 'WebP',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#3A3E45] bg-[#23262B] overflow-hidden"
                  >
                    <img
                      src={item.url}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-36 w-full object-cover"
                    />
                    <div className="p-3">
                      <div className="text-xs font-bold text-[#F5F6F7] truncate">
                        {item.title}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-[#C8CCD1] mt-1">
                        <span className="font-mono-code text-emerald-400 font-bold">{item.size}</span>
                        <span>{item.type}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-xl border border-dashed border-[#3A3E45] bg-[#23262B] text-center space-y-2">
                <ImageIcon className="h-8 w-8 text-[#C8CCD1] mx-auto" />
                <div className="text-xs font-bold text-[#F5F6F7]">
                  Drop new photos or project banners here to auto-optimize
                </div>
                <div className="text-[11px] text-[#9BA1A8]">
                  Supports PNG, JPG, WebP, SVG up to 10MB
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setToastMessage('Asset upload ready: images automatically convert to WebP on production deploy.');
                    setShowToast(true);
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFFFF] text-[#141619] text-xs font-bold hover:bg-[#F5F6F7] cursor-pointer"
                >
                  <span>Select Image from Computer</span>
                </button>
              </div>

            </div>
          )}

          {/* TAB 4: CLIENT INQUIRIES & LEADS */}
          {activeTab === 'leads' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-display text-lg font-bold text-[#FFFFFF]">
                    Incoming Client Leads &amp; Estimates
                  </h4>
                  <p className="text-xs text-[#C8CCD1]">
                    Inquiries captured from your website forms and interactive price calculator.
                  </p>
                </div>
                <span className="text-xs font-bold font-mono-code text-[#F5F6F7]">
                  {leads.length} Total Leads
                </span>
              </div>

              {leads.length === 0 ? (
                <div className="p-8 text-center bg-[#23262B] rounded-xl border border-[#3A3E45] text-xs text-[#C8CCD1]">
                  No inquiries received yet. Submit the contact form to see leads populate here in real time.
                </div>
              ) : (
                <div className="space-y-3">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-5 rounded-xl border border-[#3A3E45] bg-[#23262B] space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#3A3E45] pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-[#FFFFFF]">{lead.name}</span>
                            {lead.company && (
                              <span className="text-xs text-[#C8CCD1]">({lead.company})</span>
                            )}
                            <span className="text-[10px] font-bold font-mono-code text-[#C8CCD1]">
                              · {lead.status.toUpperCase()}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-[#C8CCD1] mt-0.5">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3 text-[#9BA1A8]" />
                              <a href={`mailto:${lead.email}`} className="text-[#FFFFFF] hover:underline">
                                {lead.email}
                              </a>
                            </span>
                            {lead.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3 text-[#9BA1A8]" />
                                {lead.phone}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="text-xs text-[#9BA1A8]">
                          {lead.dateReceived}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <div className="p-2 rounded bg-[#141619] border border-[#3A3E45]">
                          <span className="text-[#9BA1A8] block text-[10px]">Project Type</span>
                          <span className="font-bold text-[#F5F6F7]">{lead.projectType}</span>
                        </div>
                        <div className="p-2 rounded bg-[#141619] border border-[#3A3E45]">
                          <span className="text-[#9BA1A8] block text-[10px]">Budget</span>
                          <span className="font-bold text-[#FFFFFF] font-mono-code">{lead.estimatedBudget}</span>
                        </div>
                        <div className="p-2 rounded bg-[#141619] border border-[#3A3E45]">
                          <span className="text-[#9BA1A8] block text-[10px]">Timeline</span>
                          <span className="font-bold text-[#F5F6F7]">{lead.targetTimeline}</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-[#141619] border border-[#3A3E45] text-xs text-[#C8CCD1]">
                        <span className="font-bold text-[#F5F6F7] block mb-1">Requirements &amp; Scope:</span>
                        {lead.notes}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-[#9BA1A8]">Update status:</span>
                          <select
                            value={lead.status}
                            onChange={(e) => {
                              updateLeadStatus(lead.id, e.target.value as ClientLead['status']);
                              setLeads(getClientLeads());
                            }}
                            className="text-xs font-semibold px-2 py-1 rounded border border-[#3A3E45] bg-[#141619] text-[#F5F6F7]"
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
                          className="text-xs text-[#9BA1A8] hover:text-rose-400 transition-colors cursor-pointer"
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
                <h4 className="font-display text-lg font-bold text-[#FFFFFF]">
                  Admin Credentials &amp; Access Control
                </h4>
                <p className="text-xs text-[#C8CCD1]">
                  Update your authentication email and password for the NexGrid Studio CMS.
                </p>
              </div>

              {securityMessage && (
                <div className="p-3.5 rounded-lg bg-[#23262B] border border-[#3A3E45] text-xs text-[#F5F6F7] flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#FFFFFF]" />
                  <span>{securityMessage}</span>
                </div>
              )}

              <form onSubmit={handleUpdateSecurity} className="bg-[#23262B] p-6 rounded-xl border border-[#3A3E45] space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                    Administrator Email
                  </label>
                  <input
                    type="email"
                    required
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#F5F6F7] mb-1">
                    Set New Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter at least 6 characters"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] placeholder:text-[#7E848D] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#FFFFFF] hover:bg-[#F5F6F7] text-[#141619] text-xs font-bold cursor-pointer transition-colors shadow-xs"
                  >
                    Update Admin Credentials
                  </button>
                </div>
              </form>

              <div className="p-4 rounded-xl bg-[#23262B] border border-[#3A3E45] text-xs text-[#C8CCD1] space-y-1">
                <div className="font-bold text-[#F5F6F7]">Current Session Details:</div>
                <div>User: {user.name} ({user.email})</div>
                <div>Role: {user.role}</div>
                <div>Active Token: Encrypted Client Session Storage</div>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Bar */}
        <div className="bg-[#23262B] border-t border-[#3A3E45] px-6 py-3 flex items-center justify-between text-xs text-[#C8CCD1] shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-[#F5F6F7]">Easy Content Editor (CMS)</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#141619] border border-[#3A3E45] hover:border-[#C8CCD1] text-[#F5F6F7] font-semibold cursor-pointer"
          >
            Close Dashboard
          </button>
        </div>

      </div>

      {/* Write/Edit Article Submodal */}
      {isEditingArticle && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#23262B] border border-[#3A3E45] shadow-2xl p-6 sm:p-7 max-h-[90vh] overflow-y-auto text-[#F5F6F7]">
            <button
              onClick={() => setIsEditingArticle(false)}
              className="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-[#C8CCD1] hover:text-[#FFFFFF] hover:bg-[#3A3E45]/60"
            >
              <X className="h-4 w-4" />
            </button>

            <h4 className="font-display text-lg font-bold text-[#FFFFFF] mb-4">
              {editingArticleData.id ? 'Edit Article' : 'Write New Blog Article'}
            </h4>

            <form onSubmit={handleSaveArticle} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#F5F6F7] mb-1">
                  Article Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 5 Strategies for Higher Conversion Rates"
                  value={editingArticleData.title || ''}
                  onChange={(e) =>
                    setEditingArticleData({ ...editingArticleData, title: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] focus:outline-none focus:ring-2 focus:ring-[#C8CCD1]/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#F5F6F7] mb-1">Category</label>
                  <input
                    type="text"
                    value={editingArticleData.category || ''}
                    onChange={(e) =>
                      setEditingArticleData({ ...editingArticleData, category: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#F5F6F7] mb-1">Reading Time</label>
                  <input
                    type="text"
                    value={editingArticleData.readTime || ''}
                    onChange={(e) =>
                      setEditingArticleData({ ...editingArticleData, readTime: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#F5F6F7] mb-1">
                  Article Excerpt / Summary
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Short teaser shown on blog cards..."
                  value={editingArticleData.excerpt || ''}
                  onChange={(e) =>
                    setEditingArticleData({ ...editingArticleData, excerpt: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#F5F6F7] mb-1">
                  Full Article Body
                </label>
                <textarea
                  rows={6}
                  required
                  placeholder="Write the full content..."
                  value={editingArticleData.content || ''}
                  onChange={(e) =>
                    setEditingArticleData({ ...editingArticleData, content: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#3A3E45] bg-[#141619] text-[#F5F6F7] font-mono-code text-[11px]"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#3A3E45]">
                <label className="flex items-center gap-2 cursor-pointer font-semibold text-[#C8CCD1]">
                  <input
                    type="checkbox"
                    checked={editingArticleData.status === 'published'}
                    onChange={(e) =>
                      setEditingArticleData({
                        ...editingArticleData,
                        status: e.target.checked ? 'published' : 'draft',
                      })
                    }
                    className="rounded border-[#3A3E45] bg-[#141619] accent-[#FFFFFF] h-4 w-4"
                  />
                  <span>Publish immediately to live blog</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingArticle(false)}
                    className="px-4 py-2 rounded-lg border border-[#3A3E45] text-[#C8CCD1] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#FFFFFF] hover:bg-[#F5F6F7] text-[#141619] font-bold cursor-pointer"
                  >
                    Save Article
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Toast */}
      <Toast
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        title="Easy Content Editor (CMS)"
        message={toastMessage}
      />
    </div>
  );
};
