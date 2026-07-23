import React, { useState } from 'react';
import {
  ShieldCheck,
  Bell,
  Sparkles,
  FileText,
  Zap,
  Lock,
  Globe,
  ArrowRight,
  CheckCircle2,
  Users,
  Play,
  KeyRound,
  LogIn,
  Layers,
  Clock,
  Building2,
  MessageSquare,
  Check,
  X,
  Server,
  FileCheck,
  Cpu,
  Mail,
  Send,
  Database,
  Eye,
  Shield,
  FileCode,
} from 'lucide-react';
import { subscriptionPlans } from '../../data/collectDocInitialData';

interface LandingPageProps {
  onOpenAuth: (mode?: 'signin' | 'register' | 'client_pin') => void;
  onEnterDemoApp: (role?: 'firm' | 'client') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenAuth,
  onEnterDemoApp,
}) => {
  const [clientPinInput, setClientPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [infoModal, setInfoModal] = useState<'how_it_works' | 'security' | null>(null);

  const handleClientPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientPinInput.trim()) return;
    if (clientPinInput.trim().length < 3) {
      setPinError('Please enter a valid portal PIN code or intake key');
      return;
    }
    setPinError(null);
    onEnterDemoApp('client');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white flex flex-col">
      
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white text-xs font-semibold py-2 px-4 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse shrink-0" />
        <span>New in CollectDoc 3.0: WhatsApp & SMS Auto-Chaser Engine + AI File Inspection Guard</span>
        <button
          onClick={() => onOpenAuth('register')}
          className="ml-2 underline font-bold hover:text-orange-100 cursor-pointer"
        >
          Try 7 Days Free →
        </button>
      </div>

      {/* Main SaaS Navigation Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onEnterDemoApp('firm')}>
            <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center text-white font-bold shadow-lg shadow-orange-600/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base text-white tracking-tight flex items-center gap-1.5">
                CollectDoc<span className="text-orange-500">.ai</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium block -mt-0.5">Automated Client Document Portal</span>
            </div>
          </div>

          {/* Center Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#features" className="hover:text-orange-400 transition-colors">Features</a>
            <button onClick={() => setInfoModal('how_it_works')} className="hover:text-orange-400 transition-colors cursor-pointer">
              How It Works
            </button>
            <a href="#pricing" className="hover:text-orange-400 transition-colors">Pricing Plans</a>
            <button onClick={() => setInfoModal('security')} className="hover:text-orange-400 transition-colors cursor-pointer">
              Security & Compliance
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenAuth('signin')}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-orange-400" />
              <span>Firm Sign In</span>
            </button>

            <button
              onClick={() => onOpenAuth('register')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/20 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>Start 7-Day Free Trial</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex-1">
        
        {/* Glow Effects */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>Trusted by 1,400+ CPA Firms, Accounting Practices & Legal Advisors</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-tight">
          Collect Client Documents <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500">10x Faster</span> Without Nagging
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          The white-label client document collection portal. Send smart requests, automate reminders via WhatsApp, Email & SMS, and inspect uploaded files instantly with AI.
        </p>

        {/* CTA Button Group */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onEnterDemoApp('firm')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-bold text-sm shadow-xl shadow-orange-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Launch Live Firm Dashboard</span>
          </button>

          <button
            onClick={() => onOpenAuth('register')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Create Free Account</span>
          </button>
        </div>

        {/* Client Portal Quick PIN Access Banner */}
        <div className="mt-12 max-w-xl mx-auto p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl">
          <div className="flex items-center gap-2 mb-2 justify-center text-xs text-orange-400 font-bold">
            <KeyRound className="w-4 h-4" />
            <span>Are you a client submitting files for your advisor?</span>
          </div>
          
          <form onSubmit={handleClientPinSubmit} className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Enter 6-Digit Portal PIN / Intake Key"
              value={clientPinInput}
              onChange={(e) => setClientPinInput(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 outline-none font-mono tracking-wider"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all cursor-pointer border border-slate-700 shrink-0"
            >
              Open Client Portal
            </button>
          </form>
          {pinError && <p className="text-[11px] text-red-400 mt-2 text-center">{pinError}</p>}
        </div>

      </section>

      {/* Feature Highlights Grid */}
      <section id="features" className="py-16 bg-slate-950/60 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">Built for High-Velocity Firms</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">Everything You Need to Collect & Verify Docs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-orange-500/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Multi-Channel Auto-Chaser</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automatically remind clients on your custom schedule via Email, WhatsApp Business & SMS. Escalates gently until files are uploaded.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-orange-500/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">AI File OCR Inspection</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Instantly check uploaded files for missing signatures, expired tax years, corrupted pages, or password locks before your team reviews them.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-orange-500/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">White-Label Client Portal</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Zero app downloads or logins required for clients. Drag-and-drop file upload on phone or desktop with your firm's domain & logo.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-slate-900/40 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">Simple 4-Step Process</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">How CollectDoc AI Works</h2>
            <p className="text-xs text-slate-400 mt-2">From request creation to AI-verified document intake in minutes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 relative">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 font-black text-sm flex items-center justify-center">
                1
              </div>
              <h3 className="text-sm font-bold text-white">Create Intake Checklist</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Select a pre-built CPA template or create a custom list of required documents for your client.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 relative">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 font-black text-sm flex items-center justify-center">
                2
              </div>
              <h3 className="text-sm font-bold text-white">Share Portal Link</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Send your client a white-labeled intake link or 6-digit portal PIN code. Zero login or app install needed.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 relative">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-black text-sm flex items-center justify-center">
                3
              </div>
              <h3 className="text-sm font-bold text-white">Automated Auto-Chaser</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                CollectDoc automatically nudges clients via Email, WhatsApp & SMS until all files are uploaded.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 relative">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 font-black text-sm flex items-center justify-center">
                4
              </div>
              <h3 className="text-sm font-bold text-white">AI OCR Guard Verification</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Uploaded PDFs and images are instantly inspected for completeness, signatures, and freshness before filing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Compliance Section */}
      <section id="security" className="py-20 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Bank-Grade Data Defense</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Security & Compliance Built-In</h2>
            <p className="text-xs text-slate-400 mt-2">Protecting sensitive tax records, legal retainers, and client financial data.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">256-Bit AES Encryption</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                All client document uploads are encrypted at rest using AES-256 and transmitted exclusively over enforced TLS 1.3 tunnels.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">SOC2 & HIPAA Compliant</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Infrastructure audited annually for SOC2 Type II compliance, satisfying strict IRS Pub 4557 & HIPAA document privacy rules.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
                <FileCode className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Audit Trails & Purge Controls</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tamper-proof event logs record every file upload, download, and AI inspection with configurable automated document purge schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">Transparent SaaS Pricing</span>
          <h2 className="text-3xl font-extrabold text-white mt-2">Pick the Right Plan for Your Firm</h2>
          <p className="text-xs text-slate-400 mt-2">All plans include a 14-day free trial. Upgrade or cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subscriptionPlans.map((plan) => (
            <div
              key={plan.id}
              className={`p-6 rounded-2xl border flex flex-col justify-between relative transition-all ${
                plan.recommended
                  ? 'bg-slate-900 border-orange-500/60 shadow-2xl shadow-orange-500/10'
                  : 'bg-slate-900/60 border-slate-800'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-orange-600 text-white text-[10px] font-bold tracking-wide">
                  MOST POPULAR FOR CPAS
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{plan.documentScansPerMonth} AI inspections / month</p>

                <div className="mt-4 mb-6">
                  <span className="text-4xl font-extrabold text-white">${plan.priceMonthly}</span>
                  <span className="text-slate-400 text-xs"> / month</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-800/80">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-slate-300 text-xs">
                      <Check className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onOpenAuth('register')}
                className={`mt-8 w-full py-3 rounded-xl font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                  plan.recommended
                    ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-orange-600/20'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                }`}
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-orange-500" />
            <span className="text-slate-300 font-bold">CollectDoc AI SaaS Platform</span>
          </div>
          <p>© 2026 CollectDoc.ai Inc. All Rights Reserved. Bank-grade SOC2 & HIPAA Compliant Data Security.</p>
        </div>
      </footer>

      {/* Info Modal: How It Works */}
      {infoModal === 'how_it_works' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative space-y-5">
            <button
              onClick={() => setInfoModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 hover:bg-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">How CollectDoc AI Automates Document Collection</h3>
                <p className="text-xs text-slate-400">Step-by-step white-label workflow for accounting firms & legal advisors</p>
              </div>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="w-6 h-6 rounded bg-orange-600 text-white font-bold flex items-center justify-center text-xs shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-white text-sm">Create Intake Checklist</h4>
                  <p className="text-slate-400 mt-0.5">Select a pre-made template or specify custom files (W-9s, Bank Statements, ID proofs) with required formats and due dates.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="w-6 h-6 rounded bg-orange-600 text-white font-bold flex items-center justify-center text-xs shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-white text-sm">Send Portal Link or PIN Code</h4>
                  <p className="text-slate-400 mt-0.5">Clients receive a secure link or enter their 6-digit portal PIN. No account registration or app installation required for clients.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="w-6 h-6 rounded bg-orange-600 text-white font-bold flex items-center justify-center text-xs shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-white text-sm">Automated Multi-Channel Reminders</h4>
                  <p className="text-slate-400 mt-0.5">If files aren't uploaded, CollectDoc sends polite automated nudges across Email, WhatsApp Business & SMS according to your custom schedule.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="w-6 h-6 rounded bg-orange-600 text-white font-bold flex items-center justify-center text-xs shrink-0">4</div>
                <div>
                  <h4 className="font-bold text-white text-sm">AI OCR Inspection & Cloud Sync</h4>
                  <p className="text-slate-400 mt-0.5">AI OCR scans uploaded files for valid dates, missing signatures, or blurriness. Verified files sync directly to Google Drive, Dropbox, or QuickBooks.</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => { setInfoModal(null); onOpenAuth('register'); }}
                className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs cursor-pointer shadow-lg shadow-orange-600/20"
              >
                Start 7-Day Free Trial
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Info Modal: Security & Compliance */}
      {infoModal === 'security' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative space-y-5">
            <button
              onClick={() => setInfoModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 hover:bg-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Bank-Grade Data Protection & Compliance</h3>
                <p className="text-xs text-slate-400">Security architecture designed for professional CPA practices & law firms</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                  <Lock className="w-4 h-4" />
                  <span>256-Bit AES & TLS 1.3</span>
                </div>
                <p className="text-[11px] text-slate-400">End-to-end encryption in transit and at rest with cloud key rotation.</p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-sky-400">
                  <Shield className="w-4 h-4" />
                  <span>SOC 2 Type II Certified</span>
                </div>
                <p className="text-[11px] text-slate-400">Audited operational controls verifying data privacy and system availability.</p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-400">
                  <FileCheck className="w-4 h-4" />
                  <span>HIPAA & IRS Pub 4557</span>
                </div>
                <p className="text-[11px] text-slate-400">Meets tax industry standards for safeguarding taxpayer digital information.</p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-orange-400">
                  <Database className="w-4 h-4" />
                  <span>Audit Logs & Purge Rules</span>
                </div>
                <p className="text-[11px] text-slate-400">Comprehensive access logging and automated data retention schedules.</p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setInfoModal(null)}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs cursor-pointer"
              >
                Close Security Specs
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
