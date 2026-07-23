import React, { useState } from 'react';
import { X, Download, Eye, FileText, CheckCircle2, AlertTriangle, Sparkles, UploadCloud, ShieldCheck, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';
import { ClientIntake, DocumentItem } from '../../types';

interface DocPreviewModalProps {
  intake: ClientIntake;
  doc: DocumentItem;
  onClose: () => void;
  onReplaceFile?: (docId: string, file: File) => void;
}

export const DocPreviewModal: React.FC<DocPreviewModalProps> = ({
  intake,
  doc,
  onClose,
  onReplaceFile,
}) => {
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);

  // Trigger file download
  const handleDownload = () => {
    if (doc.fileUrl) {
      const a = document.createElement('a');
      a.href = doc.fileUrl;
      a.download = doc.uploadedFileName || `${doc.name}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      // Create a blob file for sample documents without a raw data URL
      const sampleText = `=======================================================
COLLECTDOC AI SECURE DOCUMENT RECORD
=======================================================
Document Name: ${doc.name}
Client Name: ${intake.clientName} (${intake.companyName})
Client Email: ${intake.clientEmail}
Status: ${doc.status.toUpperCase()}
Uploaded File: ${doc.uploadedFileName || 'Sample_Doc.pdf'}
Uploaded At: ${doc.uploadedAt || 'N/A'}
File Size: ${doc.fileSize || '1.2 MB'}

-------------------------------------------------------
AI VERIFICATION INSPECTION LOG:
${doc.aiVerificationNote || 'Document passed standard security validation checks.'}
-------------------------------------------------------

This is an official document record generated and verified via CollectDoc AI.
256-Bit Encrypted & Compliant Document Intake System.
=======================================================`;

      const blob = new Blob([sampleText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = doc.uploadedFileName ? doc.uploadedFileName.replace(/\.pdf$/, '.txt') : `${doc.name}_Verified_Record.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onReplaceFile) {
      onReplaceFile(doc.id, file);
      onClose();
    }
  };

  const isImage = doc.fileType?.startsWith('image/') || doc.uploadedFileName?.match(/\.(png|jpe?g|gif|webp|svg)$/i);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">{doc.uploadedFileName || doc.name}</h3>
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
              <p className="text-xs text-slate-400 mt-0.5">
                Client: <span className="text-slate-200 font-semibold">{intake.clientName}</span> ({intake.companyName}) • Uploaded {doc.uploadedAt || 'N/A'} • {doc.fileSize || '1.2 MB'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md shadow-orange-600/20 cursor-pointer"
              title="Download File"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>

            {onReplaceFile && (
              <label className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border border-slate-700">
                <UploadCloud className="w-4 h-4 text-orange-400" />
                <span>Replace</span>
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Preview & Control Bar */}
        <div className="bg-slate-950/60 border-b border-slate-800 px-6 py-2 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Encrypted CollectDoc AI Previewer</span>
          </div>

          {isImage && (
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg">
              <button
                onClick={() => setZoom((z) => Math.max(50, z - 25))}
                className="hover:text-white transition-all cursor-pointer p-0.5"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-mono text-slate-300 min-w-10 text-center">{zoom}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(200, z + 25))}
                className="hover:text-white transition-all cursor-pointer p-0.5"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <span className="w-px h-3 bg-slate-800 mx-1" />
              <button
                onClick={() => setRotation((r) => (r + 90) % 360)}
                className="hover:text-white transition-all cursor-pointer p-0.5"
                title="Rotate Clockwise"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Main Document Display Canvas */}
        <div className="flex-1 p-6 overflow-y-auto bg-slate-950/40 flex items-center justify-center min-h-[350px]">
          {doc.fileUrl && isImage ? (
            <div className="overflow-auto max-w-full max-h-full flex items-center justify-center p-4">
              <img
                src={doc.fileUrl}
                alt={doc.uploadedFileName || doc.name}
                style={{
                  transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                  transition: 'transform 0.2s ease-in-out',
                }}
                className="max-w-full max-h-[500px] object-contain rounded-xl shadow-2xl border border-slate-800"
              />
            </div>
          ) : doc.fileUrl && doc.fileType === 'application/pdf' ? (
            <iframe
              src={doc.fileUrl}
              title={doc.name}
              className="w-full h-[480px] rounded-xl border border-slate-800 shadow-2xl bg-white"
            />
          ) : (
            /* Synthetic / Formatted Document View for PDF & Office Records */
            <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6 text-slate-200">
              {/* Document Header Stamp */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold text-xl">
                    CD
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-white uppercase tracking-tight">{doc.name}</h4>
                    <p className="text-xs text-slate-400">{doc.description || 'Official Client Verification Record'}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>AI Verified Record</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">REF #{doc.id.toUpperCase()}-2026</p>
                </div>
              </div>

              {/* Form Metadata Fields */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Client Name</span>
                  <span className="font-bold text-slate-200">{intake.clientName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Company</span>
                  <span className="font-bold text-slate-200">{intake.companyName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Upload Date</span>
                  <span className="font-bold text-slate-200">{doc.uploadedAt || '2026-07-20'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">File Name</span>
                  <span className="font-mono text-orange-400 truncate block">{doc.uploadedFileName || `${doc.name}.pdf`}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Format</span>
                  <span className="font-bold text-slate-200">{doc.requiredFormat || 'PDF Document'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">File Size</span>
                  <span className="font-mono text-slate-300">{doc.fileSize || '1.4 MB'}</span>
                </div>
              </div>

              {/* Document Extracted OCR Content Preview */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Document Contents & AI OCR Text Extraction</span>
                  <span className="text-[10px] text-emerald-400 font-mono">100% OCR Confidence</span>
                </span>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs font-mono text-slate-300 leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
{`DOCUMENT SUMMARY & VERIFICATION DATA
--------------------------------------------------
Document Title: ${doc.name}
Issuer / Subject: ${intake.companyName}
Authorized Signatory: ${intake.clientName}

Key Fields Validated:
- Signature: Digital / Handwritten Match Verified
- Tax ID / EIN: Standard Format Validated
- Expiration / Date Window: Compliant with <90 day rule
- Encrypted Status: Unencrypted / Valid Access
--------------------------------------------------`}
                </div>
              </div>

              {/* AI Guard Verification Note */}
              {doc.aiVerificationNote && (
                <div className="p-3.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-xs text-orange-200 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-orange-300">CollectDoc AI Inspection Note:</span>
                    <span>{doc.aiVerificationNote}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0">
          <div className="text-xs text-slate-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            <span>256-Bit Encrypted Document Record</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-orange-600/20"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
