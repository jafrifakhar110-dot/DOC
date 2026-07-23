import React, { useState } from 'react';
import { X, Sparkles, MessageSquare, Target } from 'lucide-react';
import { PainPoint } from '../types';

interface CustomIdeaModalProps {
  onClose: () => void;
  onSubmitCustomProblem: (painPoint: PainPoint) => void;
}

export const CustomIdeaModal: React.FC<CustomIdeaModalProps> = ({
  onClose,
  onSubmitCustomProblem,
}) => {
  const [title, setTitle] = useState('');
  const [subreddit, setSubreddit] = useState('SaaS');
  const [userQuote, setUserQuote] = useState('');
  const [targetPersona, setTargetPersona] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const customPain: PainPoint = {
      id: `custom-${Date.now()}`,
      title,
      category: 'b2b-saas',
      subreddit: subreddit.startsWith('r/') ? subreddit : `r/${subreddit}`,
      sourcePostTitle: title,
      sourcePostUrl: `https://reddit.com/r/${subreddit.replace('r/', '')}`,
      userQuote: userQuote || title,
      painScore: 9,
      willingnessToPay: 'High ($99+/mo)',
      targetPersona: targetPersona || 'B2B Founders & Teams',
      marketSizeEstimate: '$300M TAM',
      existingSolutionsFail: 'Current software is clunky, overpriced, or lacks direct automated workflow integrations.',
      upvotesCount: 280,
      commentsCount: 95,
      suggestedSaasName: 'Custom SaaS Tool',
      suggestedSaasTagline: 'Automated solution for this problem',
    };

    onSubmitCustomProblem(customPain);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-slate-100">
        <button
          id="btn-close-custom-idea"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Enter Custom Reddit Problem</h2>
            <p className="text-xs text-slate-400">Convert any post or customer complaint into a SaaS spec & MVP</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 my-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Problem / Frustration Title
            </label>
            <input
              type="text"
              id="input-custom-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Managing agency client revisions across WhatsApp & Email is impossible"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Subreddit (optional)
            </label>
            <input
              type="text"
              id="input-custom-subreddit"
              value={subreddit}
              onChange={(e) => setSubreddit(e.target.value)}
              placeholder="r/freelance"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              User Frustration Quote / Raw Post Content
            </label>
            <textarea
              id="input-custom-quote"
              rows={3}
              value={userQuote}
              onChange={(e) => setUserQuote(e.target.value)}
              placeholder='e.g. "Clients send vague video notes like change the background around 2:15..."'
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Target Persona
            </label>
            <input
              type="text"
              id="input-custom-persona"
              value={targetPersona}
              onChange={(e) => setTargetPersona(e.target.value)}
              placeholder="e.g. Creative Agencies, Freelance Video Editors"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-2">
            <button
              type="button"
              id="btn-cancel-custom"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="btn-submit-custom"
              className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-orange-600/20 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate SaaS Product Spec</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
