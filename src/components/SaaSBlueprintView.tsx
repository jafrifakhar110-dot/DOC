import React, { useState } from 'react';
import { SaasBlueprint } from '../types';
import { Sparkles, Layers, DollarSign, Rocket, Code2, CheckCircle2, Play, Download, ArrowLeft, ExternalLink, Share2, Copy, Check } from 'lucide-react';

interface SaaSBlueprintViewProps {
  blueprint: SaasBlueprint;
  onBack: () => void;
  onLaunchPrototype: (blueprint: SaasBlueprint) => void;
  onOpenOutreach: () => void;
}

export const SaaSBlueprintView: React.FC<SaaSBlueprintViewProps> = ({
  blueprint,
  onBack,
  onLaunchPrototype,
  onOpenOutreach,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'pricing' | 'gtm'>('overview');
  const [copied, setCopied] = useState(false);

  const handleCopyMarkdown = () => {
    const markdown = `# ${blueprint.productName} - SaaS Product Specification
> ${blueprint.tagline}

## Elevator Pitch
${blueprint.elevatorPitch}

## Target Persona
${blueprint.targetPersona}

## Recommended Tech Stack
- **Frontend:** ${blueprint.techStack.frontend}
- **Backend:** ${blueprint.techStack.backend}
- **Database:** ${blueprint.techStack.database}
- **AI / Integrations:** ${blueprint.techStack.aiOrThirdParty}

## Core MVP Features
${blueprint.features.map((f) => `- [${f.isMvp ? 'MVP' : 'Phase 2'}] **${f.name}**: ${f.description}`).join('\n')}

## Pricing Tiers
${blueprint.pricingTiers.map((p) => `### ${p.name} (${p.price}/${p.billingPeriod})\nTarget: ${p.targetAudience}\n- ${p.features.join('\n- ')}`).join('\n\n')}

## Reddit Go-To-Market (GTM) Plan
- **Target Subreddits:** ${blueprint.gtmStrategy.redditTargetSubreddits.join(', ')}
- **Launch Hook:** ${blueprint.gtmStrategy.launchHookPost}
- **DM Strategy:** ${blueprint.gtmStrategy.dmStrategy}
- **First 100 Customers Action Plan:**
${blueprint.gtmStrategy.first100CustomersPlan.map((s) => `1. ${s}`).join('\n')}
`;

    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in duration-300">
      {/* Top navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          id="btn-blueprint-back"
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pain Points</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            id="btn-export-markdown"
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 cursor-pointer transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Spec!' : 'Export Spec (MD)'}</span>
          </button>

          <button
            id="btn-launch-prototype-top"
            onClick={() => onLaunchPrototype(blueprint)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-orange-600/20 cursor-pointer transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Launch Interactive SaaS Prototype</span>
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-semibold text-xs mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reddit-Validated SaaS Opportunity</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {blueprint.productName}
            </h1>
            <p className="text-lg font-medium text-orange-300 mt-1 max-w-2xl">
              {blueprint.tagline}
            </p>
            <p className="text-sm text-slate-300 mt-3 max-w-3xl leading-relaxed">
              {blueprint.elevatorPitch}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 shrink-0 text-center min-w-[200px]">
            <div className="text-xs text-slate-400 font-medium">3-Month ARR Goal</div>
            <div className="text-2xl font-bold text-emerald-400 mt-1">
              {blueprint.estimatedMonthlyRevenue3Months}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Target Persona: {blueprint.targetPersona}</div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 mt-8 pt-6 border-t border-slate-800/80 overflow-x-auto text-sm">
          <button
            id="tab-overview"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Tech Stack & Overview</span>
          </button>

          <button
            id="tab-features"
            onClick={() => setActiveTab('features')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'features'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>MVP Feature Spec ({blueprint.features.length})</span>
          </button>

          <button
            id="tab-pricing"
            onClick={() => setActiveTab('pricing')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'pricing'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Pricing Model</span>
          </button>

          <button
            id="tab-gtm"
            onClick={() => setActiveTab('gtm')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'gtm'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Rocket className="w-4 h-4" />
            <span>Reddit GTM Launch Plan</span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-md">
              <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-orange-400" />
                <span>Recommended Technical Architecture</span>
              </h3>
              <div className="space-y-3 text-sm">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <div className="text-xs text-slate-400 font-semibold uppercase">Frontend</div>
                  <div className="text-slate-200 font-medium mt-0.5">{blueprint.techStack.frontend}</div>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <div className="text-xs text-slate-400 font-semibold uppercase">Backend API</div>
                  <div className="text-slate-200 font-medium mt-0.5">{blueprint.techStack.backend}</div>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <div className="text-xs text-slate-400 font-semibold uppercase">Database & Storage</div>
                  <div className="text-slate-200 font-medium mt-0.5">{blueprint.techStack.database}</div>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <div className="text-xs text-slate-400 font-semibold uppercase">AI & Key Integrations</div>
                  <div className="text-slate-200 font-medium mt-0.5">{blueprint.techStack.aiOrThirdParty}</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-md flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>Value Proposition & Differentiation</span>
                </h3>
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 mb-4">
                  <div className="text-xs text-slate-400 font-semibold uppercase mb-1">Core Value Promise</div>
                  <p className="text-sm text-slate-200">{blueprint.valueProposition}</p>
                </div>
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                  <div className="text-xs text-slate-400 font-semibold uppercase mb-1">Differentiation Angle</div>
                  <p className="text-sm text-slate-200">{blueprint.gtmStrategy.differentiationAngle}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800">
                <button
                  id="btn-launch-prototype-overview"
                  onClick={() => onLaunchPrototype(blueprint)}
                  className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20 cursor-pointer transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Launch Interactive SaaS Prototype Sandbox</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FEATURES TAB */}
        {activeTab === 'features' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-orange-400" />
              <span>Feature Breakdown & Roadmap</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {blueprint.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800/90 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-bold text-slate-100 text-sm">{feature.name}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide ${
                          feature.isMvp
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {feature.isMvp ? 'MVP Core' : 'Phase 2'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRICING TAB */}
        {activeTab === 'pricing' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              <span>Monetization & Pricing Tiers</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blueprint.pricingTiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`bg-slate-950 border rounded-xl p-6 flex flex-col justify-between relative ${
                    idx === 1
                      ? 'border-orange-500/60 shadow-xl shadow-orange-950/20 ring-1 ring-orange-500/40'
                      : 'border-slate-800'
                  }`}
                >
                  {idx === 1 && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-orange-500 text-white font-bold text-[11px]">
                      Most Popular
                    </span>
                  )}
                  <div>
                    <h4 className="text-lg font-bold text-white">{tier.name}</h4>
                    <p className="text-xs text-slate-400 mt-1">{tier.targetAudience}</p>

                    <div className="my-4">
                      <span className="text-3xl font-extrabold text-white">{tier.price}</span>
                      <span className="text-xs text-slate-400">/{tier.billingPeriod}</span>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-300">
                      {tier.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REDDIT GTM TAB */}
        {activeTab === 'gtm' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-md space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Rocket className="w-5 h-5 text-orange-400" />
                <span>Reddit Go-To-Market (GTM) Strategy</span>
              </h3>
              <button
                id="btn-gtm-outreach"
                onClick={onOpenOutreach}
                className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-orange-400 border border-orange-500/30 text-xs font-semibold cursor-pointer transition-colors"
              >
                Generate Reddit Post/DM Draft
              </button>
            </div>

            {/* Target Subreddits */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400 font-semibold uppercase mb-2">Target Subreddits</div>
              <div className="flex flex-wrap gap-2">
                {blueprint.gtmStrategy.redditTargetSubreddits.map((sub, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/20 font-bold text-xs"
                  >
                    r/{sub.replace('r/', '')}
                  </span>
                ))}
              </div>
            </div>

            {/* Hook post */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400 font-semibold uppercase mb-1">Authentic Value Launch Hook</div>
              <p className="text-sm text-slate-200 font-medium italic">"{blueprint.gtmStrategy.launchHookPost}"</p>
            </div>

            {/* First 100 Customers Step-by-Step */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400 font-semibold uppercase mb-3">
                Action Plan: First 100 Paying Customers
              </div>
              <div className="space-y-2">
                {blueprint.gtmStrategy.first100CustomersPlan.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold shrink-0 text-[11px]">
                      {idx + 1}
                    </span>
                    <span className="mt-0.5">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
