import React, { useState, useEffect } from 'react';
import { Question } from '../types/verbal';
import { Sparkles, Send, X, Bot, ArrowRight, Lightbulb } from 'lucide-react';

interface AICoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeQuestion?: Question;
  selectedOptionIndex?: number;
}

export const AICoachModal: React.FC<AICoachModalProps> = ({
  isOpen,
  onClose,
  activeQuestion,
  selectedOptionIndex,
}) => {
  const [userQuery, setUserQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<string>('');

  // Auto-run explanation when opened with an active question
  useEffect(() => {
    if (isOpen && activeQuestion) {
      handleGetExplanation();
    } else if (isOpen && !activeQuestion) {
      setAnalysisResult('Welcome to your Executive Assessment Verbal AI Tutor! You can ask me any grammar rule, argument deconstruction question, or verbal strategy query.');
    }
  }, [isOpen, activeQuestion?.id]);

  if (!isOpen) return null;

  const handleGetExplanation = async (customPrompt?: string) => {
    setLoading(true);
    try {
      const promptToSend = customPrompt || userQuery || 'Provide full tactical breakdown, argument core/splits, and why wrong options fail.';
      
      const payload: any = {
        userPrompt: promptToSend,
        category: activeQuestion?.category || 'General Verbal',
      };

      if (activeQuestion) {
        payload.question = activeQuestion.prompt;
        payload.options = activeQuestion.options;
        payload.correctAnswer = String.fromCharCode(65 + activeQuestion.correctIndex);
        if (selectedOptionIndex !== undefined && selectedOptionIndex >= 0) {
          payload.selectedAnswer = String.fromCharCode(65 + selectedOptionIndex);
        }
      }

      const res = await fetch('/api/gemini/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.analysis) {
        setAnalysisResult(data.analysis);
      } else {
        setAnalysisResult('Unable to retrieve AI analysis at this moment.');
      }
    } catch (err: any) {
      console.error('AI Coach error:', err);
      setAnalysisResult('Communication error. Please ensure network connectivity and verify server logs.');
    } finally {
      setLoading(false);
      setUserQuery('');
    }
  };

  const quickPrompts = [
    'Why is my selected option a trap?',
    'Give me the 60-second executive shortcut',
    'Deconstruct the Argument Core (Premise / Assumption / Conclusion)',
    'Show me the vertical grammatical split',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur-xs">
      <div className="bg-white border-l border-slate-200 w-full max-w-xl h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                VerbalAce AI Coach
              </h2>
              <div className="text-[11px] text-slate-500 font-mono">
                Powered by Gemini 3.8 Flash
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          
          {/* Active Question Context Banner (if present) */}
          {activeQuestion && (
            <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-lg text-xs space-y-1 text-slate-700">
              <div className="flex items-center justify-between font-semibold text-blue-900">
                <span>Analyzing Question: {activeQuestion.category} · {activeQuestion.subtopic}</span>
                {selectedOptionIndex !== undefined && selectedOptionIndex >= 0 && (
                  <span className="font-mono text-rose-700">
                    Your Choice: {String.fromCharCode(65 + selectedOptionIndex)}
                  </span>
                )}
              </div>
              <p className="line-clamp-2 italic font-serif-reading text-slate-600">
                "{activeQuestion.prompt.replace(/<[^>]*>?/gm, '')}"
              </p>
            </div>
          )}

          {/* Quick Tactical Prompt Pills */}
          {activeQuestion && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                Quick Diagnostic Inquiries:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((qp, qIdx) => (
                  <button
                    key={qIdx}
                    onClick={() => handleGetExplanation(qp)}
                    disabled={loading}
                    className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 hover:bg-blue-50 hover:text-blue-800 hover:border-blue-200 border border-slate-200 rounded-lg text-slate-700 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* AI Response Display Area */}
          <div className="space-y-3 pt-2">
            {loading ? (
              <div className="p-8 text-center space-y-3">
                <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs text-slate-500">
                  Deconstructing question mechanics & trap structures...
                </p>
              </div>
            ) : analysisResult ? (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs leading-relaxed text-slate-800 font-sans whitespace-pre-line">
                {analysisResult}
              </div>
            ) : null}
          </div>

        </div>

        {/* Input Bar */}
        <div className="p-3.5 border-t border-slate-200 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (userQuery.trim()) handleGetExplanation();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder="Ask anything (e.g., 'Explain why Option C is out of scope')..."
              className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg text-slate-800 focus:outline-blue-600 bg-white"
            />
            <button
              type="submit"
              disabled={loading || !userQuery.trim()}
              className="p-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg disabled:opacity-40 cursor-pointer transition-colors shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
