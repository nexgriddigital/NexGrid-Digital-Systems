/**
 * Core domain types for NexGrid Digital Solutions.
 */

/** Supported project engagement categories across services, portfolio, and pricing. */
export type ProjectCategory = 'marketing' | 'ecommerce' | 'webapp' | 'redesign';

/** Portfolio filter tabs including the aggregate 'all' view. */
export type PortfolioFilter = 'all' | ProjectCategory;

/** Page volume tier used by the interactive cost estimator. */
export type PageScope = 'starter' | 'medium' | 'enterprise';

/** Supported quote display currencies in the estimator. */
export type EstimateCurrency = 'ETB' | 'USD';

/** Available navigation tabs inside the Admin CMS dashboard. */
export type AdminTabId = 'copy' | 'blog' | 'media' | 'leads' | 'security';

/** Service capability offering displayed in the services grid. */
export interface ServiceCapability {
  id: string;
  number: string;
  title: string;
  headline: string;
  description: string;
  deliverables: string[];
  typicalTimeline: string;
  idealFor: string;
  impactMetric: string;
}

/** Single step in the three-phase client onboarding and delivery timeline. */
export interface ClientStep {
  number: string;
  title: string;
  timing: string;
  description: string;
}

/** Standard studio commitment included with every build. */
export interface ClientGuarantee {
  title: string;
  description: string;
}

/** Row in the competitive comparison table. */
export interface ComparisonPoint {
  feature: string;
  nexgrid: string;
  traditionalAgency: string;
  cheapTemplates: string;
}

/** Frequently asked question item. */
export interface FaqItem {
  question: string;
  answer: string;
}

/** Baseline price and schedule configuration for a project category. */
export interface PricingPreset {
  title: string;
  basePriceEtb: number;
  baseDays: number;
  description: string;
}

/** Optional feature toggles selected inside the project estimator. */
export interface EstimatorAddons {
  cms: boolean;
  authPortal: boolean;
  advancedSeo: boolean;
  apiIntegrations: boolean;
  expressDelivery: boolean;
}

/** Complete interactive state of the project cost estimator. */
export interface EstimatorState {
  projectType: ProjectCategory;
  pageScope: PageScope;
  currency: EstimateCurrency;
  addons: EstimatorAddons;
}

/** Serialized estimate summary forwarded to consultation booking and Telegram dispatch. */
export interface ConsultationEstimate {
  projectType: string;
  scopeLevel: string;
  estimatedPrice: string;
  estimatedWeeks: string;
  addonsList: string[];
  inclusions: string[];
}

/** Lead inquiry payload managed by the contact form. */
export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  estimatedBudget: string;
  targetTimeline: string;
  projectScopeNotes: string;
}

/** Portfolio case study card and detail modal payload. */
export interface ProjectWork {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  subtitle: string;
  headline: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  highlightBadge?: string;
  featuredQuote?: string;
  quoteAuthor?: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  techStack: string[];
}
