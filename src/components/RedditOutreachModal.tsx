import React, { useState, useEffect } from 'react';
import { PainPoint } from '../types';
import { X, MessageSquare, Copy, Check, RefreshCw, Send, FileText } from 'lucide-react';

interface RedditOutreachModalProps {
  painPoint: PainPoint;
  onClose: () => void;
}

export const RedditOutreachModal: React.FC<RedditOutreachModalProps> = ({
  painPoint,
  onClose,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [outreachData, setOutreachData] = useState<{
    redditComment: string;
    dmTemplate: string;
    standalonePostTitle: string;
    standalonePostContent: string;
  } | null>(null);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOutreach() {
      setIsLoading(true);
      try {
        const res = await fetch('/api/saas/generate-outreach', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            painPoint,
            productName: painPoint.suggestedSaasName || 'SaaS Tool',
            tagline: painPoint.suggestedSaasTagline || 'Solution for this problem',
          }),
        });
        const json = await res.json();
        if (json.success) {
          setOutreachData(json.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchOutreach();
  }, [painPoint]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative my-8 text-slate-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-orange-400" />
            <h2 className="text-lg font-bold text-white">Reddit Value-First Outreach Builder</h2>
          </div>
          <button
            id="btn-close-outreach"
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-4 overflow-y-auto space-y-6 flex-1">
          {isLoading ? (
            <div className="py-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
              <RefreshCw className="w-8 h-8 animate-spin text-orange-500" />
              <p className="text-sm font-medium">Drafting authentic, non-spammy Reddit response templates...</p>
            </div>
          ) : outreachData ? (
            <>
              {/* Comment Draft */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                    1. Value-First Reddit Comment (for r/{painPoint.subreddit.replace('r/', '')})
                  </span>
                  <button
                    id="btn-copy-comment"
                    onClick={() => copyToClipboard(outreachData.redditComment, 'comment')}
                    className="flex items-center gap-1 text-xs text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded cursor-pointer transition-colors"
                  >
                    {copiedKey === 'comment' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'comment' ? 'Copied!' : 'Copy Comment'}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 whitespace-pre-wrap bg-slate-900 p-3 rounded-lg border border-slate-800">
                  {outreachData.redditComment}
                </p>
              </div>

              {/* DM Draft */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    2. Empathetic Direct Message (DM)
                  </span>
                  <button
                    id="btn-copy-dm"
                    onClick={() => copyToClipboard(outreachData.dmTemplate, 'dm')}
                    className="flex items-center gap-1 text-xs text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded cursor-pointer transition-colors"
                  >
                    {copiedKey === 'dm' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'dm' ? 'Copied!' : 'Copy DM'}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 whitespace-pre-wrap bg-slate-900 p-3 rounded-lg border border-slate-800">
                  {outreachData.dmTemplate}
                </p>
              </div>

              {/* Standalone Post Draft */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    3. Standalone Value Post Guide
                  </span>
                  <button
                    id="btn-copy-post"
                    onClick={() =>
                      copyToClipboard(
                        `Title: ${outreachData.standalonePostTitle}\n\n${outreachData.standalonePostContent}`,
                        'post'
                      )
                    }
                    className="flex items-center gap-1 text-xs text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded cursor-pointer transition-colors"
                  >
                    {copiedKey === 'post' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'post' ? 'Copied!' : 'Copy Full Post'}</span>
                  </button>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-2">
                  <div className="font-bold text-sm text-slate-100">{outreachData.standalonePostTitle}</div>
                  <p className="text-xs text-slate-300 whitespace-pre-wrap">{outreachData.standalonePostContent}</p>
                </div>
              </div>
            </>
          ) : null}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Always respect subreddit rules and provide genuine value first.</span>
          <button
            id="btn-done-outreach"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
