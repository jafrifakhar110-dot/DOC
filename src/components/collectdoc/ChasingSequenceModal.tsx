import React, { useState } from 'react';
import { X, Send, Mail, PhoneCall, MessageSquare, Clock, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { ClientIntake } from '../../types';

interface ChasingSequenceModalProps {
  intake: ClientIntake;
  onClose: () => void;
  onSendChaseNow: (intakeId: string, customMessage: string) => void;
}

export const ChasingSequenceModal: React.FC<ChasingSequenceModalProps> = ({ intake, onClose, onSendChaseNow }) => {
  const missingDocs = intake.documents.filter((d) => d.status !== 'verified');
  const missingNamesList = missingDocs.map((d) => d.name).join(', ');

  const [channel, setChannel] = useState<'email' | 'sms' | 'whatsapp'>('email');
  const [draftMessage, setDraftMessage] = useState(
    `Hi ${intake.clientName.split(' ')[0]},\n\nHope you are having a great week! Just following up regarding your document request for ${intake.companyName}.\n\nWe still need the following ${missingDocs.length} required document(s):\n- ${missingDocs.map((d) => d.name).join('\n- ')}\n\nYou can securely upload them directly here: https://collectdoc.ai/portal/${intake.portalAccessKey}\n\nThanks!\nCollectDoc Advisory Team`
  );

  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  const handleTriggerChase = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSendSuccess(true);
      onSendChaseNow(intake.id, draftMessage);
      setTimeout(() => {
        setSendSuccess(false);
      }, 3000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Automated Chasing & Reminder Rules</h3>
              <p className="text-xs text-slate-400">Client: {intake.clientName} ({intake.companyName})</p>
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
          
          {/* Automated Multi-Stage Schedule */}
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
              Automated Multi-Channel Chasing Sequence
            </h4>

            <div className="space-y-2">
              <div className="flex items-start gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  1
                </div>
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">Day 1: Email Portal Link & Welcome</span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">SENT</span>
                  </div>
                  <p className="text-slate-400 mt-0.5">Sent secure intake link with custom file upload checklist.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  2
                </div>
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">Day 3: Friendly SMS Reminder</span>
                    <span className="text-[10px] text-amber-400 font-mono font-bold">
                      {intake.chasingSchedule.smsRemindersSent > 0 ? 'SENT' : 'SCHEDULED'}
                    </span>
                  </div>
                  <p className="text-slate-400 mt-0.5">Automated SMS to {intake.clientPhone} listing missing documents.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="w-6 h-6 rounded-full bg-orange-500/10 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  3
                </div>
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">Day 7: Urgent Overdue Notification</span>
                    <span className="text-[10px] text-orange-400 font-mono font-bold">NEXT: {intake.chasingSchedule.nextScheduledChase}</span>
                  </div>
                  <p className="text-slate-400 mt-0.5">Warns client that onboarding/advisory start date is paused.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trigger Manual Chase Now */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span>Instant Manual Chase Trigger</span>
              </label>

              {/* Channel Selector */}
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setChannel('email')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    channel === 'email' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => setChannel('sms')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    channel === 'sms' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  SMS
                </button>
                <button
                  type="button"
                  onClick={() => setChannel('whatsapp')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    channel === 'whatsapp' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  WhatsApp
                </button>
              </div>
            </div>

            <textarea
              rows={5}
              value={draftMessage}
              onChange={(e) => setDraftMessage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl p-3 text-xs text-slate-200 outline-none leading-relaxed font-sans"
            />

            {sendSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded-xl text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Reminder successfully dispatched via {channel.toUpperCase()} to {intake.clientName}!</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-500">
                Last chased: <strong className="text-slate-300">{intake.chasingSchedule.lastChasedAt}</strong>
              </span>

              <button
                type="button"
                onClick={handleTriggerChase}
                disabled={isSending || missingDocs.length === 0}
                className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white text-xs font-bold shadow-lg shadow-orange-600/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSending ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin text-white" />
                    <span>Sending Reminder...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Chase Now via {channel.toUpperCase()}</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
