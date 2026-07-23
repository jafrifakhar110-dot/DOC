import React, { useState } from 'react';
import { X, UploadCloud, CheckCircle2, AlertTriangle, FileText, Lock, ShieldCheck, RefreshCw, Sparkles, ArrowRight } from 'lucide-react';
import { ClientIntake, DocumentItem } from '../../types';

interface ClientPortalViewProps {
  intake: ClientIntake;
  onClose: () => void;
  onUpdateIntake: (updated: ClientIntake) => void;
}

export const ClientPortalView: React.FC<ClientPortalViewProps> = ({ intake, onClose, onUpdateIntake }) => {
  const [currentIntake, setCurrentIntake] = useState<ClientIntake>(intake);
  const [uploadingDocId, setUploadingDocId] = useState<string | null>(null);
  const [aiAnalyzingDocId, setAiAnalyzingDocId] = useState<string | null>(null);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  // Simulate client dropping/selecting a file for a document requirement
  const handleSimulateFileUpload = (docId: string, customFileName?: string) => {
    setUploadingDocId(docId);

    setTimeout(() => {
      setUploadingDocId(null);
      setAiAnalyzingDocId(docId);

      // Simulate AI validation inspection after 1.5 seconds
      setTimeout(() => {
        setAiAnalyzingDocId(null);

        const updatedDocs = currentIntake.documents.map((doc) => {
          if (doc.id === docId) {
            const fileName = customFileName || `${doc.name.replace(/[^a-zA-Z0-9]/g, '_')}_Uploaded.pdf`;
            
            // If it was flagged, re-uploading verifies it!
            return {
              ...doc,
              status: 'verified' as const,
              uploadedFileName: fileName,
              uploadedAt: 'Just now',
              fileSize: '1.4 MB',
              aiVerificationNote: 'AI Guard Check Passed: Complete document structure, unencrypted PDF, valid signatures detected.',
            };
          }
          return doc;
        });

        const allVerified = updatedDocs.every((d) => d.status === 'verified');
        const newStatus = allVerified ? 'completed' : 'in_progress';

        const updatedIntake: ClientIntake = {
          ...currentIntake,
          status: newStatus,
          documents: updatedDocs,
        };

        setCurrentIntake(updatedIntake);
        onUpdateIntake(updatedIntake);
        setSuccessBanner('Document uploaded successfully & verified by AI Inspection!');
        setTimeout(() => setSuccessBanner(null), 4000);
      }, 1500);
    }, 1000);
  };

  const verifiedCount = currentIntake.documents.filter((d) => d.status === 'verified').length;
  const progressPercent = Math.round((verifiedCount / currentIntake.documents.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-orange-500/30 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden my-6">
        
        {/* Portal Notice Header */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-amber-500 px-6 py-3 text-slate-950 flex items-center justify-between font-medium text-xs">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-slate-950 stroke-[2.5]" />
            <span className="font-bold uppercase tracking-wider">Simulated Client Secure Link View</span>
            <span className="text-slate-900 font-mono text-[11px] bg-white/20 px-2 py-0.5 rounded">
              collectdoc.ai/portal/{currentIntake.portalAccessKey}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded bg-slate-950/20 hover:bg-slate-950/40 text-slate-950 font-bold transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Portal Container Content */}
        <div className="p-6 space-y-6">
          
          {/* Client Branding Card */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[11px] font-semibold mb-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>256-Bit Encrypted Client Intake</span>
                </div>
                <h2 className="text-xl font-bold text-white">Document Request for {currentIntake.companyName}</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Prepared for <span className="text-slate-200 font-semibold">{currentIntake.clientName}</span> ({currentIntake.clientEmail})
                </p>
              </div>

              {/* Progress Circle */}
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-center shrink-0 min-w-32">
                <span className="text-2xl font-black text-orange-400">{progressPercent}%</span>
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
                  {verifiedCount} of {currentIntake.documents.length} Complete
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-orange-500 to-amber-400 h-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Success Banner */}
          {successBanner && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 text-xs text-emerald-300 flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successBanner}</span>
            </div>
          )}

          {/* Document Upload Items */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span>Required Documents Checklist</span>
              <span className="text-[11px] text-slate-500 font-normal">Target Due: {currentIntake.dueDate}</span>
            </h3>

            <div className="space-y-3">
              {currentIntake.documents.map((doc) => {
                const isUploading = uploadingDocId === doc.id;
                const isAnalyzing = aiAnalyzingDocId === doc.id;

                return (
                  <div
                    key={doc.id}
                    className={`p-4 rounded-xl border transition-all ${
                      doc.status === 'verified'
                        ? 'bg-slate-950/40 border-slate-800/80'
                        : doc.status === 'flagged'
                        ? 'bg-amber-500/5 border-amber-500/30'
                        : 'bg-slate-950 border-slate-800 hover:border-orange-500/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      
                      {/* Left Doc Details */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-slate-100">{doc.name}</h4>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                              doc.status === 'verified'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : doc.status === 'flagged'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                                : doc.status === 'uploaded'
                                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {doc.status}
                          </span>
                        </div>

                        {doc.description && <p className="text-[11px] text-slate-400">{doc.description}</p>}

                        {/* Uploaded File Info or AI Flag */}
                        {doc.uploadedFileName && (
                          <div className="flex items-center gap-2 text-[11px] text-slate-300 font-mono mt-1">
                            <FileText className="w-3.5 h-3.5 text-orange-400" />
                            <span>{doc.uploadedFileName}</span>
                            {doc.fileSize && <span className="text-slate-500">({doc.fileSize})</span>}
                          </div>
                        )}

                        {/* AI Note */}
                        {doc.aiVerificationNote && (
                          <p
                            className={`text-[11px] mt-1.5 p-2 rounded-lg flex items-start gap-1.5 ${
                              doc.status === 'flagged'
                                ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                                : 'bg-slate-900 text-slate-300 border border-slate-800'
                            }`}
                          >
                            {doc.status === 'flagged' ? (
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            ) : (
                              <Sparkles className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                            )}
                            <span>{doc.aiVerificationNote}</span>
                          </p>
                        )}
                      </div>

                      {/* Right Action / Upload Button */}
                      <div className="shrink-0 sm:text-right">
                        {isUploading ? (
                          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold">
                            <RefreshCw className="w-3.5 h-3.5 animate-spin text-orange-400" />
                            <span>Uploading File...</span>
                          </div>
                        ) : isAnalyzing ? (
                          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/30 text-xs font-semibold">
                            <Sparkles className="w-3.5 h-3.5 animate-spin" />
                            <span>AI Guard Inspecting...</span>
                          </div>
                        ) : doc.status === 'verified' ? (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                            <CheckCircle2 className="w-4 h-4" /> Verified
                          </div>
                        ) : (
                          <button
                            id={`btn-portal-upload-${doc.id}`}
                            onClick={() => handleSimulateFileUpload(doc.id)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md ${
                              doc.status === 'flagged'
                                ? 'bg-amber-600 hover:bg-amber-500 text-slate-950'
                                : 'bg-orange-600 hover:bg-orange-500 text-white shadow-orange-600/20'
                            }`}
                          >
                            <UploadCloud className="w-4 h-4" />
                            <span>{doc.status === 'flagged' ? 'Re-upload Corrected File' : 'Select File to Upload'}</span>
                          </button>
                        )}
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Note */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
            <span>Questions? Contact {currentIntake.clientEmail}</span>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl cursor-pointer"
            >
              Return to CollectDoc AI Dashboard
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
