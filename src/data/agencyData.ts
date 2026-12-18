import auraImg from '../assets/images/case_study_aura_capital_1797618006715.jpg';
import solisImg from '../assets/images/case_study_solis_store_1797618006927.jpg';
import vanguardImg from '../assets/images/case_study_vanguard_portal_1797618008512.jpg';
import zenithImg from '../assets/images/case_study_zenith_redesign_1797618006866.jpg';
import {
  ClientGuarantee,
  ClientStep,
  ComparisonPoint,
  EstimateCurrency,
  FaqItem,
  PricingPreset,
  ProjectCategory,
  ProjectWork,
  ServiceCapability,
} from '../types';

/** Official path for the crystalline blue phoenix logo mark. */
export const BRAND_LOGO_PATH = '/assets/aistudio/Gemini_Generated_Image_rqn80wrqn80wrqn8_81382213.jpeg';

/** Exported local showcase visuals reused by the Admin CMS media gallery. */
export const STUDIO_MEDIA_ASSETS = [
  { title: 'Aura Capital Showcase', url: auraImg, size: '64 KB', type: 'JPG' },
  { title: 'Solis Mobile Storefront', url: solisImg, size: '58 KB', type: 'JPG' },
  { title: 'Vanguard Client Portal', url: vanguardImg, size: '52 KB', type: 'JPG' },
  { title: 'Zenith Speed Redesign', url: zenithImg, size: '49 KB', type: 'JPG' },
] as const;

/** Fixed conversion factor used to display clean international USD estimates alongside ETB. */
export const ETB_PER_USD = 125;

/** Formats a raw ETB amount in either ETB or rounded USD. */
export function formatEstimatePrice(amountEtb: number, currency: EstimateCurrency): string {
  if (currency === 'USD') {
    const usd = Math.round((amountEtb / ETB_PER_USD) / 10) * 10;
    return `$${usd.toLocaleString()}`;
  }
  return `ETB ${amountEtb.toLocaleString()}`;
}

/** Default studio contact details and operating SLA metadata. */
export const agencyContactInfo = {
  companyName: 'NexGrid Digital Solutions',
  brandName: 'NexGrid Digital',
  legalName: 'NexGrid Digital Solutions LLC',
  email: 'nexgriddigital@gmail.com',
  phone: '+251 906697634',
  location: 'Addis Ababa, Ethiopia & Working Worldwide',
  workingHours: 'Monday – Friday, 8:30 AM – 5:30 PM EAT',
  turnaroundTime: 'We reply within 4 hours during business days',
  consultationLeadTime: 'Sprints begin within 7 to 10 days of kickoff',
} as const;

/** Maps service card IDs to interactive project estimator category keys. */
export const SERVICE_TO_PROJECT_CATEGORY: Record<string, ProjectCategory> = {
  'business-websites': 'marketing',
  'ecommerce-stores': 'ecommerce',
  'client-portals': 'webapp',
  'website-redesigns': 'redesign',
};

/** Studio headline proof strip rendered beneath the hero split. */
export const studioProofStats = [
  { value: '2–4 Wks', label: 'Average launch timeline' },
  { value: '< 0.8s', label: 'Target page load speed' },
  { value: '100%', label: 'Code & domain ownership' },
  { value: '30 Days', label: 'Post-launch warranty' },
] as const;

/** Four core studio service offerings displayed in the services section. */
export const capabilityServices: ServiceCapability[] = [
  {
    id: 'business-websites',
    number: '01',
    title: 'Business & Marketing Websites',
    headline: 'Fast, credible websites engineered to turn visitors into qualified leads.',
    description:
      'Custom marketing websites designed around your industry. Crisp typography, effortless mobile navigation, and direct inquiry flows that convert.',
    deliverables: [
      'Custom visual design built around your brand identity',
      'Mobile-first layouts verified across phones and tablets',
      'Sub-second page load speeds and strong Core Web Vitals',
      'Clear lead capture forms connected to email and Telegram',
      'Foundational SEO and structured data for search visibility',
      'Easy content editor so your team updates copy anytime',
    ],
    typicalTimeline: '3 to 4 weeks',
    idealFor: 'Professional services, consultancies, healthcare, legal, finance, and growing businesses.',
    impactMetric: 'Sub-second loads & search-ready structure',
  },
  {
    id: 'ecommerce-stores',
    number: '02',
    title: 'E-Commerce & Online Stores',
    headline: 'Frictionless online storefronts built to convert mobile shoppers.',
    description:
      'Fast digital catalogs with instant browsing, clean mobile checkout, and integrated local and global payment gateways with zero agency transaction cuts.',
    deliverables: [
      'Clean product pages with variants and high-res photography',
      'Slide-out cart drawer and streamlined mobile checkout',
      'Telebirr, Chapa, CBE Birr, Stripe, and card integrations',
      'Automated order confirmations and receipt notifications',
      'Inventory tracking and flexible delivery rate setup',
      'End-to-end checkout testing across iOS and Android',
    ],
    typicalTimeline: '4 to 6 weeks',
    idealFor: 'Direct-to-consumer brands, boutiques, retailers, and wholesale distributors.',
    impactMetric: 'Local & international checkout ready',
  },
  {
    id: 'client-portals',
    number: '03',
    title: 'Client Portals & Custom Web Apps',
    headline: 'Purpose-built web software that replaces manual email chains and spreadsheets.',
    description:
      'Custom dashboards, client intake systems, and self-service portals that bring onboarding, document sharing, and reporting into one clean interface.',
    deliverables: [
      'Secure authentication with personalized client dashboards',
      'File vaults, invoice history, and downloadable PDF statements',
      'Self-serve booking, scheduling, and status tracking',
      'Connections to email, CRM, and accounting tools',
      'Streamlined admin dashboard for your operations team',
      'Encrypted storage and structured database architecture',
    ],
    typicalTimeline: '5 to 7 weeks',
    idealFor: 'Growing companies replacing manual back-office work with automated web tools.',
    impactMetric: 'Streamlined self-serve client workflows',
  },
  {
    id: 'website-redesigns',
    number: '04',
    title: 'Website Redesigns & Speed Upgrades',
    headline: 'Rebuild an outdated, slow site into a sharp modern asset without losing SEO.',
    description:
      'We migrate sluggish template or WordPress websites onto lean React infrastructure while carefully preserving search rankings with full 301 redirect mapping.',
    deliverables: [
      'Clean visual overhaul aligned with modern brand standards',
      'Performance engineering cutting multi-second loads under 0.8s',
      'Full SEO preservation with redirects and Search Console setup',
      'Removal of fragile plugins and recurring security risks',
      'Zero-downtime cutover to your updated domain',
      'Before-and-after speed benchmark documentation',
    ],
    typicalTimeline: '2 to 3 weeks',
    idealFor: 'Organizations whose current website looks dated, loads slowly, or underperforms on mobile.',
    impactMetric: 'Sub-0.8s rebuilds with SEO preservation',
  },
];

/** Three-step client delivery workflow from discovery to production launch. */
export const clientSteps: ClientStep[] = [
  {
    number: '01',
    title: 'Discovery & Fixed Quote',
    timing: '1 to 2 Days',
    description:
      'We align on your business goals, target audience, and required pages. Within 24 hours, you receive a clear itemized proposal with a fixed price and target launch date.',
  },
  {
    number: '02',
    title: 'Design & Weekly Staging Previews',
    timing: '2 to 4 Weeks',
    description:
      'We design and engineer your custom site in focused weekly sprints. You review real interactive previews and short walkthrough videos so nothing feels like a black box.',
  },
  {
    number: '03',
    title: 'Launch, Training & Ownership',
    timing: 'Launch Day',
    description:
      'We handle domain routing, mobile testing, and zero-downtime deployment. You receive short editing guides and full ownership of your repository, domain, and accounts.',
  },
];

/** Core client protections backed by every NexGrid engagement. */
export const clientGuarantees: ClientGuarantee[] = [
  {
    title: '100% Ownership',
    description: 'You own every line of code, domain, and hosting account from launch day forward.',
  },
  {
    title: 'Fixed Pricing',
    description: 'The quoted price is the final price. No surprise hourly bills when scope stays aligned.',
  },
  {
    title: '30-Day Warranty',
    description: 'Complimentary fixes, fine-tuning, and launch support during your first 30 days live.',
  },
  {
    title: 'Direct Builder Access',
    description: 'Work straight with the engineer designing and shipping your website—no ticket queues.',
  },
];

/** Feature comparison matrix contrasting NexGrid against agencies and templates. */
export const comparisonPoints: ComparisonPoint[] = [
  {
    feature: 'Communication',
    nexgrid: 'Direct access to your lead designer and engineer via call, email, or WhatsApp',
    traditionalAgency: 'Layered account managers, slow ticketing chains, and delayed replies',
    cheapTemplates: 'Generic help-desk articles or silence after delivery',
  },
  {
    feature: 'Speed & Craft',
    nexgrid: 'Lean custom code, sub-second page loads, and refined mobile layouts',
    traditionalAgency: 'Heavy page builders overloaded with dozens of third-party plugins',
    cheapTemplates: 'Fragile off-the-shelf themes that break after minor updates',
  },
  {
    feature: 'Pricing Model',
    nexgrid: 'Clear fixed-price proposal agreed before kickoff with zero surprise fees',
    traditionalAgency: 'Open-ended hourly billing, scope creep, and mandatory retainers',
    cheapTemplates: 'Cheap upfront, then extra charges for every essential feature',
  },
  {
    feature: 'Ownership',
    nexgrid: 'Full transfer of source code, domains, and hosting accounts',
    traditionalAgency: 'Proprietary systems that tie hosting and edits to their retainer',
    cheapTemplates: 'Locked inside closed site builders with no code export',
  },
  {
    feature: 'Delivery Pace',
    nexgrid: '3 to 6 weeks from kickoff to production launch',
    traditionalAgency: '3 to 6 months of committee reviews and slide decks',
    cheapTemplates: 'Rushed in days, followed by weeks fixing broken layouts',
  },
];

/** Client questions answered in the FAQ accordion. */
export const agencyFaqs: FaqItem[] = [
  {
    question: 'How much does a new website typically cost?',
    answer:
      'Most custom business websites range between ETB 35,000 and ETB 65,000 ($280–$520 USD) depending on page count and features. E-commerce stores with Telebirr/Chapa payments and custom portals range from ETB 75,000 to ETB 140,000 ($600–$1,120 USD). Every project starts with a fixed itemized quote upfront.',
  },
  {
    question: 'How long does the entire website build take?',
    answer:
      'Standard business and marketing websites ship in 3 to 4 weeks. Larger e-commerce stores and custom web portals take 5 to 7 weeks. We share a clear milestone calendar at kickoff and send interactive previews every week.',
  },
  {
    question: 'Do I completely own my website once it is finished?',
    answer:
      'Yes, 100%. NexGrid hands over complete ownership of your source code repository, domain registrar, and hosting accounts. You are never locked into a proprietary platform.',
  },
  {
    question: 'Can my team edit text, images, and blog posts easily?',
    answer:
      'Yes. We wire a straightforward content editor tailored to your pages so your team can update copy, swap photography, and publish articles without touching code, paired with short walkthrough videos.',
  },
  {
    question: 'Do you integrate Ethiopian and international payment gateways?',
    answer:
      'Yes. We integrate Telebirr, Chapa, and CBE Birr for local customers alongside Stripe and international card checkouts for global buyers.',
  },
  {
    question: 'What happens after the website launches?',
    answer:
      'Every project includes 30 days of complimentary post-launch warranty support. We handle bugs, minor visual tweaks, and questions at no extra cost. Ongoing maintenance plans are completely optional afterward.',
  },
];

/** Base ETB pricing and delivery duration presets for the interactive estimator. */
export const pricingPresets: Record<ProjectCategory, PricingPreset> = {
  marketing: {
    title: 'Business & Marketing Website',
    basePriceEtb: 45000,
    baseDays: 24,
    description:
      'Ideal for professional services, consultancies, and growing companies seeking a crisp, high-converting web presence.',
  },
  ecommerce: {
    title: 'E-Commerce Online Store',
    basePriceEtb: 85000,
    baseDays: 38,
    description:
      'Complete online storefront with fast product browsing, mobile checkout, Telebirr/Chapa/Stripe support, and order notifications.',
  },
  webapp: {
    title: 'Custom Client Portal or Web App',
    basePriceEtb: 115000,
    baseDays: 48,
    description:
      'Tailored software with client logins, self-serve dashboards, automated PDF documents, and internal admin workflows.',
  },
  redesign: {
    title: 'Website Redesign & Speed Makeover',
    basePriceEtb: 35000,
    baseDays: 18,
    description:
      'Transform a slow, dated site into a sub-second modern web asset while preserving your hard-earned Google rankings.',
  },
};

/** Portfolio case studies showcased in the work section. */
export const portfolioProjects: ProjectWork[] = [
  {
    id: 'aura-capital-web',
    title: 'Aura Capital Partners',
    category: 'marketing',
    categoryLabel: 'Corporate Website',
    highlightBadge: '0.48s Load Time',
    subtitle: 'Institutional investment firm web experience with interactive deal showcase',
    headline: 'Positioning an investment firm with a calm, high-speed digital presence.',
    description:
      'Aura Capital needed an executive website that built immediate credibility with international investors. We delivered a refined editorial layout featuring sharp typographic pacing, instant filtering across portfolio deals, and gated investor briefings.',
    imageUrl: auraImg,
    imageAlt: 'Laptop displaying the Aura Capital Partners corporate investment website on a marble desk',
    featuredQuote:
      'NexGrid delivered a website that immediately strengthened our credibility with global partners and institutional investors.',
    quoteAuthor: 'Managing Partner, Aura Capital Partners',
    metrics: [
      { label: 'Load Speed', value: '0.48s' },
      { label: 'Investor Inquiries', value: '+180%' },
      { label: 'Lighthouse', value: '99/100' },
      { label: 'Bounce Rate', value: '-44%' },
    ],
    deliverables: [
      'Clean corporate art direction and custom type scale',
      'Interactive portfolio showcase with instant category filters',
      'Global edge caching for sub-second load speeds',
      'Gated investor briefing downloads and contact routing',
      'Complete code ownership and deployment documentation',
    ],
    techStack: ['React', 'Tailwind CSS', 'Next.js', 'Cloudflare Edge', 'TypeScript'],
  },
  {
    id: 'solis-retail-store',
    title: 'Solis Apparel & Lifestyle',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce Store',
    highlightBadge: 'Telebirr & Stripe',
    subtitle: 'Mobile-first catalog with fast slide-out cart and local payment checkout',
    headline: 'Streamlined mobile shopping that cut cart drop-off and expanded local payments.',
    description:
      'Replaced a slow template storefront with a custom headless shopping experience featuring instant product browsing, Telebirr, Chapa, CBE Birr, and Stripe card checkouts, plus automated SMS and email order receipts.',
    imageUrl: solisImg,
    imageAlt: 'Smartphone and tablet showing the Solis minimalist apparel e-commerce storefront',
    featuredQuote:
      'Our mobile conversion rate jumped within the first two weeks of moving onto the new storefront.',
    quoteAuthor: 'Operations Lead, Solis Apparel',
    metrics: [
      { label: 'Mobile Orders', value: '+142%' },
      { label: 'Load Speed', value: '0.62s' },
      { label: 'Cart Drop-off', value: '-38%' },
      { label: 'Repeat Buyers', value: '2.4x' },
    ],
    deliverables: [
      'Frictionless slide-out cart drawer and quick quantity updates',
      'Telebirr, Chapa, CBE Birr, and Stripe payment integrations',
      'High-resolution product variant galleries',
      'Automated inventory tracking and delivery calculations',
      'Instant email and SMS order confirmations',
    ],
    techStack: ['React', 'Tailwind CSS', 'Stripe', 'Telebirr API', 'Node.js'],
  },
  {
    id: 'vanguard-client-portal',
    title: 'Vanguard Operations Portal',
    category: 'webapp',
    categoryLabel: 'Client Portal',
    highlightBadge: '30+ hrs/wk Saved',
    subtitle: 'Self-service customer dashboard replacing manual email and billing threads',
    headline: 'Consolidated onboarding, invoice tracking, and document sharing into one secure hub.',
    description:
      'Vanguard handled hundreds of daily email and messaging threads for project status and billing. We built a secure portal where clients upload files, download tax invoices, review milestones, and submit approvals directly.',
    imageUrl: vanguardImg,
    imageAlt: 'Desktop monitor displaying the Vanguard client self-service portal dashboard',
    featuredQuote:
      'Saved our team over 30 hours every week by cutting out manual document back-and-forth.',
    quoteAuthor: 'Director of Operations, Vanguard',
    metrics: [
      { label: 'Time Saved', value: '30+ hrs/wk' },
      { label: 'Satisfaction', value: '99.4%' },
      { label: 'Turnaround', value: '4x faster' },
      { label: 'Encryption', value: 'TLS / AES' },
    ],
    deliverables: [
      'Passwordless sign-in and role-based client dashboards',
      'Automated PDF invoice and receipt generation',
      'Encrypted document upload vault with version history',
      'Real-time project milestone progress tracking',
      'Internal staff review and approval console',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'AWS S3'],
  },
  {
    id: 'zenith-speed-redesign',
    title: 'Zenith Advisory Redesign',
    category: 'redesign',
    categoryLabel: 'Website Redesign',
    highlightBadge: '100 Lighthouse',
    subtitle: 'Rebuilding a 6.2-second legacy WordPress site into a sub-second leader',
    headline: 'Full speed and visual overhaul while protecting every existing search ranking.',
    description:
      'Zenith was losing leads to an outdated, plugin-heavy WordPress installation. We rebuilt the platform cleanly from scratch with full 301 redirect mapping and structured data, reaching a 100 Google Lighthouse performance score.',
    imageUrl: zenithImg,
    imageAlt: 'Laptop showing the redesigned Zenith Advisory website on a bright white desk',
    featuredQuote:
      'Our organic search rankings rose across the board within 30 days of launching the new build.',
    quoteAuthor: 'Founder, Zenith Advisory',
    metrics: [
      { label: 'Load Speed', value: '0.55s' },
      { label: 'Lighthouse', value: '100/100' },
      { label: 'Search Traffic', value: '+215%' },
      { label: 'Bounce Rate', value: '-52%' },
    ],
    deliverables: [
      'Crisp modern design aligned with advisory positioning',
      'Full migration off legacy WordPress plugins and themes',
      'Complete 301 redirect map with zero broken URLs',
      'Schema.org structured data and Search Console setup',
      'Cross-device testing across 15+ screen sizes',
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Vercel Edge', 'Schema.org'],
  },
];
