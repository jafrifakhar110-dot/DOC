import React, { useState } from 'react';
import { SaasBlueprint } from '../types';
import { Play, Sparkles, X, Check, Copy, RefreshCw, MessageSquare, Smartphone, FileText, CheckSquare, Search, Send, ArrowRight } from 'lucide-react';

interface InteractivePrototypeProps {
  blueprint: SaasBlueprint;
  onClose: () => void;
}

export const InteractivePrototype: React.FC<InteractivePrototypeProps> = ({
  blueprint,
  onClose,
}) => {
  const pType = blueprint.prototypeConfig?.type || 'keyword-lead-finder';

  // State for input
  const [inputText, setInputText] = useState<string>(() => {
    if (pType === 'client-doc-collector') return 'Onboarding new Tax & Bookkeeping client (Apex Logistics LLC) - need Signed W-9, 2024 Form 1040, and Q3/Q4 PDF Bank Statements.';
    if (pType === 'keyword-lead-finder') return 'looking for alternative to Frame.io, video feedback tool';
    if (pType === 'transcript-parser') return 'Customer said: "We do 20 calls a week. Our current tool Otter generates summaries, but we spend 3 hours converting them into Jira acceptance criteria and user stories."';
    if (pType === 'cart-recovery-builder') return 'Luxe Athleisure Hoodie ($85). Abandoned in cart with size M selected.';
    if (pType === 'feedback-annotator') return 'At timestamp 01:24 the background logo is too dark. At 02:15 make the CTA button glow brighter.';
    return 'Analyze manual workflow for accounting and law firm client document collection';
  });

  const [isLoading, setIsLoading] = useState(false);
  const [outputData, setOutputData] = useState<any>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleRunPrototype = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/saas/run-prototype-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prototypeType: pType,
          inputText,
          extraParams: { context: blueprint.productName },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setOutputData(json.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative my-6 text-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-600/20 text-orange-400 border border-orange-500/30 flex items-center justify-center">
              <Play className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">{blueprint.productName} Sandbox</h2>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Interactive MVP Prototype
                </span>
              </div>
              <p className="text-xs text-slate-400">{blueprint.tagline}</p>
            </div>
          </div>

          <button
            id="btn-close-prototype"
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prototype Main Body */}
        <div className="py-6 overflow-y-auto space-y-6 flex-1">
          {/* Input Panel */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              {blueprint.prototypeConfig?.inputLabel || 'Enter Test Data / Input Query'}
            </label>
            <textarea
              id="input-prototype-text"
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={blueprint.prototypeConfig?.placeholderText || 'Type here...'}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Powered by Gemini AI Core • Real-time MVP execution
              </span>
              <button
                id="btn-run-prototype-action"
                onClick={handleRunPrototype}
                disabled={isLoading}
                className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-orange-600/20 cursor-pointer disabled:opacity-50 transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span>{isLoading ? 'Processing Output...' : blueprint.prototypeConfig?.primaryActionText || 'Run SaaS Tool Action'}</span>
              </button>
            </div>
          </div>

          {/* Output Panel */}
          {outputData ? (
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Live SaaS Output Preview
                </span>
                <span className="text-xs text-slate-400">Generated successfully</span>
              </div>

              {/* Dynamic Rendering by Output type */}
              <div className="text-sm text-slate-200 space-y-4">
                {/* If JSON with items array or structured object */}
                {Array.isArray(outputData) ? (
                  <div className="space-y-3">
                    {outputData.map((item: any, idx: number) => (
                      <div key={idx} className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                        <div className="font-bold text-slate-100 mb-1">{item.title || item.name || `Result #${idx + 1}`}</div>
                        <p className="text-xs text-slate-300">{item.description || item.content || JSON.stringify(item)}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3 font-sans">
                    {Object.entries(outputData).map(([key, val]: [string, any], idx: number) => (
                      <div key={idx} className="border-b border-slate-800/60 pb-2 last:border-0 last:pb-0">
                        <span className="text-xs font-semibold text-orange-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}:</span>
                        <div className="text-xs text-slate-200 mt-1 whitespace-pre-wrap">
                          {typeof val === 'object' ? JSON.stringify(val, null, 2) : String(val)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-slate-950/40 border border-dashed border-slate-800 rounded-xl p-8 text-center text-slate-400">
              <Sparkles className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-300">Click "{blueprint.prototypeConfig?.primaryActionText || 'Run SaaS Tool Action'}" above to test this product live.</p>
              <p className="text-xs text-slate-400 mt-1">This prototype runs the actual core SaaS logic using server-side Gemini AI.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>SaaS MVP Sandbox</span>
          <button
            id="btn-done-prototype"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg cursor-pointer transition-colors font-medium"
          >
            Close Sandbox
          </button>
        </div>
      </div>
    </div>
  );
};
