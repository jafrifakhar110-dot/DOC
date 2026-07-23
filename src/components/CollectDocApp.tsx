import React, { useState, useRef } from 'react';
import { CollectDocHeader } from './collectdoc/CollectDocHeader';
import { NewRequestModal } from './collectdoc/NewRequestModal';
import { ClientPortalView } from './collectdoc/ClientPortalView';
import { ChasingSequenceModal } from './collectdoc/ChasingSequenceModal';
import { DocVerificationModal } from './collectdoc/DocVerificationModal';
import { DocPreviewModal } from './collectdoc/DocPreviewModal';
import { SettingsModal } from './collectdoc/SettingsModal';
import { LandingPage } from './collectdoc/LandingPage';
import { AuthModal } from './collectdoc/AuthModal';
import { SubscriptionModal } from './collectdoc/SubscriptionModal';
import { initialClientIntakes, defaultAppSettings, defaultUserAccount } from '../data/collectDocInitialData';
import { ClientIntake, DocumentItem, AppSettings, UserAccount } from '../types';
import {
  FileText,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Search,
  Filter,
  ExternalLink,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Calendar,
  ChevronRight,
  Send,
  Plus,
  RefreshCw,
  Eye,
  UploadCloud,
  X,
  Settings,
  ArrowLeft,
} from 'lucide-react';

import { subscribeToIntakes, saveIntakeToFirestore, saveSettingsToFirestore, saveUserAccount, loadSettingsFromFirestore } from '../lib/firebaseService';

interface CollectDocAppProps {
  onOpenMarketResearch?: () => void;
}

export const CollectDocApp: React.FC<CollectDocAppProps> = () => {
  const [intakes, setIntakes] = useState<ClientIntake[]>(initialClientIntakes);
  const [appSettings, setAppSettings] = useState<AppSettings>(defaultAppSettings);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'overdue' | 'in_progress' | 'completed'>('all');

  // Real-time Firebase Firestore Sync
  React.useEffect(() => {
    if (!currentUser || currentUser.role === 'client') return;

    // Load initial settings from Firestore if available
    loadSettingsFromFirestore(currentUser.id).then((saved) => {
      if (saved) setAppSettings(saved);
    });

    // Subscribe to Firestore Intakes for this specific user
    const unsubscribe = subscribeToIntakes(currentUser.id, (realtimeIntakes) => {
      setIntakes(realtimeIntakes || []);
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [currentUser?.id]);

  // Modal States
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'register' | 'client_pin' | null>(null);

  const [activePortalIntake, setActivePortalIntake] = useState<ClientIntake | null>(null);
  const [activeChasingIntake, setActiveChasingIntake] = useState<ClientIntake | null>(null);
  const [activeVerifyDoc, setActiveVerifyDoc] = useState<{ intake: ClientIntake; doc: DocumentItem } | null>(null);
  const [previewDocData, setPreviewDocData] = useState<{ intake: ClientIntake; doc: DocumentItem } | null>(null);

  // Add Document Requirement Modal State
  const [addDocIntakeId, setAddDocIntakeId] = useState<string | null>(null);
  const [newDocName, setNewDocName] = useState('');
  const [newDocDesc, setNewDocDesc] = useState('');
  const [newDocFormat, setNewDocFormat] = useState('PDF');

  // Dashboard file upload refs
  const dashFileInputRef = useRef<HTMLInputElement | null>(null);
  const [dashTargetDoc, setDashTargetDoc] = useState<{ intakeId: string; docId: string } | null>(null);

  // Stats calculation
  const totalActive = intakes.filter((i) => i.status !== 'completed').length;
  const totalOverdue = intakes.filter((i) => i.status === 'overdue').length;
  const totalPendingDocs = intakes.reduce(
    (acc, item) => acc + item.documents.filter((d) => d.status !== 'verified').length,
    0
  );

  // Filtered Intakes
  const filteredIntakes = intakes.filter((item) => {
    const matchesSearch =
      item.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.clientEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.documents.some((d) => d.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'overdue'
        ? item.status === 'overdue'
        : statusFilter === 'in_progress'
        ? item.status === 'in_progress' || item.status === 'pending'
        : item.status === 'completed';

    return matchesSearch && matchesStatus;
  });

  // Handlers
  const handleAddNewIntake = (newIntake: ClientIntake) => {
    const intakeWithUser = { ...newIntake, userId: currentUser?.id };
    setIntakes((prev) => [intakeWithUser, ...prev]);
    setShowNewRequestModal(false);
    saveIntakeToFirestore(intakeWithUser, currentUser?.id);
  };

  const handleUpdateIntake = (updatedIntake: ClientIntake) => {
    const intakeWithUser = { ...updatedIntake, userId: currentUser?.id };
    setIntakes((prev) => prev.map((i) => (i.id === updatedIntake.id ? intakeWithUser : i)));
    saveIntakeToFirestore(intakeWithUser, currentUser?.id);
  };

  const handleSendChaseNow = (intakeId: string, customMessage: string) => {
    if (currentUser?.planTier === 'free_trial' && currentUser.trialDaysLeft <= 0) {
      setShowSubscriptionModal(true);
      return;
    }
    setIntakes((prev) =>
      prev.map((i) => {
        if (i.id === intakeId) {
          const updated = {
            ...i,
            chasingSchedule: {
              ...i.chasingSchedule,
              emailRemindersSent: i.chasingSchedule.emailRemindersSent + 1,
              lastChasedAt: 'Just now (Manual Chase Triggered)',
            },
          };
          saveIntakeToFirestore(updated);
          return updated;
        }
        return i;
      })
    );
  };

  const handleVerifyStatusChange = (
    intakeId: string,
    docId: string,
    newStatus: 'verified' | 'flagged',
    note: string
  ) => {
    setIntakes((prev) =>
      prev.map((item) => {
        if (item.id === intakeId) {
          const updatedDocs = item.documents.map((d) => {
            if (d.id === docId) {
              return {
                ...d,
                status: newStatus,
                aiVerificationNote: note,
              };
            }
            return d;
          });

          const allVerified = updatedDocs.every((d) => d.status === 'verified');
          const hasFlagged = updatedDocs.some((d) => d.status === 'flagged');

          let newIntakeStatus = item.status;
          if (allVerified) newIntakeStatus = 'completed';
          else if (hasFlagged || item.status === 'overdue') newIntakeStatus = 'overdue';
          else newIntakeStatus = 'in_progress';

          const updatedIntake = {
            ...item,
            status: newIntakeStatus,
            documents: updatedDocs,
          };
          saveIntakeToFirestore(updatedIntake);
          return updatedIntake;
        }
        return item;
      })
    );
  };

  const handleAddDocRequirement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addDocIntakeId || !newDocName.trim()) return;

    const newDoc: DocumentItem = {
      id: `doc-custom-${Date.now()}`,
      name: newDocName.trim(),
      description: newDocDesc.trim() || undefined,
      status: 'pending',
      requiredFormat: newDocFormat || 'PDF',
    };

    setIntakes((prev) =>
      prev.map((i) => {
        if (i.id === addDocIntakeId) {
          const updated = {
            ...i,
            documents: [...i.documents, newDoc],
          };
          saveIntakeToFirestore(updated);
          return updated;
        }
        return i;
      })
    );

    setAddDocIntakeId(null);
    setNewDocName('');
    setNewDocDesc('');
    setNewDocFormat('PDF');
  };

  const handleDashboardFileUpload = (intakeId: string, docId: string, file: File) => {
    const fileUrl = URL.createObjectURL(file);
    const formattedSize = file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.round(file.size / 1024)} KB`;

    setIntakes((prev) =>
      prev.map((item) => {
        if (item.id === intakeId) {
          const updatedDocs = item.documents.map((doc) => {
            if (doc.id === docId) {
              return {
                ...doc,
                status: 'verified' as const,
                uploadedFileName: file.name,
                uploadedAt: 'Just now',
                fileSize: formattedSize,
                fileUrl,
                fileType: file.type || 'application/pdf',
                aiVerificationNote: 'Verified: Document uploaded directly by CPA / Advisor.',
              };
            }
            return doc;
          });

          const allVerified = updatedDocs.every((d) => d.status === 'verified');
          const updatedIntake = {
            ...item,
            status: allVerified ? ('completed' as const) : ('in_progress' as const),
            documents: updatedDocs,
          };
          saveIntakeToFirestore(updatedIntake);
          return updatedIntake;
        }
        return item;
      })
    );
  };

  // If no user logged in, render SaaS Landing Page
  if (!currentUser) {
    return (
      <>
        <LandingPage
          onOpenAuth={(mode) => setAuthModalMode(mode || 'signin')}
          onEnterDemoApp={(role) => {
            if (role === 'client') {
              setCurrentUser({
                id: 'user-demo-client',
                name: 'Client Guest',
                email: 'client@company.com',
                role: 'client',
                firmName: 'Client Intake Portal',
                planTier: 'free_trial',
                trialDaysLeft: 30,
                docScansUsed: 0,
                docScansLimit: 10,
              });
            } else {
              setCurrentUser(defaultUserAccount);
            }
          }}
        />
        {authModalMode && (
          <AuthModal
            initialMode={authModalMode}
            onClose={() => setAuthModalMode(null)}
            onSuccess={(user) => {
              setCurrentUser(user);
              setAuthModalMode(null);
            }}
          />
        )}
      </>
    );
  }

  // If user role is 'client', render Client Portal View directly (like iLovePDF client tools)
  if (currentUser.role === 'client') {
    const activeIntake = activePortalIntake || intakes[0];
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
        <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-orange-400 font-bold border border-orange-500/20">Client Upload Gateway</span>
            <span className="text-slate-400">Uploading files for <strong className="text-white">{activeIntake.companyName}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentUser(defaultUserAccount)}
              className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-orange-400 font-semibold cursor-pointer border border-slate-700"
            >
              Switch to CPA Firm Admin View
            </button>
            <button
              onClick={() => setCurrentUser(null)}
              className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>

        <div className="flex-1">
          <ClientPortalView
            intake={activeIntake}
            onClose={() => setCurrentUser(defaultUserAccount)}
            onFileUpload={(docId, file) => handleDashboardFileUpload(activeIntake.id, docId, file)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Header Bar */}
      <CollectDocHeader
        onOpenNewRequest={() => {
          if (currentUser.planTier === 'free_trial' && currentUser.trialDaysLeft <= 0) {
            setShowSubscriptionModal(true);
            return;
          }
          setShowNewRequestModal(true);
        }}
        onOpenSettings={() => setShowSettingsModal(true)}
        onOpenSubscription={() => setShowSubscriptionModal(true)}
        onSignOut={() => setCurrentUser(null)}
        currentUser={currentUser}
        totalActive={totalActive}
        totalOverdue={totalOverdue}
        totalPendingDocs={totalPendingDocs}
      />

      {/* 7-Day Free Trial / Paywall Active Banner */}
      {currentUser.planTier === 'free_trial' && (
        <div
          className={`px-4 py-2.5 text-xs font-semibold border-b transition-all ${
            currentUser.trialDaysLeft > 0
              ? 'bg-gradient-to-r from-orange-950/80 via-slate-900 to-amber-950/80 border-orange-500/30 text-orange-200'
              : 'bg-red-950/90 border-red-500/50 text-red-200'
          }`}
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-400 shrink-0 animate-pulse" />
              <span>
                {currentUser.trialDaysLeft > 0 ? (
                  <>
                    <strong className="text-white">7-Day Free Trial Active</strong> — {currentUser.trialDaysLeft} days remaining. Full AI Document OCR Inspections & Multi-Channel Auto-Chaser included.
                  </>
                ) : (
                  <>
                    <strong className="text-red-400">Your 7-Day Free Trial Has Expired!</strong> Please upgrade your account to continue creating client requests & chasing missing documents.
                  </>
                )}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  // Toggle simulation for testing expired trial state easily
                  const newDays = currentUser.trialDaysLeft > 0 ? 0 : 7;
                  const updated = { ...currentUser, trialDaysLeft: newDays };
                  setCurrentUser(updated);
                  saveUserAccount(updated);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-mono border border-slate-700 transition-all cursor-pointer"
                title="Toggle trial days between 7 and 0 to test trial expiration restrictions"
              >
                {currentUser.trialDaysLeft > 0 ? 'Simulate Expired' : 'Simulate 7 Days'}
              </button>

              <button
                onClick={() => setShowSubscriptionModal(true)}
                className="px-3.5 py-1 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all cursor-pointer flex items-center gap-1"
              >
                <span>{currentUser.trialDaysLeft > 0 ? 'Upgrade Plan' : 'Unlock Account'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Metric Cards Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Client Intakes</span>
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-white">{totalActive}</span>
              <span className="text-[11px] text-slate-400">firms onboarding</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Missing Documents</span>
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-amber-400">{totalPendingDocs}</span>
              <span className="text-[11px] text-slate-400">files pending client upload</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overdue Chasing</span>
              <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-red-400">{totalOverdue}</span>
              <span className="text-[11px] text-slate-400">clients chased automatically</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Time Saved / Client</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-emerald-400">14.2 Hrs</span>
              <span className="text-[11px] text-slate-400">eliminated email chasing</span>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search clients, company name, email, or required documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none"
            />
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0 text-xs font-semibold">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                statusFilter === 'all' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Intakes ({intakes.length})
            </button>
            <button
              onClick={() => setStatusFilter('overdue')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                statusFilter === 'overdue' ? 'bg-red-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-red-400" /> Overdue ({totalOverdue})
            </button>
            <button
              onClick={() => setStatusFilter('in_progress')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                statusFilter === 'in_progress' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              In Progress
            </button>
            <button
              onClick={() => setStatusFilter('completed')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                statusFilter === 'completed' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Completed
            </button>
          </div>

        </div>

        {/* Client Intakes Grid */}
        <div className="space-y-4">
          {filteredIntakes.length > 0 ? (
            filteredIntakes.map((intake) => {
              const verifiedDocs = intake.documents.filter((d) => d.status === 'verified').length;
              const progressPct = Math.round((verifiedDocs / intake.documents.length) * 100);

              return (
                <div
                  key={intake.id}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all shadow-xl space-y-5"
                >
                  {/* Top Info Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-white">{intake.companyName}</h3>
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                            intake.status === 'completed'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : intake.status === 'overdue'
                              ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                              : 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                          }`}
                        >
                          {intake.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">
                        Client: <strong className="text-slate-200">{intake.clientName}</strong> ({intake.clientEmail})
                      </p>
                    </div>

                    {/* Due Date & Action Links */}
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-xs text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-orange-400" />
                          <span>Due Target: <strong className="text-slate-200">{intake.dueDate}</strong></span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">Last chased: {intake.chasingSchedule.lastChasedAt}</p>
                      </div>

                      {/* Simulate Client Link CTA */}
                      <button
                        id={`btn-open-portal-${intake.id}`}
                        onClick={() => setActivePortalIntake(intake)}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-slate-700/80"
                        title="View exact upload portal client sees"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-orange-400" />
                        <span>Client Link</span>
                      </button>

                      {/* Add Requirement CTA */}
                      <button
                        onClick={() => setAddDocIntakeId(intake.id)}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-slate-700/80"
                        title="Add a custom required document to this intake"
                      >
                        <Plus className="w-3.5 h-3.5 text-orange-400" />
                        <span>+ Add Doc</span>
                      </button>

                      {/* Trigger Chasing Sequence CTA */}
                      <button
                        id={`btn-open-chase-${intake.id}`}
                        onClick={() => setActiveChasingIntake(intake)}
                        className="px-3 py-2 rounded-xl bg-orange-600/20 hover:bg-orange-600/30 text-orange-400 border border-orange-500/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Auto-Chaser</span>
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar & Counter */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-400">Document Intake Progress</span>
                      <span className="text-orange-400">{verifiedDocs} of {intake.documents.length} Verified ({progressPct}%)</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="bg-gradient-to-r from-orange-500 to-amber-400 h-full transition-all duration-500"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Documents Checklist Sub-table */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                    {intake.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className={`p-3 rounded-xl border transition-all group flex flex-col justify-between ${
                          doc.status === 'verified'
                            ? 'bg-slate-950/40 border-slate-800/80 hover:border-emerald-500/40'
                            : doc.status === 'flagged'
                            ? 'bg-amber-500/5 border-amber-500/30 hover:border-amber-500/60'
                            : doc.status === 'uploaded'
                            ? 'bg-blue-500/5 border-blue-500/30 hover:border-blue-500/60'
                            : 'bg-slate-950 border-slate-800/80 hover:border-orange-500/50'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                                doc.status === 'verified'
                                  ? 'bg-emerald-500/10 text-emerald-400'
                                  : doc.status === 'flagged'
                                  ? 'bg-amber-500/10 text-amber-400'
                                  : doc.status === 'uploaded'
                                  ? 'bg-blue-500/10 text-blue-400'
                                  : 'bg-slate-800 text-slate-400'
                              }`}
                            >
                              {doc.status}
                            </span>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPreviewDocData({ intake, doc });
                                }}
                                className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                                title="Preview Document"
                              >
                                <Eye className="w-3.5 h-3.5 text-orange-400" />
                              </button>
                            </div>
                          </div>
                          <p
                            onClick={() => setActiveVerifyDoc({ intake, doc })}
                            className="text-xs font-semibold text-slate-200 line-clamp-2 cursor-pointer hover:text-orange-400 transition-all"
                          >
                            {doc.name}
                          </p>
                        </div>

                        <div className="mt-2 text-[10px] text-slate-400 flex items-center justify-between pt-2 border-t border-slate-800/50">
                          <span
                            onClick={() => setActiveVerifyDoc({ intake, doc })}
                            className="cursor-pointer hover:text-slate-200 truncate pr-1"
                          >
                            {doc.uploadedFileName || 'Pending Upload'}
                          </span>

                          <div className="flex items-center gap-1 shrink-0">
                            <label
                              onClick={(e) => e.stopPropagation()}
                              className="p-1 rounded text-slate-400 hover:text-orange-400 hover:bg-orange-500/10 cursor-pointer transition-all"
                              title="Upload file directly for client"
                            >
                              <UploadCloud className="w-3.5 h-3.5" />
                              <input
                                type="file"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) handleDashboardFileUpload(intake.id, doc.id, f);
                                }}
                                className="hidden"
                              />
                            </label>

                            <button
                              onClick={() => setActiveVerifyDoc({ intake, doc })}
                              className="p-1 text-slate-500 hover:text-orange-400 transition-all"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })
          ) : intakes.length === 0 ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-4 my-4 shadow-xl">
              <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center mx-auto shadow-lg shadow-orange-500/5">
                <FileText className="w-8 h-8" />
              </div>
              <div className="max-w-md mx-auto space-y-1.5">
                <h3 className="text-lg font-bold text-slate-100">Welcome to CollectDoc AI!</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Your client document intake dashboard is completely fresh. Start collecting and auto-chasing client documents by creating your first client intake request.
                </p>
              </div>
              <button
                onClick={() => setShowNewRequestModal(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-bold rounded-xl cursor-pointer shadow-lg shadow-orange-500/20 flex items-center gap-2 mx-auto transition-all transform hover:scale-[1.02]"
              >
                <Plus className="w-4 h-4" />
                <span>+ Create Your First Client Request</span>
              </button>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
              <FileText className="w-10 h-10 text-slate-500 mx-auto" />
              <h3 className="text-base font-bold text-slate-200">No client document intakes match search</h3>
              <p className="text-xs text-slate-400">Try clearing search filters or click "New Client Request" to send a document intake.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Clear Search Filters
              </button>
            </div>
          )}
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-400 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">CollectDoc AI</span>
            <span>•</span>
            <span>Automated Document Intake & Chasing Engine</span>
          </div>
          <div className="text-slate-400">
            Validated from Reddit Pain Point #1 • High Willingness-To-Pay ($99+/mo)
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showNewRequestModal && (
        <NewRequestModal
          onClose={() => setShowNewRequestModal(false)}
          onSubmit={handleAddNewIntake}
        />
      )}

      {activePortalIntake && (
        <ClientPortalView
          intake={activePortalIntake}
          onClose={() => setActivePortalIntake(null)}
          onUpdateIntake={handleUpdateIntake}
        />
      )}

      {activeChasingIntake && (
        <ChasingSequenceModal
          intake={activeChasingIntake}
          onClose={() => setActiveChasingIntake(null)}
          onSendChaseNow={handleSendChaseNow}
        />
      )}

      {activeVerifyDoc && (
        <DocVerificationModal
          intake={activeVerifyDoc.intake}
          doc={activeVerifyDoc.doc}
          onClose={() => setActiveVerifyDoc(null)}
          onVerifyStatusChange={handleVerifyStatusChange}
        />
      )}

      {previewDocData && (
        <DocPreviewModal
          intake={previewDocData.intake}
          doc={previewDocData.doc}
          onClose={() => setPreviewDocData(null)}
          onReplaceFile={(docId, file) => handleDashboardFileUpload(previewDocData.intake.id, docId, file)}
        />
      )}

      {showSettingsModal && (
        <SettingsModal
          settings={appSettings}
          onClose={() => setShowSettingsModal(false)}
          onSave={(updated) => {
            setAppSettings(updated);
            if (currentUser) {
              saveSettingsToFirestore(currentUser.id, updated);
            }
          }}
        />
      )}

      {showSubscriptionModal && currentUser && (
        <SubscriptionModal
          user={currentUser}
          onClose={() => setShowSubscriptionModal(false)}
          onUpgradePlan={(planId) => {
            const tierName = planId.replace('plan-', '') as any;
            const updatedUser = {
              ...currentUser,
              planTier: tierName,
              docScansLimit: tierName === 'starter' ? 100 : tierName === 'pro' || tierName === 'professional' ? 500 : 2500,
            };
            setCurrentUser(updatedUser);
            saveUserAccount(updatedUser);
          }}
        />
      )}

      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onSuccess={(user) => {
            setCurrentUser(user);
            setAuthModalMode(null);
          }}
        />
      )}

      {/* Add Document Requirement Modal */}

      {addDocIntakeId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-orange-400" />
                <span>Add Required Document</span>
              </h3>
              <button
                onClick={() => setAddDocIntakeId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddDocRequirement} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Document Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2025 W-2 Form, Profit & Loss Statement"
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description / Client Instructions</label>
                <input
                  type="text"
                  placeholder="e.g. Official signed copy for 2025 tax filing"
                  value={newDocDesc}
                  onChange={(e) => setNewDocDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Required File Format</label>
                <select
                  value={newDocFormat}
                  onChange={(e) => setNewDocFormat(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none cursor-pointer"
                >
                  <option value="PDF">PDF Document</option>
                  <option value="PNG, JPEG or PDF">Image or PDF (PNG, JPG, PDF)</option>
                  <option value="Excel / CSV">Spreadsheet (XLSX, CSV)</option>
                  <option value="Any Format">Any File Format</option>
                </select>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddDocIntakeId(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-md shadow-orange-600/20"
                >
                  Add Document Requirement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
