export interface RedditPost {
  id: string;
  title: string;
  subreddit: string;
  author: string;
  score: number;
  numComments: number;
  url: string;
  selftext: string;
  createdUtc: number;
  category: string;
}

export interface PainPoint {
  id: string;
  title: string;
  category: 'b2b-saas' | 'productivity' | 'marketing' | 'e-commerce' | 'freelance' | 'dev-tools' | 'operations';
  subreddit: string;
  sourcePostTitle: string;
  sourcePostUrl: string;
  userQuote: string;
  painScore: number; // 1 - 10
  willingnessToPay: 'High ($99+/mo)' | 'Medium ($29-$99/mo)' | 'Low (<$29/mo)';
  targetPersona: string;
  marketSizeEstimate: string; // e.g. "$120M TAM"
  existingSolutionsFail: string;
  upvotesCount: number;
  commentsCount: number;
  suggestedSaasName?: string;
  suggestedSaasTagline?: string;
  suggestedSaasType?: string;
}

export interface SaasFeature {
  name: string;
  description: string;
  isMvp: boolean;
  type: 'core' | 'automation' | 'analytics' | 'integration';
}

export interface PricingTier {
  name: string;
  price: string;
  billingPeriod: 'monthly' | 'annual';
  targetAudience: string;
  features: string[];
}

export interface GtmStrategy {
  redditTargetSubreddits: string[];
  launchHookPost: string;
  dmStrategy: string;
  first100CustomersPlan: string[];
  keyCompetitors: string[];
  differentiationAngle: string;
}

export interface SaasBlueprint {
  id: string;
  problemId: string;
  productName: string;
  tagline: string;
  elevatorPitch: string;
  targetPersona: string;
  problemStatement: string;
  valueProposition: string;
  techStack: {
    frontend: string;
    backend: string;
    database: string;
    aiOrThirdParty: string;
  };
  features: SaasFeature[];
  pricingTiers: PricingTier[];
  gtmStrategy: GtmStrategy;
  estimatedMonthlyRevenue3Months: string;
  prototypeConfig?: {
    type: 'keyword-lead-finder' | 'feedback-annotator' | 'transcript-parser' | 'cart-recovery-builder' | 'generic-saas-tool';
    primaryActionText: string;
    inputLabel: string;
    placeholderText: string;
    defaultSampleData: any;
  };
}

export interface ResearchQuery {
  subreddit?: string;
  keyword?: string;
  category?: string;
}

// CollectDoc AI Types
export type DocumentStatus = 'pending' | 'uploaded' | 'verified' | 'flagged';

export interface DocumentItem {
  id: string;
  name: string;
  description?: string;
  status: DocumentStatus;
  uploadedFileName?: string;
  uploadedAt?: string;
  fileSize?: string;
  aiVerificationNote?: string;
  requiredFormat?: string;
  fileUrl?: string;
  fileType?: string;
}

export interface ClientIntake {
  id: string;
  clientName: string;
  companyName: string;
  clientEmail: string;
  clientPhone: string;
  status: 'pending' | 'in_progress' | 'overdue' | 'completed';
  dueDate: string;
  createdAt: string;
  documents: DocumentItem[];
  chasingSchedule: {
    emailRemindersSent: number;
    smsRemindersSent: number;
    lastChasedAt?: string;
    nextScheduledChase?: string;
  };
  portalAccessKey: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'firm_admin' | 'staff' | 'client';
  firmName: string;
  planTier: 'free_trial' | 'professional' | 'enterprise';
  trialDaysLeft: number;
  docScansUsed: number;
  docScansLimit: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  documentScansPerMonth: number;
  activeIntakesLimit: number;
  features: string[];
  recommended?: boolean;
}

export interface AppSettings {
  // Auto-Chaser Engine Settings
  autoChasingEnabled: boolean;
  chaseFrequency: 'daily' | 'every_2_days' | 'every_3_days' | 'custom';
  chaseFrequencyDays: number;
  autoEscalation: boolean;
  preferredSendTime: string;
  skipWeekends: boolean;
  stopChasingOnUpload: boolean;
  maxRemindersCount: number;

  // Custom Channels & Sender Info
  senderEmail: string;
  senderName: string;
  smtpServer: string;
  whatsappNumber: string;
  whatsappApiKey: string;
  smsSenderNumber: string;
  emailSignature: string;

  // Client Portal & Branding Settings
  customDomain: string;
  linkExpirationDays: number;
  requirePortalPin: boolean;
  portalPinCode: string;
  firmName: string;
  firmLogoUrl: string;
  primaryThemeColor: string;

  // AI Verification Guard Settings
  aiInspectionEnabled: boolean;
  autoFlagOldDocs: boolean;
  maxDocAgeDays: number;
  minOcrConfidence: number;
  strictnessLevel: 'strict' | 'standard' | 'relaxed';
  allowedFormats: string[];

  // Integrations & Storage Sync
  cloudSyncProvider: 'none' | 'google_drive' | 'dropbox' | 'onedrive';
  cloudFolderRoute: string;
  accountingSoftware: 'none' | 'quickbooks' | 'xero' | 'freshbooks';
  webhookUrl: string;
  slackNotificationWebhook: string;
}

