export type AppCategoryId =
  | 'affiliate-creator'
  | 'finance-money'
  | 'education-teacher'
  | 'business-umkm'
  | 'productivity-career';

export type PricingFilterType = 'all' | 'free' | 'paid';

export type LaunchStatus = 'Demo Interaktif' | 'Akses Awal (Beta)' | 'Segera Hadir';

export interface AppCategory {
  id: AppCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface DemoPreset {
  id: string;
  label: string;
  inputLabel: string;
  inputValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  outputTitle: string;
  outputSections: {
    heading: string;
    content: string;
  }[];
}

export interface AiApplication {
  id: string;
  slug: string;
  name: string;
  shortTagline: string;
  categoryId: AppCategoryId;
  categoryLabel: string;
  description: string;
  longDescription: string;
  features: string[];
  pricingTier: 'free' | 'paid';
  pricingLabel: string;
  launchStatus: LaunchStatus;
  /** Clearly separates interactive UI simulation from live production AI backend */
  isProductionOperational: boolean;
  targetUsers: string[];
  estimatedTimeSaved: string;
  iconKey: 'megaphone' | 'wallet' | 'graduation-cap' | 'store' | 'briefcase';
  accentColor: string;
  demoPresets: DemoPreset[];
}

export interface PricingPlan {
  id: 'free' | 'starter' | 'pro' | 'business';
  name: string;
  audienceLabel: string;
  monthlyPriceIdr: number;
  annualMonthlyPriceIdr: number;
  monthlyCreditsLimit: string;
  appAccessSummary: string;
  projectLimit: string;
  features: string[];
  ctaLabel: string;
  isRecommended?: boolean;
}

export interface SampleTestimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  imagePath: string;
  quote: string;
  beforeAfterSummary: string;
  relatedApp: string;
  isSampleDemo: true;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface WaitlistRegistrationInput {
  fullName: string;
  email: string;
  whatsapp: string;
  userSegment: string;
  interestedAppId: string;
  selectedPlanId: PricingPlan['id'];
}

export interface WaitlistRegistrationRecord extends WaitlistRegistrationInput {
  id: string;
  createdAt: string;
  status: 'registered_demo';
}

/**
 * Future SaaS Extension Interfaces
 * Ready for PostgreSQL / Supabase, Auth, Midtrans/Xendit billing, and Credit Metering.
 */
export interface SaasUserProfile {
  uid: string;
  email: string;
  displayName: string;
  activePlanId: PricingPlan['id'];
  remainingMonthlyCredits: number;
  monthlyCreditQuota: number;
}

export interface SaasPlatformAdapter {
  submitWaitlistRegistration(
    input: WaitlistRegistrationInput
  ): Promise<WaitlistRegistrationRecord>;
  listWaitlistRegistrations(): Promise<WaitlistRegistrationRecord[]>;
}
