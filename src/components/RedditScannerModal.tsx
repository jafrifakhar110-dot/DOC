import React, { useState } from 'react';
import { X, Search, RefreshCw, Flame, Sparkles, ArrowRight } from 'lucide-react';
import { PainPoint } from '../types';

interface RedditScannerModalProps {
  onClose: () => void;
  onResultsFound: (newPainPoints: PainPoint[]) => void;
}

export const RedditScannerModal: React.FC<RedditScannerModalProps> = ({
  onClose,
  onResultsFound,
}) => {
  const [subreddit, setSubreddit] = useState('SaaS');
  const [topic, setTopic] = useState('manual tasks, broken workflow, missing tool, software frustration');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const popularSubreddits = ['SaaS', 'Entrepreneur', 'smallbusiness', 'productivity', 'freelance', 'devops', 'ecommerce', 'remote-work'];

  const handleRunScan = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/reddit/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subreddit, topic }),
      });
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        onResultsFound(json.data);
        onClose();
      } else {
        setError(json.error || 'No new pain points found for this topic.');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to scan Reddit live.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-slate-100">
        <button
          id="btn-close-scanner"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 flex items-center justify-center">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Scan Reddit for Real Pain Points</h2>
            <p className="text-xs text-slate-400">Discover recent frustrated posts & missing SaaS software requests</p>
          </div>
        </div>

        <div className="space-y-4 my-4">
          {/* Subreddit input */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Target Subreddit (e.g. SaaS, Entrepreneur)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-sm">r/</span>
              <input
                type="text"
                id="input-scan-subreddit"
                value={subreddit}
                onChange={(e) => setSubreddit(e.target.value)}
                placeholder="SaaS"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              />
            </div>

            {/* Quick chips */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {popularSubreddits.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubreddit(sub)}
                  className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer transition-colors ${
                    subreddit === sub ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  r/{sub}
                </button>
              ))}
            </div>
          </div>

          {/* Topic / keywords */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Topic Keywords or Pain Search Term
            </label>
            <input
              type="text"
              id="input-scan-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., client review feedback, invoicing manual tasks"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              {error}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-2">
          <button
            id="btn-cancel-scan"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
          >
            Cancel
          </button>
          <button
            id="btn-execute-scan"
            onClick={handleRunScan}
            disabled={isLoading}
            className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-orange-600/20 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Scanning Reddit with Gemini...' : 'Start Reddit Pain Scan'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
