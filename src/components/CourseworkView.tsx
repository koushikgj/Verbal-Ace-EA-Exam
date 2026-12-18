import React, { useState } from 'react';
import { COURSEWORK_DATA, CHEAT_SHEET_TIPS } from '../data/coursework';
import { Category } from '../types/verbal';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Lightbulb, 
  ArrowRight, 
  FileText, 
  Zap, 
  ChevronDown, 
  ChevronUp,
  SlidersHorizontal,
  Bookmark
} from 'lucide-react';

interface CourseworkViewProps {
  onStartCategoryDrill: (category: Category) => void;
  onLaunchExam: () => void;
}

export const CourseworkView: React.FC<CourseworkViewProps> = ({
  onStartCategoryDrill,
  onLaunchExam,
}) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('sentence-correction');
  const [expandedTopicId, setExpandedTopicId] = useState<string>('subject-verb-agreement');
  const [showCheatSheet, setShowCheatSheet] = useState<boolean>(false);

  const currentPillar = COURSEWORK_DATA.find((p) => p.id === selectedPillarId) || COURSEWORK_DATA[0];

  const getCategoryFromPillar = (pillarId: string): Category => {
    if (pillarId === 'sentence-correction') return 'SC';
    if (pillarId === 'critical-reasoning') return 'CR';
    return 'RC';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Editorial Hero Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">
              Executive Assessment Syllabus
              <span aria-hidden="true">·</span>
              Verbal Section Program
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Targeted Coursework & Strategic Mastery
            </h1>
            <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
              Master the three distinct verbal components—Sentence Correction, Critical Reasoning, and Reading Comprehension—anchored by rigorous timing management and the critical 14-question, 2-module protocol.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowCheatSheet(!showCheatSheet)}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                showCheatSheet
                  ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>{showCheatSheet ? 'Hide Cheat Sheet' : 'Quick Cheat Sheet'}</span>
            </button>
            <button
              onClick={onLaunchExam}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              Take Mock Exam
            </button>
          </div>
        </div>
      </div>

      {/* Quick Cheat Sheet Drawer / Panel */}
      {showCheatSheet && (
        <section className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-600" />
              <h2 className="text-sm font-bold text-amber-900">
                Executive Assessment Tactical Cheat Sheet (The 7 Core Rules)
              </h2>
            </div>
            <span className="text-xs text-amber-700">Instant Recall</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {CHEAT_SHEET_TIPS.map((tip, idx) => (
              <div key={idx} className="bg-white border border-amber-200/80 rounded-lg p-3 text-xs space-y-1.5 shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-semibold text-amber-800">
                  <span>{tip.category}</span>
                  <span className="font-mono text-slate-400">#0{idx + 1}</span>
                </div>
                <div className="font-semibold text-slate-900">{tip.title}</div>
                <p className="text-slate-600 leading-relaxed">{tip.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Pillar Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
        {COURSEWORK_DATA.map((pillar) => {
          const isActive = selectedPillarId === pillar.id;
          return (
            <button
              key={pillar.id}
              onClick={() => {
                setSelectedPillarId(pillar.id);
                if (pillar.topics.length > 0) {
                  setExpandedTopicId(pillar.topics[0].id);
                }
              }}
              className={`p-3 text-left rounded-lg transition-all cursor-pointer ${
                isActive
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-0.5">
                Pillar 0{pillar.pillarNumber}
              </div>
              <div className="font-semibold text-xs sm:text-sm line-clamp-1">{pillar.title}</div>
              <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-500 font-mono">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{pillar.timeTarget.split(' ')[0]}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Pillar Overview Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Pillar 0{currentPillar.pillarNumber} Core Theory
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">
              {currentPillar.title} — {currentPillar.subtitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              {currentPillar.summary}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 border border-blue-100 text-blue-800 text-xs font-medium rounded-lg">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>Target: {currentPillar.timeTarget}</span>
            </div>

            {currentPillar.id !== 'pacing-protocol' && (
              <button
                onClick={() => onStartCategoryDrill(getCategoryFromPillar(currentPillar.id))}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>Drill {currentPillar.id === 'sentence-correction' ? 'SC' : currentPillar.id === 'critical-reasoning' ? 'CR' : 'RC'} Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Executive Tips for this pillar */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4 space-y-2">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Bookmark className="w-3.5 h-3.5 text-blue-600" />
            Executive Mindset & High-Yield Protocols
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600">
            {currentPillar.executiveTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-0.5">·</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Subtopics and Codified Rules */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 tracking-tight">
            Detailed Rules & Implementation Frameworks
          </h3>
          <span className="text-xs text-slate-500">
            {currentPillar.topics.length} Sub-modules available
          </span>
        </div>

        <div className="space-y-3">
          {currentPillar.topics.map((topic, topicIdx) => {
            const isExpanded = expandedTopicId === topic.id;
            return (
              <div
                key={topic.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs transition-all"
              >
                {/* Topic Header Accordion Trigger */}
                <button
                  onClick={() => setExpandedTopicId(isExpanded ? '' : topic.id)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-50 text-blue-700 text-xs font-mono font-bold">
                      {topicIdx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{topic.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {topic.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-mono">
                      {topic.rules.length} {topic.rules.length === 1 ? 'Rule' : 'Rules'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </div>
                </button>

                {/* Expanded Rules Content */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-5 bg-slate-50/40">
                    <p className="text-xs text-slate-600 leading-relaxed italic">
                      {topic.description}
                    </p>

                    <div className="grid grid-cols-1 gap-4">
                      {topic.rules.map((rule, rIdx) => (
                        <div
                          key={rIdx}
                          className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 shadow-2xs"
                        >
                          <div className="flex items-center justify-between">
                            <h5 className="text-xs sm:text-sm font-bold text-slate-900">
                              {rule.ruleTitle}
                            </h5>
                          </div>

                          <p className="text-xs text-slate-700 leading-relaxed">
                            {rule.explanation}
                          </p>

                          {/* Example Comparison Box (if available) */}
                          {(rule.incorrectExample || rule.correctExample) && (
                            <div className="space-y-2 pt-1">
                              {rule.incorrectExample && (
                                <div className="p-2.5 bg-rose-50/70 border border-rose-200 rounded-md text-xs space-y-1">
                                  <div className="flex items-center gap-1.5 font-semibold text-rose-800">
                                    <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                                    <span>Grammatically Flawed / Trap Phrasing:</span>
                                  </div>
                                  <p className="text-rose-950 font-serif-reading italic pl-5">
                                    "{rule.incorrectExample}"
                                  </p>
                                </div>
                              )}

                              {rule.correctExample && (
                                <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-md text-xs space-y-1">
                                  <div className="flex items-center gap-1.5 font-semibold text-emerald-800">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                    <span>Pristine Standard Business English:</span>
                                  </div>
                                  <p className="text-emerald-950 font-serif-reading italic pl-5">
                                    "{rule.correctExample}"
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Tactical Takeaway Tip */}
                          <div className="flex items-start gap-2 p-2 bg-blue-50/70 border border-blue-100 rounded-md text-xs text-blue-900">
                            <Lightbulb className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                            <div>
                              <strong className="font-semibold">Executive Shortcut:</strong>{' '}
                              <span>{rule.tacticalTip}</span>
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Pacing Speedometer Callout (Pillar 4 Highlight) */}
      <div className="bg-slate-900 text-white rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
              The 14-Question Executive Pacing Standard
            </div>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Strict Time Budgeting Protocol (30:00 Total Window)
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
            2 Modules × 7 Questions
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-3 bg-slate-800/80 border border-slate-700 rounded-lg space-y-1">
            <div className="text-xs text-slate-400 font-medium">Sentence Correction</div>
            <div className="text-lg font-bold text-emerald-400 font-mono">60–75s</div>
            <p className="text-[11px] text-slate-300">
              Your primary time bank. Use vertical splits to resolve in under 70 seconds.
            </p>
          </div>

          <div className="p-3 bg-slate-800/80 border border-slate-700 rounded-lg space-y-1">
            <div className="text-xs text-slate-400 font-medium">Critical Reasoning</div>
            <div className="text-lg font-bold text-amber-400 font-mono">90–120s</div>
            <p className="text-[11px] text-slate-300">
              Isolate the premise vs. conclusion in 45s, then pre-phrase the assumption flaw.
            </p>
          </div>

          <div className="p-3 bg-slate-800/80 border border-slate-700 rounded-lg space-y-1">
            <div className="text-xs text-slate-400 font-medium">Reading Comprehension</div>
            <div className="text-lg font-bold text-cyan-400 font-mono">2.5–3 min</div>
            <p className="text-[11px] text-slate-300">
              Passage mapping (90s) amortized across the question set. Detail line retrieval.
            </p>
          </div>
        </div>

        <div className="p-3 bg-blue-950/60 border border-blue-800/60 rounded-lg flex items-start gap-2.5 text-xs text-blue-200">
          <SlidersHorizontal className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-white">The Critical 90-Second Module 1 Review Window:</strong>{' '}
            Because your Module 1 performance anchors whether you enter the high-difficulty scoring band in Module 2, plan to finish Question 7 with at least 1:30 remaining. Use the Review Screen to verify flagged questions before finalizing.
          </div>
        </div>
      </div>

    </div>
  );
};
