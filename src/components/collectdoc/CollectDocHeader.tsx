import React from 'react';
import { ShieldCheck, Plus, FileText, Clock, AlertTriangle, Settings, Zap, User, LogOut, ExternalLink } from 'lucide-react';
import { UserAccount } from '../../types';

interface CollectDocHeaderProps {
  onOpenNewRequest: () => void;
  onOpenSettings: () => void;
  onOpenSubscription: () => void;
  onSignOut: () => void;
  currentUser: UserAccount;
  totalActive: number;
  totalOverdue: number;
  totalPendingDocs: number;
}

export const CollectDocHeader: React.FC<CollectDocHeaderProps> = ({
  onOpenNewRequest,
  onOpenSettings,
  onOpenSubscription,
  onSignOut,
  currentUser,
  totalActive,
  totalOverdue,
  totalPendingDocs,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-600 via-amber-500 to-amber-400 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-orange-500/20">
            <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black text-white tracking-tight">{currentUser.firmName || 'CollectDoc AI'}</h1>
              <button
                onClick={onOpenSubscription}
                className="bg-orange-500/10 text-orange-400 border border-orange-500/30 hover:bg-orange-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide flex items-center gap-1 cursor-pointer transition-all"
                title="Manage Subscription & AI Quotas"
              >
                <Zap className="w-3 h-3 text-orange-400" />
                <span>{currentUser.planTier.replace('_', ' ')} Plan</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Logged in as <span className="text-slate-200 font-semibold">{currentUser.name}</span> ({currentUser.email})
            </p>
          </div>
        </div>

        {/* Quick Metrics Bar */}
        <div className="hidden xl:flex items-center gap-5 bg-slate-950/80 border border-slate-800/80 px-3.5 py-1.5 rounded-xl text-xs">
          <div className="flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400">Active Intakes:</span>
            <span className="font-bold text-white">{totalActive}</span>
          </div>
          <div className="h-3.5 w-[1px] bg-slate-800" />
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400">Overdue:</span>
            <span className="font-bold text-amber-400">{totalOverdue}</span>
          </div>
          <div className="h-3.5 w-[1px] bg-slate-800" />
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-orange-400" />
            <span className="text-slate-400">Missing Docs:</span>
            <span className="font-bold text-orange-400">{totalPendingDocs}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSubscription}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 border border-orange-500/30 text-xs font-semibold transition-all cursor-pointer"
            title="Manage SaaS Plan & Billing"
          >
            <Zap className="w-3.5 h-3.5 text-orange-400" />
            <span>Plan & Quotas</span>
          </button>

          <button
            id="btn-open-settings"
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
            title="Configure Auto-Chaser, Custom Channels, Domain & Integrations"
          >
            <Settings className="w-3.5 h-3.5 text-orange-400" />
            <span>Settings</span>
          </button>

          <button
            id="btn-new-client-intake"
            onClick={onOpenNewRequest}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white text-xs font-bold transition-all shadow-md shadow-orange-600/20 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>New Request</span>
          </button>

          <button
            onClick={onSignOut}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-slate-700 transition-all cursor-pointer"
            title="Sign Out to Landing Page"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
};


