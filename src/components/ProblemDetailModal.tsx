import React from 'react';
import { PainPoint } from '../types';
import { X, ExternalLink, ThumbsUp, MessageSquare, AlertTriangle, CheckCircle2, Sparkles, DollarSign, Users, Target } from 'lucide-react';

interface ProblemDetailModalProps {
  painPoint: PainPoint | null;
  onClose: () => void;
  onGenerateBlueprint: (painPoint: PainPoint) => void;
  onOpenOutreach: (painPoint: PainPoint) => void;
}

export const ProblemDetailModal: React.FC<ProblemDetailModalProps> = ({
  painPoint,
  onClose,
  onGenerateBlueprint,
  onOpenOutreach,
}) => {
  if (!painPoint) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative my-8 text-slate-200 animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          id="btn-close-detail-modal"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Subreddit Header */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-md bg-orange-500/10 text-orange-400 font-semibold border border-orange-500/20 text-xs">
            {painPoint.subreddit}
          </span>
          <a
            href={painPoint.sourcePostUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-400 hover:text-orange-400 flex items-center gap-1 transition-colors"
          >
            <span>View Source Discussion</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-white mb-4 leading-snug">{painPoint.title}</h2>

        {/* Direct Quote Box */}
        <div className="bg-slate-950 border-l-4 border-orange-500 p-4 rounded-r-xl my-4">
          <p className="text-sm text-slate-300 italic leading-relaxed">
            "{painPoint.userQuote}"
          </p>
          <div className="flex items-center justify-between text-xs text-slate-400 mt-2 pt-2 border-t border-slate-900">
            <span>Posted on Reddit</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <ThumbsUp className="w-3.5 h-3.5" /> {painPoint.upvotesCount} upvotes
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5" /> {painPoint.commentsCount} comments
              </span>
            </div>
          </div>
        </div>

        {/* Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
          {/* Why Existing Tools Fail */}
          <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center gap-2 font-semibold text-sm text-amber-400 mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Why Current Tools Fail</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {painPoint.existingSolutionsFail}
            </p>
          </div>

          {/* Market & Willingness to Pay */}
          <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center gap-2 font-semibold text-sm text-emerald-400 mb-2">
              <DollarSign className="w-4 h-4" />
              <span>Commercial Potential</span>
            </div>
            <ul className="text-xs text-slate-300 space-y-1.5">
              <li>
                <strong className="text-slate-400">Target Persona:</strong> {painPoint.targetPersona}
              </li>
              <li>
                <strong className="text-slate-400">Willingness to Pay:</strong>{' '}
                <span className="text-emerald-400 font-semibold">{painPoint.willingnessToPay}</span>
              </li>
              <li>
                <strong className="text-slate-400">Estimated Market:</strong>{' '}
                <span className="text-slate-200 font-mono">{painPoint.marketSizeEstimate}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Suggested SaaS Concept */}
        {painPoint.suggestedSaasName && (
          <div className="bg-gradient-to-r from-orange-950/40 via-slate-900 to-amber-950/30 border border-orange-500/30 rounded-xl p-4 my-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1">
              <Target className="w-4 h-4" />
              <span>Suggested SaaS Opportunity</span>
            </div>
            <h4 className="text-base font-bold text-white">{painPoint.suggestedSaasName}</h4>
            <p className="text-xs text-slate-300 mt-1">{painPoint.suggestedSaasTagline}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            id="btn-modal-outreach"
            onClick={() => {
              onClose();
              onOpenOutreach(painPoint);
            }}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs border border-slate-700 flex items-center gap-2 cursor-pointer transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-orange-400" />
            <span>Generate Reddit Outreach Draft</span>
          </button>

          <button
            id="btn-modal-generate-blueprint"
            onClick={() => {
              onClose();
              onGenerateBlueprint(painPoint);
            }}
            className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-orange-600/20 cursor-pointer transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Build Complete SaaS Blueprint & Prototype</span>
          </button>
        </div>
      </div>
    </div>
  );
};
