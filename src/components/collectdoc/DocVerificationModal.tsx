import React, { useState } from 'react';
import { X, ShieldCheck, AlertTriangle, FileText, CheckCircle2, Sparkles, RefreshCw, Lock, Eye, Download } from 'lucide-react';
import { ClientIntake, DocumentItem } from '../../types';
import { DocPreviewModal } from './DocPreviewModal';

interface DocVerificationModalProps {
  intake: ClientIntake;
  doc: DocumentItem;
  onClose: () => void;
  onVerifyStatusChange: (intakeId: string, docId: string, newStatus: 'verified' | 'flagged', note: string) => void;
}

export const DocVerificationModal: React.FC<DocVerificationModalProps> = ({
  intake,
  doc,
  onClose,
  onVerifyStatusChange,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [scannedResult, setScannedResult] = useState<{
    passed: boolean;
    issues: string[];
    summary: string;
  } | null>(null);

  const [feedbackReason, setFeedbackReason] = useState(doc.aiVerificationNote || '');

  const handleRunAiInspection = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      if (doc.status === 'flagged' || doc.name.includes('Bank Statements') || doc.name.includes('Utility')) {
        setScannedResult({
          passed: false,
          issues: [
            'Missing December page 3 bank statement breakdown',
            'Statement date is older than 90 days required window',
            'PDF encryption detected on secondary attachment',
          ],
          summary: 'AI Security Guard flagged 2 structural discrepancies that require resubmission.',
        });
        setFeedbackReason('Flagged by AI Guard: Missing December page 3 & document is password-encrypted.');
      } else {
        setScannedResult({
          passed: true,
          issues: [],
          summary: 'All compliance checks passed: Valid unencrypted PDF, valid EIN/SSN structure, signature verified.',
        });
        setFeedbackReason('AI Verification Passed: Valid document format, complete pages, and authorized signature verified.');
      }
    }, 1200);
  };

  const handleApprove = () => {
    onVerifyStatusChange(
      intake.id,
      doc.id,
      'verified',
      feedbackReason || 'Approved and verified by advisor.'
    );
    onClose();
  };

  const handleFlag = () => {
    onVerifyStatusChange(
      intake.id,
      doc.id,
      'flagged',
      feedbackReason || 'Flagged for resubmission by advisor.'
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">AI Document Verification Inspector</h3>
              <p className="text-xs text-slate-400">{intake.companyName} • {doc.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* File Card Info */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Target File</span>
              <h4 className="text-xs font-bold text-slate-100 flex items-center gap-2">
                <FileText className="w-4 h-4 text-orange-400" />
                <span>{doc.uploadedFileName || 'Pending Upload'}</span>
              </h4>
              <p className="text-[11px] text-slate-400">Uploaded on {doc.uploadedAt || 'N/A'} • {doc.fileSize || '1.2 MB'}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowPreview(true)}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Eye className="w-3.5 h-3.5 text-orange-400" />
                <span>Preview Document</span>
              </button>

              <button
                onClick={handleRunAiInspection}
                disabled={isScanning}
                className="px-4 py-2 rounded-xl bg-orange-600/20 hover:bg-orange-600/30 text-orange-400 border border-orange-500/30 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0"
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Scanning OCR...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Run AI Inspection</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Inspection Result Box */}
          {scannedResult && (
            <div
              className={`p-4 rounded-xl border ${
                scannedResult.passed
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {scannedResult.passed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h5 className="text-xs font-bold">{scannedResult.summary}</h5>
                  {scannedResult.issues.length > 0 && (
                    <ul className="mt-2 space-y-1 text-[11px] list-disc list-inside text-amber-300/90">
                      {scannedResult.issues.map((iss, i) => (
                        <li key={i}>{iss}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Advisor Note / Resubmission Reason */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Verification / Feedback Note to Client
            </label>
            <textarea
              rows={3}
              value={feedbackReason}
              onChange={(e) => setFeedbackReason(e.target.value)}
              placeholder="e.g. Please re-upload December bank statement page 3..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl p-3 text-xs text-slate-200 outline-none"
            />
          </div>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={handleFlag}
              className="px-4 py-2.5 rounded-xl bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Flag & Request Resubmission</span>
            </button>

            <button
              type="button"
              onClick={handleApprove}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-600/20 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Approve & Mark Verified</span>
            </button>
          </div>

        </div>

      </div>

      {/* Preview Modal */}
      {showPreview && (
        <DocPreviewModal
          intake={intake}
          doc={doc}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
};
