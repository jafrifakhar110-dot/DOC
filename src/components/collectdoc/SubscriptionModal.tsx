import React, { useState } from 'react';
import { X, Check, ShieldCheck, Zap, Sparkles, CreditCard, ArrowRight } from 'lucide-react';
import { UserAccount, SubscriptionPlan } from '../../types';
import { subscriptionPlans } from '../../data/collectDocInitialData';

interface SubscriptionModalProps {
  user: UserAccount;
  onClose: () => void;
  onUpgradePlan: (planId: string) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  user,
  onClose,
  onUpgradePlan,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [upgradingPlanId, setUpgradingPlanId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSelectPlan = (plan: SubscriptionPlan) => {
    setUpgradingPlanId(plan.id);
    setTimeout(() => {
      onUpgradePlan(plan.id);
      setUpgradingPlanId(null);
      setSuccessMessage(`🎉 Successfully upgraded to ${plan.name}! Your workspace quotas updated.`);
      setTimeout(() => {
        setSuccessMessage(null);
        onClose();
      }, 1500);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">CollectDoc SaaS Subscription & Quotas</h2>
              <p className="text-xs text-slate-400">
                Current Plan: <span className="text-orange-400 font-semibold uppercase">{user.planTier.replace('_', ' ')}</span> • {user.trialDaysLeft} Days Remaining
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Usage Bar */}
        <div className="bg-slate-950/60 border-b border-slate-800 px-6 py-3.5 text-xs grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex flex-col justify-between">
            <span className="text-slate-400">Monthly AI Document Inspections</span>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="font-bold text-slate-100">{user.docScansUsed} / {user.docScansLimit} Scans</span>
              <span className="text-[10px] text-orange-400 font-semibold">{Math.round((user.docScansUsed / user.docScansLimit) * 100)}% Used</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-orange-500 h-full rounded-full transition-all"
                style={{ width: `${(user.docScansUsed / user.docScansLimit) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex flex-col justify-between">
            <span className="text-slate-400">Multi-Channel Auto-Chaser Engine</span>
            <span className="font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Active (Email, WA, SMS)
            </span>
            <span className="text-[10px] text-slate-500">Auto-Reminders Enabled</span>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex flex-col justify-between">
            <span className="text-slate-400">White-Label Custom Domain & Logo</span>
            <span className="font-bold text-slate-200 mt-1">docs.apextax.com</span>
            <span className="text-[10px] text-emerald-400">SSL Certificate Active</span>
          </div>
        </div>

        {/* Success Banner */}
        {successMessage && (
          <div className="bg-emerald-500/10 border-b border-emerald-500/30 px-6 py-3 text-xs text-emerald-300 font-semibold flex items-center justify-center gap-2 shrink-0">
            <span>{successMessage}</span>
          </div>
        )}

        {/* Plan Cards & Billing Cycle Switch */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          <div className="flex items-center justify-center gap-3">
            <span className={`text-xs font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-400'}`}>Monthly Billing</span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="relative inline-flex items-center cursor-pointer"
            >
              <div className="w-11 h-6 bg-slate-800 rounded-full p-1 transition-all">
                <div
                  className={`w-4 h-4 rounded-full bg-orange-500 transition-all ${
                    billingCycle === 'annual' ? 'translate-x-5' : 'translate-x-0'
                  }`}
                ></div>
              </div>
            </button>
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${billingCycle === 'annual' ? 'text-white' : 'text-slate-400'}`}>
              Annual Billing
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">Save 20%</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subscriptionPlans.map((plan) => {
              const price = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;
              const isCurrent = user.planTier === plan.id.replace('plan-', '');

              return (
                <div
                  key={plan.id}
                  className={`p-5 rounded-2xl border flex flex-col justify-between relative transition-all ${
                    plan.recommended
                      ? 'bg-slate-950 border-orange-500/50 shadow-xl shadow-orange-500/10'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-orange-600 text-white text-[10px] font-bold tracking-wide shadow-md">
                      MOST POPULAR CPA TIER
                    </div>
                  )}

                  <div>
                    <h3 className="text-base font-bold text-white">{plan.name}</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">{plan.documentScansPerMonth} AI OCR inspections / mo</p>

                    <div className="mt-4 mb-4">
                      <span className="text-3xl font-extrabold text-white">${price}</span>
                      <span className="text-slate-400 text-xs"> / month</span>
                    </div>

                    <div className="space-y-2.5 pt-4 border-t border-slate-800/80">
                      {plan.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-slate-300 text-[11px]">
                          <Check className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800">
                    {isCurrent ? (
                      <button
                        disabled
                        className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-400 font-semibold text-center cursor-not-allowed border border-slate-700"
                      >
                        Current Active Plan
                      </button>
                    ) : (
                      <button
                        onClick={() => handleSelectPlan(plan)}
                        disabled={upgradingPlanId === plan.id}
                        className={`w-full py-2.5 rounded-xl font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                          plan.recommended
                            ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-orange-600/20'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                        }`}
                      >
                        {upgradingPlanId === plan.id ? (
                          <span className="animate-pulse">Upgrading Account...</span>
                        ) : (
                          <>
                            <CreditCard className="w-4 h-4" />
                            <span>Upgrade to {plan.name}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center text-slate-400 text-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-slate-300 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>30-Day Money Back Guarantee • SOC2 Type II Certified Security</span>
            </div>
            <span className="text-[11px] text-slate-500">Need custom enterprise licenses? Contact enterprise@collectdoc.ai</span>
          </div>

        </div>

      </div>
    </div>
  );
};
