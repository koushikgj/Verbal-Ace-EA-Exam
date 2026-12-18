import React, { useState } from 'react';
import { Question, UserAnswerRecord, Category } from '../types/verbal';
import { QUESTION_BANK } from '../data/questionBank';
import { 
  AlertCircle, 
  CheckCircle2, 
  Trash2, 
  Bookmark, 
  Lightbulb, 
  Clock, 
  ArrowRight,
  Filter,
  Sparkles
} from 'lucide-react';

interface ErrorItem {
  record: UserAnswerRecord;
  question: Question;
}

interface ErrorLogViewProps {
  errorItems: ErrorItem[];
  onRemoveError: (questionId: string) => void;
  onUpdateNotes: (questionId: string, notes: string) => void;
  onOpenAICoachWithQuestion: (question: Question, selectedIndex?: number) => void;
  onStartCategoryDrill: (category: Category) => void;
}

export const ErrorLogView: React.FC<ErrorLogViewProps> = ({
  errorItems,
  onRemoveError,
  onUpdateNotes,
  onOpenAICoachWithQuestion,
  onStartCategoryDrill,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>('ALL');
  const [activeEditingId, setActiveEditingId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState<string>('');

  const filteredErrors = errorItems.filter((item) => {
    if (selectedCategory !== 'ALL' && item.question.category !== selectedCategory) return false;
    return true;
  });

  const handleStartEdit = (id: string, currentNotes?: string) => {
    setActiveEditingId(id);
    setTempNotes(currentNotes || '');
  };

  const handleSaveNotes = (id: string) => {
    onUpdateNotes(id, tempNotes);
    setActiveEditingId(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-0.5">
            Error Diagnostic Notebook
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Missed Questions & Trap Diagnostics
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Analyze your cognitive blindspots and record personal takeaways to ensure no mistake is repeated.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(['ALL', 'SC', 'CR', 'RC'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'ALL' ? `All (${errorItems.length})` : cat}
            </button>
          ))}
        </div>
      </div>

      {filteredErrors.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Your Error Notebook is Clean!
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
              Missed questions from practice drills and mock simulations will automatically collect here for structured review.
            </p>
          </div>
          <button
            onClick={() => onStartCategoryDrill('SC')}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
          >
            Start Practice Drills
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredErrors.map(({ record, question }) => {
            const isEditing = activeEditingId === question.id;
            const selectedLetter = record.selectedOptionIndex >= 0 ? String.fromCharCode(65 + record.selectedOptionIndex) : 'None';
            const correctLetter = String.fromCharCode(65 + question.correctIndex);

            return (
              <div
                key={question.id}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4"
              >
                {/* Meta row */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-blue-700">{question.category}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-700 font-medium">{question.subtopic}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-500 font-mono">
                      Logged {new Date(record.timestamp).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-slate-500">
                      Spent: {record.timeSpentSeconds}s
                    </span>
                    <button
                      onClick={() => onRemoveError(question.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer transition-colors"
                      title="Remove from notebook"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Prompt */}
                <div
                  className="text-sm font-serif-reading text-slate-900 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: question.prompt }}
                />

                {/* Answer Summary Pills */}
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-2.5 py-1 bg-rose-50 text-rose-800 rounded border border-rose-200">
                    Your Selection: <strong>Option {selectedLetter}</strong> (Missed)
                  </span>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded border border-emerald-200">
                    Correct Choice: <strong>Option {correctLetter}</strong>
                  </span>
                </div>

                {/* Explanation */}
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1.5 font-serif-reading text-slate-700">
                  <div className="font-sans font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                    Core Rationale:
                  </div>
                  <p>{question.explanation}</p>
                </div>

                {/* User Personal Reflection Notes */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                      <Bookmark className="w-3.5 h-3.5 text-blue-600" />
                      <span>Executive Reflection & Takeaway:</span>
                    </span>

                    {!isEditing && (
                      <button
                        onClick={() => handleStartEdit(question.id, record.userNotes)}
                        className="text-blue-700 hover:underline cursor-pointer"
                      >
                        {record.userNotes ? 'Edit Notes' : '+ Add Note'}
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-2">
                      <textarea
                        value={tempNotes}
                        onChange={(e) => setTempNotes(e.target.value)}
                        placeholder="Write down what caused you to pick the wrong option (e.g., misread modifier, missed extreme qualifier in B, rushed under 45s)..."
                        className="w-full p-2.5 border border-slate-300 rounded-lg text-xs font-sans text-slate-800 focus:outline-blue-600"
                        rows={2}
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setActiveEditingId(null)}
                          className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveNotes(question.id)}
                          className="px-3 py-1 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : record.userNotes ? (
                    <p className="p-2.5 bg-blue-50/50 border border-blue-100 rounded-lg text-xs text-blue-950 italic">
                      "{record.userNotes}"
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 italic">
                      No notes recorded yet. Add your personal diagnostic takeaway.
                    </p>
                  )}
                </div>

                {/* AI Coach Action Button */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    onClick={() => onOpenAICoachWithQuestion(question, record.selectedOptionIndex)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ask AI Coach for Deep Breakdown</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
