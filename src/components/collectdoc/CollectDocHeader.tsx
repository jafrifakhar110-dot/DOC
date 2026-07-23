import React from 'react';
import { ShieldCheck, Plus, Sparkles, FileText, Clock, AlertTriangle, ArrowLeft } from 'lucide-react';

interface CollectDocHeaderProps {
  onOpenNewRequest: () => void;
  onOpenMarketResearch: () => void;
  totalActive: number;
  totalOverdue: number;
  totalPendingDocs: number;
}

export const CollectDocHeader: React.FC<CollectDocHeaderProps> = ({
  onOpenNewRequest,
  onOpenMarketResearch,
  totalActive,
  totalOverdue,
  totalPendingDocs,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 via-amber-500 to-amber-400 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-orange-500/20">
            <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white tracking-tight">CollectDoc AI</h1>
              <span className="bg-orange-500/10 text-orange-400 border border-orange-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                B2B SaaS Live
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Automated Client Document Intake & Chasing Engine for CPAs, Legal & Agencies
            </p>
          </div>
        </div>

        {/* Quick Metrics Bar */}
        <div className="hidden lg:flex items-center gap-6 bg-slate-950/60 border border-slate-800/80 px-4 py-1.5 rounded-xl text-xs">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400">Active Intakes:</span>
            <span className="font-bold text-white">{totalActive}</span>
          </div>
          <div className="h-4 w-[1px] bg-slate-800" />
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span className="text-slate-400">Overdue:</span>
            <span className="font-bold text-amber-400">{totalOverdue}</span>
          </div>
          <div className="h-4 w-[1px] bg-slate-800" />
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-400" />
            <span className="text-slate-400">Missing Docs:</span>
            <span className="font-bold text-orange-400">{totalPendingDocs}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            id="btn-switch-to-research"
            onClick={onOpenMarketResearch}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all border border-slate-700/80 cursor-pointer"
            title="View Reddit Research & Pain Point Explorer"
          >
            <ArrowLeft className="w-4 h-4 text-orange-400" />
            <span className="hidden sm:inline">Reddit Research</span>
          </button>

          <button
            id="btn-new-client-intake"
            onClick={onOpenNewRequest}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white text-xs font-bold transition-all shadow-lg shadow-orange-600/20 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>New Client Request</span>
          </button>
        </div>

      </div>
    </header>
  );
};
