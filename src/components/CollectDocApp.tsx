import React, { useState } from 'react';
import { CollectDocHeader } from './collectdoc/CollectDocHeader';
import { NewRequestModal } from './collectdoc/NewRequestModal';
import { ClientPortalView } from './collectdoc/ClientPortalView';
import { ChasingSequenceModal } from './collectdoc/ChasingSequenceModal';
import { DocVerificationModal } from './collectdoc/DocVerificationModal';
import { initialClientIntakes } from '../data/collectDocInitialData';
import { ClientIntake, DocumentItem } from '../types';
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
} from 'lucide-react';

interface CollectDocAppProps {
  onOpenMarketResearch: () => void;
}

export const CollectDocApp: React.FC<CollectDocAppProps> = ({ onOpenMarketResearch }) => {
  const [intakes, setIntakes] = useState<ClientIntake[]>(initialClientIntakes);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'overdue' | 'in_progress' | 'completed'>('all');

  // Modal States
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [activePortalIntake, setActivePortalIntake] = useState<ClientIntake | null>(null);
  const [activeChasingIntake, setActiveChasingIntake] = useState<ClientIntake | null>(null);
  const [activeVerifyDoc, setActiveVerifyDoc] = useState<{ intake: ClientIntake; doc: DocumentItem } | null>(null);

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
    setIntakes((prev) => [newIntake, ...prev]);
    setShowNewRequestModal(false);
  };

  const handleUpdateIntake = (updatedIntake: ClientIntake) => {
    setIntakes((prev) => prev.map((i) => (i.id === updatedIntake.id ? updatedIntake : i)));
  };

  const handleSendChaseNow = (intakeId: string, customMessage: string) => {
    setIntakes((prev) =>
      prev.map((i) => {
        if (i.id === intakeId) {
          return {
            ...i,
            chasingSchedule: {
              ...i.chasingSchedule,
              emailRemindersSent: i.chasingSchedule.emailRemindersSent + 1,
              lastChasedAt: 'Just now (Manual Chase Triggered)',
            },
          };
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

          return {
            ...item,
            status: newIntakeStatus,
            documents: updatedDocs,
          };
        }
        return item;
      })
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Header Bar */}
      <CollectDocHeader
        onOpenNewRequest={() => setShowNewRequestModal(true)}
        onOpenMarketResearch={onOpenMarketResearch}
        totalActive={totalActive}
        totalOverdue={totalOverdue}
        totalPendingDocs={totalPendingDocs}
      />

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
                        onClick={() => setActiveVerifyDoc({ intake, doc })}
                        className={`p-3 rounded-xl border transition-all cursor-pointer group flex flex-col justify-between ${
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
                            <Sparkles className="w-3 h-3 text-slate-500 group-hover:text-orange-400 transition-all" />
                          </div>
                          <p className="text-xs font-semibold text-slate-200 line-clamp-2">{doc.name}</p>
                        </div>

                        <div className="mt-2 text-[10px] text-slate-400 flex items-center justify-between pt-2 border-t border-slate-800/50">
                          <span>{doc.uploadedFileName ? 'Click to Inspect' : 'Pending Upload'}</span>
                          <ChevronRight className="w-3 h-3 text-slate-500 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })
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

    </div>
  );
};
