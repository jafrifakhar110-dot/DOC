import { ClientIntake } from '../types';

export const initialClientIntakes: ClientIntake[] = [
  {
    id: 'intake-101',
    clientName: 'Marcus Vance',
    companyName: 'Apex Logistics LLC',
    clientEmail: 'marcus@apexlogistics.com',
    clientPhone: '+1 (555) 382-9102',
    status: 'overdue',
    dueDate: '2026-07-20',
    createdAt: '2026-07-10',
    portalAccessKey: 'apex-9921',
    chasingSchedule: {
      emailRemindersSent: 3,
      smsRemindersSent: 2,
      lastChasedAt: '2 hours ago',
      nextScheduledChase: 'Tomorrow at 9:00 AM'
    },
    documents: [
      {
        id: 'doc-1',
        name: 'Signed W-9 Tax Form (2024/2025)',
        description: 'IRS Form W-9 signed by authorized manager',
        status: 'verified',
        uploadedFileName: 'W9_Apex_Logistics_Signed.pdf',
        uploadedAt: '2026-07-12',
        fileSize: '1.2 MB',
        aiVerificationNote: 'Verified: Valid TIN/EIN match and handwritten signature detected.',
        requiredFormat: 'PDF'
      },
      {
        id: 'doc-2',
        name: 'Q3 & Q4 Bank Statements',
        description: 'Official monthly statements for checking ending in #4092',
        status: 'flagged',
        uploadedFileName: 'Q3_Statement_Scan.pdf',
        uploadedAt: '2026-07-18',
        fileSize: '3.8 MB',
        aiVerificationNote: 'Flagged by AI Guard: Missing December page 3 & document is password-encrypted.',
        requiredFormat: 'PDF'
      },
      {
        id: 'doc-3',
        name: 'Signed Client Engagement Agreement',
        description: '2026 Accounting & Tax Advisory Service Contract',
        status: 'uploaded',
        uploadedFileName: 'Engagement_Letter_v2.pdf',
        uploadedAt: '1 hour ago',
        fileSize: '850 KB',
        aiVerificationNote: 'Uploaded: Pending manual CPA signature verification.',
        requiredFormat: 'PDF'
      },
      {
        id: 'doc-4',
        name: 'Articles of Organization & EIN Notice',
        description: 'State registration document & CP575 IRS letter',
        status: 'pending',
        requiredFormat: 'PDF or JPEG'
      }
    ]
  },
  {
    id: 'intake-102',
    clientName: 'Sarah Jenkins',
    companyName: 'Vanguard Partners Law',
    clientEmail: 'sjenkins@vanguardlaw.com',
    clientPhone: '+1 (555) 819-4021',
    status: 'in_progress',
    dueDate: '2026-07-25',
    createdAt: '2026-07-18',
    portalAccessKey: 'vanguard-4012',
    chasingSchedule: {
      emailRemindersSent: 1,
      smsRemindersSent: 1,
      lastChasedAt: 'Yesterday',
      nextScheduledChase: 'July 24 at 10:00 AM'
    },
    documents: [
      {
        id: 'doc-201',
        name: "Government Issued Photo ID (Driver's License / Passport)",
        description: 'Front and back photo of authorized legal representative',
        status: 'verified',
        uploadedFileName: 'Sarah_Jenkins_DriversLicense.png',
        uploadedAt: '2026-07-19',
        fileSize: '2.4 MB',
        aiVerificationNote: 'Verified: Unexpired state driver license, match with entity owner.',
        requiredFormat: 'PNG, JPEG or PDF'
      },
      {
        id: 'doc-202',
        name: 'Proof of Business Address Utility Bill',
        description: 'Recent electric, water, or internet bill within last 90 days',
        status: 'flagged',
        uploadedFileName: 'Comcast_Bill_2023.pdf',
        uploadedAt: '2026-07-20',
        fileSize: '1.1 MB',
        aiVerificationNote: 'Flagged by AI: Document statement date is Nov 2023 (Older than 90 days required limit).',
        requiredFormat: 'PDF'
      },
      {
        id: 'doc-203',
        name: 'Retainer Deposit Wire Receipt',
        description: 'Bank confirmation of legal escrow retainer payment',
        status: 'verified',
        uploadedFileName: 'Wire_Confirmation_Escrow.pdf',
        uploadedAt: '2026-07-21',
        fileSize: '420 KB',
        aiVerificationNote: 'Verified: Amount matches retainer clause $5,000.00.',
        requiredFormat: 'PDF'
      }
    ]
  },
  {
    id: 'intake-103',
    clientName: 'David Sterling',
    companyName: 'Horizon E-commerce Brands',
    clientEmail: 'david@horizonbrands.io',
    clientPhone: '+1 (555) 902-1144',
    status: 'completed',
    dueDate: '2026-07-15',
    createdAt: '2026-07-01',
    portalAccessKey: 'horizon-1102',
    chasingSchedule: {
      emailRemindersSent: 2,
      smsRemindersSent: 0,
      lastChasedAt: '2026-07-14',
      nextScheduledChase: 'None (Completed)'
    },
    documents: [
      {
        id: 'doc-301',
        name: 'Form 1120-S Corporate Tax Return 2024',
        status: 'verified',
        uploadedFileName: '1120S_Horizon_2024_Final.pdf',
        uploadedAt: '2026-07-14',
        fileSize: '4.5 MB',
        aiVerificationNote: 'Verified: Complete 14-page federal tax filing.',
        requiredFormat: 'PDF'
      },
      {
        id: 'doc-302',
        name: 'Stripe Annual Gross Sales Report',
        status: 'verified',
        uploadedFileName: 'Stripe_1099K_2024.pdf',
        uploadedAt: '2026-07-14',
        fileSize: '980 KB',
        aiVerificationNote: 'Verified: Matches reported gross receipts.',
        requiredFormat: 'PDF'
      },
      {
        id: 'doc-303',
        name: 'Schedule K-1 Partner Allocation',
        status: 'verified',
        uploadedFileName: 'K1_Sterling_David.pdf',
        uploadedAt: '2026-07-14',
        fileSize: '620 KB',
        aiVerificationNote: 'Verified: Signed and dated.',
        requiredFormat: 'PDF'
      }
    ]
  },
  {
    id: 'intake-104',
    clientName: 'Elena Rostova',
    companyName: 'Nexus Creative Agency',
    clientEmail: 'elena@nexuscreative.co',
    clientPhone: '+1 (555) 471-9980',
    status: 'overdue',
    dueDate: '2026-07-19',
    createdAt: '2026-07-12',
    portalAccessKey: 'nexus-7721',
    chasingSchedule: {
      emailRemindersSent: 4,
      smsRemindersSent: 3,
      lastChasedAt: '5 hours ago',
      nextScheduledChase: 'Today at 6:00 PM'
    },
    documents: [
      {
        id: 'doc-401',
        name: 'Independent Contractor W-9 Form',
        description: 'Required prior to initiating Q3 retainer payout',
        status: 'pending',
        requiredFormat: 'PDF'
      },
      {
        id: 'doc-402',
        name: 'Direct Deposit ACH Authorization Form',
        description: 'Voided check or official bank letter with routing #',
        status: 'pending',
        requiredFormat: 'PDF or PNG'
      },
      {
        id: 'doc-403',
        name: 'Master Service Agreement & Mutual NDA',
        description: 'Signed client services contract',
        status: 'pending',
        requiredFormat: 'PDF'
      }
    ]
  }
];

export const defaultUserAccount = {
  id: 'user-001',
  name: 'Sarah Jenkins, CPA',
  email: 's.jenkins@apextax.com',
  role: 'firm_admin' as const,
  firmName: 'Apex Tax & Financial Advisory',
  planTier: 'professional' as const,
  trialDaysLeft: 14,
  docScansUsed: 42,
  docScansLimit: 500,
};

export const subscriptionPlans = [
  {
    id: 'plan-starter',
    name: 'Starter Firm',
    priceMonthly: 49,
    priceAnnual: 39,
    documentScansPerMonth: 100,
    activeIntakesLimit: 15,
    features: [
      'Up to 15 Active Client Document Intakes',
      'Automated Email Reminders (Auto-Chaser)',
      '100 AI OCR Document Inspections / mo',
      'Standard Client Portal Link',
      'Google Drive & Dropbox Storage Sync',
      'Email Support',
    ],
  },
  {
    id: 'plan-pro',
    name: 'Professional CPA',
    priceMonthly: 119,
    priceAnnual: 99,
    documentScansPerMonth: 500,
    activeIntakesLimit: 100,
    recommended: true,
    features: [
      'Up to 100 Active Client Intakes',
      'Multi-Channel Auto-Chaser (Email + WhatsApp + SMS)',
      '500 AI OCR Document Inspections / mo',
      'Custom White-Label Portal Domain & Firm Logo',
      'Real-Time QuickBooks & Xero Sync',
      'Automated Document Escalation Sequence',
      'Priority 24/7 VIP Support',
    ],
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise Advisory',
    priceMonthly: 299,
    priceAnnual: 249,
    documentScansPerMonth: 2500,
    activeIntakesLimit: 1000,
    features: [
      'Unlimited Active Client Intakes',
      'Dedicated Custom SMTP & WhatsApp API Channel',
      '2,500 AI OCR Document Inspections / mo',
      'Multi-Staff Role & Permissions Control',
      'Custom API & Zapier Webhook Integrations',
      'Dedicated Customer Success Manager & SLA',
      'SOC2 Type II & HIPAA Compliance Documentation',
    ],
  },
];

export const defaultAppSettings = {
  // Auto-Chaser Engine Settings
  autoChasingEnabled: true,
  chaseFrequency: 'every_2_days' as const,
  chaseFrequencyDays: 2,
  autoEscalation: true, // Email -> WhatsApp -> SMS -> Voice Call
  preferredSendTime: '09:00',
  skipWeekends: true,
  stopChasingOnUpload: true,
  maxRemindersCount: 5,

  // Custom Channels & Sender Info
  senderEmail: 'reminders@collectdoc.ai',
  senderName: 'CollectDoc Automated Reminders',
  smtpServer: 'smtp.sendgrid.net (Port 587)',
  whatsappNumber: '+1 (800) 555-0199',
  whatsappApiKey: 'wa_live_sec_892314981273918273',
  smsSenderNumber: '+1 (888) 392-1029',
  emailSignature: 'Best regards,\nClient Intake Team\nPowered by CollectDoc AI',

  // Client Portal & Branding Settings
  customDomain: 'docs.yourfirm.com',
  linkExpirationDays: 30,
  requirePortalPin: false,
  portalPinCode: '2026',
  firmName: 'CollectDoc Advisory Services',
  firmLogoUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=120&q=80',
  primaryThemeColor: '#ea580c', // Orange-600

  // AI Verification Guard Settings
  aiInspectionEnabled: true,
  autoFlagOldDocs: true,
  maxDocAgeDays: 90,
  minOcrConfidence: 90,
  strictnessLevel: 'standard' as const,
  allowedFormats: ['PDF', 'PNG', 'JPEG', 'XLSX', 'DOCX'],

  // Integrations & Storage Sync
  cloudSyncProvider: 'google_drive' as const,
  cloudFolderRoute: 'Google Drive / Client Intakes / 2026',
  accountingSoftware: 'quickbooks' as const,
  webhookUrl: 'https://hooks.zapier.com/hooks/catch/91823/collectdoc/',
  slackNotificationWebhook: 'https://hooks.slack.com/services/T00/B00/X00',
};

