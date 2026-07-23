import React, { useState } from 'react';
import { X, Plus, Trash2, Shield, Sparkles, Calendar, Mail, User, Building, FileText } from 'lucide-react';
import { ClientIntake, DocumentItem } from '../../types';

interface NewRequestModalProps {
  onClose: () => void;
  onSubmit: (newIntake: ClientIntake) => void;
}

const TEMPLATES = [
  {
    name: 'Accounting & CPA Tax Intake',
    docs: [
      { name: 'Signed W-9 Form (2024/2025)', description: 'IRS Form W-9 signed by manager', requiredFormat: 'PDF' },
      { name: 'Q3 & Q4 Bank Statements', description: 'Official monthly PDF statements for main account', requiredFormat: 'PDF' },
      { name: 'Prior Year Federal Tax Return (Form 1040/1120S)', description: 'Complete copy of last filed federal return', requiredFormat: 'PDF' },
      { name: 'Articles of Organization / EIN CP575 Letter', description: 'State registration & IRS EIN assignment', requiredFormat: 'PDF or PNG' },
    ]
  },
  {
    name: 'Legal Practice & Retainer Intake',
    docs: [
      { name: "Government Photo ID (Driver's License / Passport)", description: 'Front & back scan of authorized representative', requiredFormat: 'PNG, JPEG or PDF' },
      { name: 'Proof of Business Address Utility Bill', description: 'Electric, water or internet bill within 90 days', requiredFormat: 'PDF' },
      { name: 'Escrow Retainer Deposit Wire Receipt', description: 'Bank confirmation of legal retainer payment', requiredFormat: 'PDF' },
    ]
  },
  {
    name: 'Agency & Contractor Onboarding',
    docs: [
      { name: 'Independent Contractor W-9 Form', description: 'Required before Q3 retainer invoice payout', requiredFormat: 'PDF' },
      { name: 'Direct Deposit ACH Authorization Form', description: 'Voided check or bank account verification letter', requiredFormat: 'PDF or PNG' },
      { name: 'Signed Master Services Agreement & NDA', description: 'Fully executed client agreement', requiredFormat: 'PDF' },
    ]
  }
];

export const NewRequestModal: React.FC<NewRequestModalProps> = ({ onClose, onSubmit }) => {
  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().split('T')[0];
  });

  const [documentList, setDocumentList] = useState<Array<{ name: string; description: string; requiredFormat: string }>>([
    { name: 'Signed W-9 Form (2024/2025)', description: 'IRS Form W-9 signed by manager', requiredFormat: 'PDF' },
    { name: 'Q3 & Q4 Bank Statements', description: 'Official monthly PDF statements', requiredFormat: 'PDF' },
  ]);

  const [newDocName, setNewDocName] = useState('');
  const [newDocDesc, setNewDocDesc] = useState('');

  const handleApplyTemplate = (templateIndex: number) => {
    setDocumentList([...TEMPLATES[templateIndex].docs]);
  };

  const handleAddCustomDoc = () => {
    if (!newDocName.trim()) return;
    setDocumentList((prev) => [
      ...prev,
      { name: newDocName.trim(), description: newDocDesc.trim() || 'Required document', requiredFormat: 'PDF' }
    ]);
    setNewDocName('');
    setNewDocDesc('');
  };

  const handleRemoveDoc = (index: number) => {
    setDocumentList((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim() || documentList.length === 0) return;

    const newDocs: DocumentItem[] = documentList.map((d, index) => ({
      id: `doc-${Date.now()}-${index}`,
      name: d.name,
      description: d.description,
      status: 'pending',
      requiredFormat: d.requiredFormat || 'PDF',
    }));

    const newIntake: ClientIntake = {
      id: `intake-${Date.now()}`,
      clientName: clientName.trim(),
      companyName: companyName.trim() || 'Individual Client',
      clientEmail: clientEmail.trim(),
      clientPhone: clientPhone.trim() || '+1 (555) 000-0000',
      status: 'pending',
      dueDate,
      createdAt: new Date().toISOString().split('T')[0],
      portalAccessKey: `portal-${Math.floor(1000 + Math.random() * 9000)}`,
      chasingSchedule: {
        emailRemindersSent: 1,
        smsRemindersSent: 0,
        lastChasedAt: 'Just now (Portal Created)',
        nextScheduledChase: 'In 3 days',
      },
      documents: newDocs,
    };

    onSubmit(newIntake);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 font-bold">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">New Client Document Request</h3>
              <p className="text-xs text-slate-400">CollectDoc AI will auto-generate the private client portal and setup chasing sequence</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Quick Template Picker */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              <span>Load Pre-Made Document Template</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {TEMPLATES.map((tmpl, idx) => (
                <button
                  key={tmpl.name}
                  type="button"
                  onClick={() => handleApplyTemplate(idx)}
                  className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-orange-500/50 text-left transition-all cursor-pointer group"
                >
                  <p className="text-xs font-semibold text-slate-200 group-hover:text-orange-400 line-clamp-1">{tmpl.name}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{tmpl.docs.length} required files</p>
                </button>
              ))}
            </div>
          </div>

          {/* Client Details Section */}
          <div className="space-y-4 pt-2 border-t border-slate-800">
            <h4 className="text-xs font-bold text-orange-400 uppercase tracking-wider">1. Client Contact Info</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-400" /> Client Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Marcus Vance"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1 flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-slate-400" /> Company / Business Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Apex Logistics LLC"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" /> Client Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="marcus@apexlogistics.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> Intake Target Due Date *
                </label>
                <input
                  type="date"
                  required
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Requested Documents List */}
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                2. Requested Document Checklist ({documentList.length})
              </h4>
            </div>

            <div className="space-y-2">
              {documentList.map((doc, i) => (
                <div key={i} className="flex items-center justify-between bg-slate-950 border border-slate-800/80 p-3 rounded-xl gap-3">
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-200">{doc.name}</p>
                    {doc.description && <p className="text-[11px] text-slate-400 mt-0.5">{doc.description}</p>}
                  </div>
                  <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                    {doc.requiredFormat}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDoc(i)}
                    className="text-slate-400 hover:text-red-400 p-1 rounded transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Custom Doc Row */}
            <div className="bg-slate-950/60 border border-dashed border-slate-800 p-3 rounded-xl space-y-2">
              <p className="text-[11px] font-medium text-slate-400">Add Custom Required File:</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="Document Name (e.g. Q4 P&L Statement)"
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="Notes/Format"
                  value={newDocDesc}
                  onChange={(e) => setNewDocDesc(e.target.value)}
                  className="sm:w-48 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddCustomDoc}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-lg shadow-orange-600/20 transition-all cursor-pointer flex items-center gap-2"
            >
              <Shield className="w-4 h-4" />
              <span>Create Portal & Send Intake</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
