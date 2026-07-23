import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ProblemCard } from './components/ProblemCard';
import { ProblemDetailModal } from './components/ProblemDetailModal';
import { SaaSBlueprintView } from './components/SaaSBlueprintView';
import { InteractivePrototype } from './components/InteractivePrototype';
import { RedditScannerModal } from './components/RedditScannerModal';
import { RedditOutreachModal } from './components/RedditOutreachModal';
import { CustomIdeaModal } from './components/CustomIdeaModal';
import { CollectDocApp } from './components/CollectDocApp';
import { PainPoint, SaasBlueprint } from './types';
import { Flame, Sparkles, RefreshCw, MessageSquare, AlertCircle, ArrowUpRight, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeMainView, setActiveMainView] = useState<'collect-doc-saas' | 'reddit-explorer'>('collect-doc-saas');

  const [painPoints, setPainPoints] = useState<PainPoint[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Active Modals & Views
  const [selectedDetailPain, setSelectedDetailPain] = useState<PainPoint | null>(null);
  const [selectedOutreachPain, setSelectedOutreachPain] = useState<PainPoint | null>(null);
  const [activeBlueprint, setActiveBlueprint] = useState<SaasBlueprint | null>(null);
  const [activePrototypeBlueprint, setActivePrototypeBlueprint] = useState<SaasBlueprint | null>(null);

  const [isGeneratingBlueprint, setIsGeneratingBlueprint] = useState<boolean>(false);
  const [generatingPainId, setGeneratingPainId] = useState<string | null>(null);

  const [showScanner, setShowScanner] = useState<boolean>(false);
  const [showCustomIdea, setShowCustomIdea] = useState<boolean>(false);

  // Fetch initial pain points
  useEffect(() => {
    async function loadPainPoints() {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/reddit/trending?category=${selectedCategory}`);
        const json = await res.json();
        if (json.success && json.data) {
          setPainPoints(json.data);
        }
      } catch (err) {
        console.error('Error fetching pain points:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadPainPoints();
  }, [selectedCategory]);

  // Sort pain points by commercial demand (Pain Score 9 + High WTP + Upvotes) - CollectDoc AI on top
  const sortedPainPoints = [...painPoints].sort((a, b) => {
    if (a.id === 'pain-client-onboarding-docs') return -1;
    if (b.id === 'pain-client-onboarding-docs') return 1;
    const scoreA = (a.painScore * 100) + (a.willingnessToPay.includes('High') ? 200 : 50) + a.upvotesCount;
    const scoreB = (b.painScore * 100) + (b.willingnessToPay.includes('High') ? 200 : 50) + b.upvotesCount;
    return scoreB - scoreA;
  });

  // Filter pain points by search query
  const filteredPainPoints = sortedPainPoints.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.userQuote.toLowerCase().includes(q) ||
      item.subreddit.toLowerCase().includes(q) ||
      item.targetPersona.toLowerCase().includes(q)
    );
  });

  // Generate SaaS Blueprint
  const handleGenerateBlueprint = async (painPoint: PainPoint) => {
    setIsGeneratingBlueprint(true);
    setGeneratingPainId(painPoint.id);
    try {
      const res = await fetch('/api/saas/generate-spec', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ painPoint }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setActiveBlueprint(json.data);
      }
    } catch (err) {
      console.error('Error generating spec:', err);
    } finally {
      setIsGeneratingBlueprint(false);
      setGeneratingPainId(null);
    }
  };

  const handleScannerResultsFound = (newItems: PainPoint[]) => {
    setPainPoints((prev) => [...newItems, ...prev]);
  };

  if (activeMainView === 'collect-doc-saas') {
    return (
      <CollectDocApp
        onOpenMarketResearch={() => setActiveMainView('reddit-explorer')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Top Bar Switcher when in Reddit Research mode */}
      <div className="bg-gradient-to-r from-orange-950/80 via-slate-900 to-slate-950 border-b border-orange-500/20 px-4 py-2 text-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-orange-400" />
          <span className="font-bold text-white">CollectDoc AI Product Active</span>
          <span className="text-slate-400 hidden sm:inline">• You are exploring the Reddit Market Validation engine for CollectDoc AI.</span>
        </div>
        <button
          onClick={() => setActiveMainView('collect-doc-saas')}
          className="px-3 py-1 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
        >
          <span>Open CollectDoc AI App</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Header Bar */}
      <Header
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenScanner={() => setShowScanner(true)}
        onOpenCustomIdea={() => setShowCustomIdea(true)}
        isScanning={false}
      />

      {/* Main Body Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* If Active Blueprint is set, show SaaS Spec View */}
        {activeBlueprint ? (
          <SaaSBlueprintView
            blueprint={activeBlueprint}
            onBack={() => setActiveBlueprint(null)}
            onLaunchPrototype={(bp) => setActivePrototypeBlueprint(bp)}
            onOpenOutreach={() => {
              const matchedPain = painPoints.find((p) => p.id === activeBlueprint.problemId);
              if (matchedPain) setSelectedOutreachPain(matchedPain);
            }}
          />
        ) : (
          <>
            {/* Banner Overview */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl mb-8 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 font-semibold text-xs mb-3">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span>Ranked by Commercial Demand • Pain Score 9/10 • $99+/mo WTP</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Reddit SaaS Pain Points & Commercial Demand
                  </h2>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Analyzing active subreddits (<span className="text-orange-400 font-mono">r/SaaS</span>,{' '}
                    <span className="text-orange-400 font-mono">r/smallbusiness</span>,{' '}
                    <span className="text-orange-400 font-mono">r/sales</span>) for authentic problems with high willingness-to-pay.
                  </p>
                </div>

                {/* Highlight Spotlight CTA for #1 Highest Demand Problem */}
                {filteredPainPoints.length > 0 && (
                  <div className="bg-slate-950/80 border border-orange-500/30 hover:border-orange-500/60 rounded-xl p-4 sm:p-5 flex flex-col justify-between shrink-0 lg:max-w-xs transition-all shadow-lg">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-orange-400 mb-1">
                        <span className="flex items-center gap-1 uppercase tracking-wider">
                          <Flame className="w-3.5 h-3.5 text-orange-500" /> #1 Highest Demand
                        </span>
                        <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                          {filteredPainPoints[0].willingnessToPay}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-100 line-clamp-2">
                        {filteredPainPoints[0].title}
                      </h4>
                      <p className="text-[11px] text-slate-400 italic line-clamp-2 mt-1">
                        "{filteredPainPoints[0].userQuote}"
                      </p>
                    </div>

                    <button
                      id="btn-hero-build-top-demand"
                      onClick={() => handleGenerateBlueprint(filteredPainPoints[0])}
                      disabled={isGeneratingBlueprint}
                      className="mt-3 w-full flex items-center justify-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white shadow-md transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Build Blueprint for #1 Demand</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Generation Overlay / Loading Banner */}
            {isGeneratingBlueprint && (
              <div className="bg-slate-900/90 border border-orange-500/50 rounded-2xl p-6 mb-8 text-center shadow-2xl flex flex-col items-center justify-center gap-3 animate-pulse">
                <RefreshCw className="w-8 h-8 text-orange-500 animate-spin" />
                <div>
                  <h3 className="text-base font-bold text-white">Generating Complete B2B SaaS Blueprint with Gemini AI...</h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Designing product architecture, pricing tiers, MVP feature set, and Reddit launch strategy.
                  </p>
                </div>
              </div>
            )}

            {/* Grid of Pain Points */}
            {isLoading ? (
              <div className="py-20 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
                <RefreshCw className="w-8 h-8 animate-spin text-orange-500" />
                <p className="text-sm font-medium">Loading Reddit pain points...</p>
              </div>
            ) : filteredPainPoints.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPainPoints.map((item) => (
                  <ProblemCard
                    key={item.id}
                    painPoint={item}
                    onViewDetails={(p) => setSelectedDetailPain(p)}
                    onGenerateBlueprint={(p) => handleGenerateBlueprint(p)}
                    onOpenOutreach={(p) => setSelectedOutreachPain(p)}
                    isGenerating={isGeneratingBlueprint && generatingPainId === item.id}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
                <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-200">No pain points match your search</h3>
                <p className="text-xs text-slate-400 mt-1 mb-4">Try clearing filters or click "Scan Reddit Live" to search for new topics.</p>
                <button
                  id="btn-clear-search"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">Reddit SaaS Pain Point Finder</span>
            <span>•</span>
            <span>Powered by Gemini 3.6 Flash</span>
          </div>
          <div className="text-slate-400">
            Find authentic problems • Validate WTP • Build SaaS Products
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedDetailPain && (
        <ProblemDetailModal
          painPoint={selectedDetailPain}
          onClose={() => setSelectedDetailPain(null)}
          onGenerateBlueprint={(p) => handleGenerateBlueprint(p)}
          onOpenOutreach={(p) => setSelectedOutreachPain(p)}
        />
      )}

      {selectedOutreachPain && (
        <RedditOutreachModal
          painPoint={selectedOutreachPain}
          onClose={() => setSelectedOutreachPain(null)}
        />
      )}

      {activePrototypeBlueprint && (
        <InteractivePrototype
          blueprint={activePrototypeBlueprint}
          onClose={() => setActivePrototypeBlueprint(null)}
        />
      )}

      {showScanner && (
        <RedditScannerModal
          onClose={() => setShowScanner(false)}
          onResultsFound={handleScannerResultsFound}
        />
      )}

      {showCustomIdea && (
        <CustomIdeaModal
          onClose={() => setShowCustomIdea(false)}
          onSubmitCustomProblem={(p) => handleGenerateBlueprint(p)}
        />
      )}
    </div>
  );
}
