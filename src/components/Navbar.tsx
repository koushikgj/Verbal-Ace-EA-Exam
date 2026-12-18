import React from 'react';
import { BookOpen, Target, Award, Clock, AlertCircle, Sparkles } from 'lucide-react';

export type NavTab = 'coursework' | 'drills' | 'exam' | 'pacing' | 'error-log';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onLaunchExam: () => void;
  onOpenAICoach: () => void;
  errorCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onLaunchExam,
  onOpenAICoach,
  errorCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => onSelectTab('coursework')}
          className="text-left group cursor-pointer focus:outline-none"
        >
          <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
            VerbalAce <span className="text-blue-700">EA</span>
          </span>
        </button>

        {/* Zone 2: 4-6 clean text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <button
            onClick={() => onSelectTab('coursework')}
            className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 border-b-2 ${
              activeTab === 'coursework'
                ? 'border-blue-700 text-blue-700 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Coursework</span>
          </button>

          <button
            onClick={() => onSelectTab('drills')}
            className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 border-b-2 ${
              activeTab === 'drills'
                ? 'border-blue-700 text-blue-700 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>Practice Drills</span>
            <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded-sm border border-slate-200">
              315
            </span>
          </button>

          <button
            onClick={() => onSelectTab('exam')}
            className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 border-b-2 ${
              activeTab === 'exam'
                ? 'border-blue-700 text-blue-700 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Exam Simulator</span>
          </button>

          <button
            onClick={() => onSelectTab('pacing')}
            className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 border-b-2 ${
              activeTab === 'pacing'
                ? 'border-blue-700 text-blue-700 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Pacing Lab</span>
          </button>

          <button
            onClick={() => onSelectTab('error-log')}
            className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 border-b-2 ${
              activeTab === 'error-log'
                ? 'border-blue-700 text-blue-700 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            <span>Error Log</span>
            {errorCount > 0 && (
              <span className="text-xs font-mono tabular-nums px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded-sm">
                {errorCount}
              </span>
            )}
          </button>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAICoach}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            title="Ask AI Verbal Coach"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">AI Verbal Coach</span>
            <span className="sm:hidden">Coach</span>
          </button>

          <button
            onClick={onLaunchExam}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-all cursor-pointer whitespace-nowrap active:scale-[0.98]"
          >
            14-Q Simulator
          </button>
        </div>

      </div>

      {/* Mobile nav bar row for small screens */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-200 bg-slate-50 px-2 py-2 text-xs">
        <button
          onClick={() => onSelectTab('coursework')}
          className={`px-2 py-1 rounded ${activeTab === 'coursework' ? 'bg-blue-100 text-blue-800 font-medium' : 'text-slate-600'}`}
        >
          Theory
        </button>
        <button
          onClick={() => onSelectTab('drills')}
          className={`px-2 py-1 rounded ${activeTab === 'drills' ? 'bg-blue-100 text-blue-800 font-medium' : 'text-slate-600'}`}
        >
          Drills
        </button>
        <button
          onClick={() => onSelectTab('exam')}
          className={`px-2 py-1 rounded ${activeTab === 'exam' ? 'bg-blue-100 text-blue-800 font-medium' : 'text-slate-600'}`}
        >
          Mock
        </button>
        <button
          onClick={() => onSelectTab('pacing')}
          className={`px-2 py-1 rounded ${activeTab === 'pacing' ? 'bg-blue-100 text-blue-800 font-medium' : 'text-slate-600'}`}
        >
          Pacing
        </button>
        <button
          onClick={() => onSelectTab('error-log')}
          className={`px-2 py-1 rounded ${activeTab === 'error-log' ? 'bg-blue-100 text-blue-800 font-medium' : 'text-slate-600'}`}
        >
          Errors ({errorCount})
        </button>
      </div>
    </header>
  );
};
