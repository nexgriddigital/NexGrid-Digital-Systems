import auraImg from '../assets/images/case_study_aura_capital_1797618006715.jpg';
import solisImg from '../assets/images/case_study_solis_store_1797618006927.jpg';
import vanguardImg from '../assets/images/case_study_vanguard_portal_1797618008512.jpg';

export interface CMSArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  publishedDate: string;
  readTime: string;
  status: 'published' | 'draft';
  coverImage?: string;
  views?: number;
}

export interface ClientLead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  estimatedBudget: string;
  targetTimeline: string;
  notes: string;
  status: 'new' | 'contacted' | 'in_progress' | 'closed';
  dateReceived: string;
}

export interface CMSContent {
  heroBadge: string;
  heroHeadline: string;
  heroSubtitle: string;
  ctaButtonText: string;
  agencyEmail: string;
  agencyPhone: string;
  agencyLocation: string;
  workingHours: string;
  turnaroundTime: string;
  announcementActive: boolean;
  announcementText: string;
  articles: CMSArticle[];
}

const CMS_STORAGE_KEY = 'nexgrid_cms_content';
const LEADS_STORAGE_KEY = 'nexgrid_client_leads';

export const INITIAL_CMS_CONTENT: CMSContent = {
  heroBadge: 'Independent Web Engineering Studio',
  heroHeadline: 'Fast, crisp websites built to win clients.',
  heroSubtitle:
    'NexGrid Digital designs and engineers custom business websites, online stores, and web apps with fixed quotes, plain language, and 100% full code ownership.',
  ctaButtonText: 'Calculate Project Price',
  agencyEmail: 'nexgriddigital@gmail.com',
  agencyPhone: '+251 906697634',
  agencyLocation: 'Addis Ababa, Ethiopia & Working Worldwide',
  workingHours: 'Monday – Friday, 8:30 AM – 5:30 PM EAT',
  turnaroundTime: 'We reply within 4 hours during business days',
  announcementActive: false,
  announcementText: 'Now booking upcoming web design and e-commerce sprints with fixed launch dates.',
  articles: [
    {
      id: 'art-1',
      title: '5 Ways Website Load Speed Directly Boosts Google Search Rankings',
      slug: 'website-speed-boosts-google-rankings',
      excerpt:
        'A practical guide to Core Web Vitals and why modern businesses benefit from sub-second load speeds over heavy templates.',
      content:
        'Website speed is a leading differentiator for visitor retention and Google search visibility. Eliminating unnecessary plugins and serving lean pre-rendered assets keeps bounce rates low and conversions high.',
      author: 'NexGrid Engineering Team',
      category: 'SEO & Performance',
      publishedDate: '2026-03-24',
      readTime: '4 min read',
      status: 'published',
      coverImage: auraImg,
      views: 1240,
    },
    {
      id: 'art-2',
      title: 'Ethiopian E-Commerce: Telebirr, Chapa & Local Payment Gateways',
      slug: 'ethiopian-ecommerce-telebirr-chapa-guide',
      excerpt:
        'How modern merchants in Addis Ababa and East Africa capture more orders with streamlined mobile checkouts.',
      content:
        'Local payment integrations like Telebirr SuperApp and Chapa have reshaped digital commerce. Learn practical steps for instant receipts, order reconciliation, and fewer abandoned carts.',
      author: 'NexGrid Strategy',
      category: 'E-Commerce',
      publishedDate: '2026-03-18',
      readTime: '6 min read',
      status: 'published',
      coverImage: solisImg,
      views: 980,
    },
    {
      id: 'art-3',
      title: 'Custom Content Editors vs Traditional WordPress',
      slug: 'custom-cms-vs-wordpress-breakdown',
      excerpt:
        'Why growing firms are stepping away from plugin security overhead toward focused editorial dashboards.',
      content:
        'WordPress powers millions of websites, yet maintenance overhead, vulnerability patches, and sluggish admin screens slow marketing teams down. Focused editors offer speed and safety without coding headaches.',
      author: 'NexGrid Product',
      category: 'Web Engineering',
      publishedDate: '2026-03-12',
      readTime: '5 min read',
      status: 'published',
      coverImage: vanguardImg,
      views: 812,
    },
  ],
};

const INITIAL_DEMO_LEADS: ClientLead[] = [
  {
    id: 'lead-01',
    name: 'Dawit Mengistu',
    email: 'dawit@apexconsulting.et',
    phone: '+251 91 234 5678',
    company: 'Apex Advisory Group',
    projectType: 'Business & Marketing Website',
    estimatedBudget: 'ETB 52,000',
    targetTimeline: '4 weeks',
    notes: 'Need a fast corporate website with Easy Content Editor (CMS) so our HR and partners can publish thought leadership articles without waiting for developers.',
    status: 'new',
    dateReceived: 'Today, 10:15 AM',
  },
  {
    id: 'lead-02',
    name: 'Sara Tadesse',
    email: 'sara@habeshacraft.com',
    phone: '+251 92 876 5432',
    company: 'Habesha Artisan & Textiles',
    projectType: 'E-Commerce & Online Store',
    estimatedBudget: 'ETB 85,000',
    targetTimeline: '5 weeks',
    notes: 'Looking to launch an export boutique with Telebirr & Stripe checkout, product variant inventory, and automatic shipping rates.',
    status: 'contacted',
    dateReceived: 'Yesterday, 3:40 PM',
  },
];

/** Retrieves live CMS copy and blog articles from localStorage or studio defaults. */
export function getCMSContent(): CMSContent {
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...INITIAL_CMS_CONTENT, ...parsed };
    }
  } catch (e) {
    console.error('Failed reading CMS content from localStorage', e);
  }
  return INITIAL_CMS_CONTENT;
}

/** Saves CMS changes locally and broadcasts a live update event to subscribed sections. */
export function saveCMSContent(content: CMSContent): void {
  try {
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(content));
    window.dispatchEvent(new CustomEvent('nexgrid_cms_update', { detail: content }));
  } catch (e) {
    console.error('Failed saving CMS content to localStorage', e);
  }
}

/** Restores CMS copy and articles back to initial studio defaults. */
export function resetCMSContent(): CMSContent {
  try {
    localStorage.removeItem(CMS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('nexgrid_cms_update', { detail: INITIAL_CMS_CONTENT }));
  } catch (e) {
    console.error('Failed resetting CMS content', e);
  }
  return INITIAL_CMS_CONTENT;
}

/** Reads captured client inquiries for display in the Admin CMS leads tab. */
export function getClientLeads(): ClientLead[] {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed reading client leads', e);
  }
  return INITIAL_DEMO_LEADS;
}

/** Appends a new client inquiry record and notifies live listeners. */
export function saveClientLead(lead: Omit<ClientLead, 'id' | 'dateReceived' | 'status'>): ClientLead {
  const current = getClientLeads();
  const newLead: ClientLead = {
    ...lead,
    id: `lead-${Date.now()}`,
    dateReceived: `${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}, ${new Date().toLocaleDateString()}`,
    status: 'new',
  };

  const updated = [newLead, ...current];
  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('nexgrid_leads_update', { detail: updated }));
  } catch (e) {
    console.error('Failed persisting lead', e);
  }
  return newLead;
}

/** Updates the pipeline status of an existing client lead. */
export function updateLeadStatus(id: string, status: ClientLead['status']): void {
  const current = getClientLeads();
  const updated = current.map((item) => (item.id === id ? { ...item, status } : item));
  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('nexgrid_leads_update', { detail: updated }));
  } catch (e) {
    console.error('Failed updating lead status', e);
  }
}

/** Removes a client lead record by ID. */
export function deleteClientLead(id: string): void {
  const current = getClientLeads();
  const updated = current.filter((item) => item.id !== id);
  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('nexgrid_leads_update', { detail: updated }));
  } catch (e) {
    console.error('Failed deleting lead', e);
  }
}
