import React from 'react';
import { PainPoint } from '../types';
import { MessageSquare, ThumbsUp, DollarSign, Users, Sparkles, ExternalLink, ArrowRight, ShieldAlert } from 'lucide-react';

interface ProblemCardProps {
  painPoint: PainPoint;
  onViewDetails: (painPoint: PainPoint) => void;
  onGenerateBlueprint: (painPoint: PainPoint) => void;
  onOpenOutreach: (painPoint: PainPoint) => void;
  isGenerating?: boolean;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  painPoint,
  onViewDetails,
  onGenerateBlueprint,
  onOpenOutreach,
  isGenerating,
}) => {
  // Color coding for Pain Score
  const getPainColor = (score: number) => {
    if (score >= 9) return 'bg-red-500/10 text-red-400 border-red-500/30';
    if (score >= 7) return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
  };

  return (
    <div
      id={`problem-card-${painPoint.id}`}
      className="bg-slate-900/90 border border-slate-800 hover:border-slate-700/80 rounded-xl p-5 shadow-lg transition-all flex flex-col justify-between group hover:shadow-xl hover:shadow-orange-950/20"
    >
      <div>
        {/* Top bar: Subreddit + Upvotes + Pain score */}
        <div className="flex items-center justify-between gap-2 mb-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 font-semibold border border-slate-700 flex items-center gap-1">
              <span className="text-orange-500 font-bold">r/</span>
              {painPoint.subreddit.replace('r/', '')}
            </span>
            <div className="flex items-center gap-2 text-slate-400 font-medium">
              <span className="flex items-center gap-1">
                <ThumbsUp className="w-3.5 h-3.5 text-slate-400" />
                {painPoint.upvotesCount}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                {painPoint.commentsCount}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1 ${getPainColor(
                painPoint.painScore
              )}`}
            >
              <ShieldAlert className="w-3 h-3" />
              Pain: {painPoint.painScore}/10
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-slate-100 group-hover:text-orange-400 transition-colors line-clamp-2 mb-2">
          {painPoint.title}
        </h3>

        {/* User quote */}
        <div className="bg-slate-950/70 border-l-2 border-orange-500/70 p-2.5 rounded-r-md my-3 text-xs text-slate-300 italic line-clamp-3">
          "{painPoint.userQuote}"
        </div>

        {/* Info Pills: Target persona & Willingness to Pay */}
        <div className="space-y-1.5 text-xs text-slate-400 my-3">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Users className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span className="truncate">{painPoint.targetPersona}</span>
          </div>
          <div className="flex items-center justify-between text-slate-400 pt-1 border-t border-slate-800/80">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <DollarSign className="w-3.5 h-3.5" />
              WTP: {painPoint.willingnessToPay}
            </span>
            <span className="text-slate-400 font-mono text-[11px] bg-slate-800/60 px-2 py-0.5 rounded">
              {painPoint.marketSizeEstimate}
            </span>
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="pt-3 border-t border-slate-800/90 flex items-center justify-between gap-2">
        <button
          id={`btn-details-${painPoint.id}`}
          onClick={() => onViewDetails(painPoint)}
          className="text-xs text-slate-400 hover:text-slate-200 font-medium py-1.5 px-2.5 rounded hover:bg-slate-800 transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span>Inspect Problem</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            id={`btn-outreach-${painPoint.id}`}
            onClick={() => onOpenOutreach(painPoint)}
            title="Generate Reddit Outreach Reply"
            className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer border border-slate-700/60"
          >
            <MessageSquare className="w-3.5 h-3.5 text-orange-400" />
          </button>

          <button
            id={`btn-generate-${painPoint.id}`}
            onClick={() => onGenerateBlueprint(painPoint)}
            disabled={isGenerating}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white shadow-sm transition-all cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate SaaS Spec</span>
          </button>
        </div>
      </div>
    </div>
  );
};
