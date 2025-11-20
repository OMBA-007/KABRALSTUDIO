import React, { useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { generateMarketingIdea } from '../services/geminiService';

const AiAssistant: React.FC = () => {
  const [businessType, setBusinessType] = useState('');
  const [goal, setGoal] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessType || !goal) return;

    setLoading(true);
    const idea = await generateMarketingIdea(businessType, goal);
    setResult(idea);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-brand-900 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-brand-500 rounded-full opacity-20 blur-3xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-brand-500/20 p-2 rounded-lg">
            <Sparkles className="text-brand-400" size={24} />
          </div>
          <h3 className="text-2xl font-bold">AI Marketing Assistant</h3>
        </div>
        
        <p className="text-gray-300 mb-6">
          Stuck on content ideas? Ask our Gemini-powered AI assistant for a quick social media strategy post tailored to your business.
        </p>

        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Business Type</label>
            <input
              type="text"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              placeholder="e.g. Coffee Shop, Real Estate Agency"
              className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Primary Goal</label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
            >
              <option value="">Select a goal...</option>
              <option value="Increase Brand Awareness">Increase Brand Awareness</option>
              <option value="Drive Sales">Drive Sales</option>
              <option value="Engage Community">Engage Community</option>
              <option value="Promote New Product">Promote New Product</option>
            </select>
          </div>
          
          <button
            type="submit"
            disabled={loading || !businessType || !goal}
            className="w-full bg-brand-600 hover:bg-brand-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
            {loading ? 'Thinking...' : 'Generate Idea'}
          </button>
        </form>

        {result && (
          <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
            <h4 className="text-brand-300 font-semibold text-sm uppercase tracking-wider mb-2">AI Suggestion</h4>
            <p className="text-gray-100 leading-relaxed whitespace-pre-line">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiAssistant;
