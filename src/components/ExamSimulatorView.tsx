import React, { useState, useEffect } from 'react';
import { Question, ExamSession, UserAnswerRecord } from '../types/verbal';
import { QUESTION_BANK } from '../data/questionBank';
import { 
  Clock, 
  Flag, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  EyeOff, 
  SlidersHorizontal, 
  Award, 
  RotateCcw,
  Sparkles,
  BookOpen,
  Bookmark
} from 'lucide-react';

interface ExamSimulatorViewProps {
  onLogMistake: (record: UserAnswerRecord, question: Question) => void;
  onOpenAICoachWithQuestion: (question: Question, selectedIndex?: number) => void;
}

export const ExamSimulatorView: React.FC<ExamSimulatorViewProps> = ({
  onLogMistake,
  onOpenAICoachWithQuestion,
}) => {
  // Exam State
  const [examStarted, setExamStarted] = useState<boolean>(false);
  const [examCompleted, setExamCompleted] = useState<boolean>(false);
  const [isReviewScreenActive, setIsReviewScreenActive] = useState<boolean>(false);

  // Questions configuration
  const [module1Questions, setModule1Questions] = useState<Question[]>([]);
  const [module2Questions, setModule2Questions] = useState<Question[]>([]);
  const [module2Difficulty, setModule2Difficulty] = useState<'Standard' | 'Hard'>('Standard');

  // Session state
  const [currentModule, setCurrentModule] = useState<1 | 2>(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0); // 0 to 6
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(30 * 60); // 30:00
  const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);
  const [showTimer, setShowTimer] = useState<boolean>(true);

  // User responses
  // Key: questionId -> UserAnswerRecord
  const [module1Answers, setModule1Answers] = useState<Record<string, UserAnswerRecord>>({});
  const [module2Answers, setModule2Answers] = useState<Record<string, UserAnswerRecord>>({});

  // Current question active strikethrough options
  const [eliminatedOptions, setEliminatedOptions] = useState<Record<number, boolean>>({});

  // Question dwell time tracking
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());

  // Helper to sample balanced questions (2 SC, 3 CR, 2 RC)
  const sampleBalancedQuestions = (pool: Question[], excludeIds: Set<string> = new Set()): Question[] => {
    const available = pool.filter((q) => !excludeIds.has(q.id));
    const scPool = available.filter((q) => q.category === 'SC').sort(() => Math.random() - 0.5);
    const crPool = available.filter((q) => q.category === 'CR').sort(() => Math.random() - 0.5);
    const rcPool = available.filter((q) => q.category === 'RC').sort(() => Math.random() - 0.5);

    const sc = scPool.slice(0, 2);
    const cr = crPool.slice(0, 3);
    const rc = rcPool.slice(0, 2);

    return [...sc, ...cr, ...rc].sort(() => Math.random() - 0.5);
  };

  // Initialize a fresh exam
  const startFreshExam = () => {
    // 7 questions for Module 1 (balanced 2 SC, 3 CR, 2 RC from tier 1)
    const tier1Pool = QUESTION_BANK.filter((q) => q.moduleTier === 1 || q.difficulty !== 'Hard');
    const m1 = sampleBalancedQuestions(tier1Pool);

    setModule1Questions(m1);
    setModule2Questions([]);
    setModule1Answers({});
    setModule2Answers({});
    setCurrentModule(1);
    setCurrentQuestionIndex(0);
    setTimeRemainingSeconds(30 * 60);
    setIsTimerPaused(false);
    setExamStarted(true);
    setExamCompleted(false);
    setIsReviewScreenActive(false);
    setEliminatedOptions({});
    setQuestionStartTime(Date.now());
  };

  // Timer countdown
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (examStarted && !examCompleted && !isTimerPaused && timeRemainingSeconds > 0) {
      timer = setInterval(() => {
        setTimeRemainingSeconds((prev) => {
          if (prev <= 1) {
            // Auto finish exam when time hits zero
            finishExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examStarted, examCompleted, isTimerPaused, timeRemainingSeconds]);

  // Current questions pool
  const currentQuestionsPool = currentModule === 1 ? module1Questions : module2Questions;
  const currentQuestion: Question | undefined = currentQuestionsPool[currentQuestionIndex];
  const currentAnswersMap = currentModule === 1 ? module1Answers : module2Answers;
  const currentRecord = currentQuestion ? currentAnswersMap[currentQuestion.id] : undefined;

  // Handle option select
  const handleSelectOption = (optIndex: number) => {
    if (!currentQuestion) return;
    const timeSpent = Math.max(1, Math.round((Date.now() - questionStartTime) / 1000));
    const isCorrect = optIndex === currentQuestion.correctIndex;

    const record: UserAnswerRecord = {
      questionId: currentQuestion.id,
      selectedOptionIndex: optIndex,
      isCorrect,
      timeSpentSeconds: (currentRecord?.timeSpentSeconds || 0) + timeSpent,
      flagged: currentRecord?.flagged || false,
      timestamp: Date.now(),
    };

    if (currentModule === 1) {
      setModule1Answers((prev) => ({ ...prev, [currentQuestion.id]: record }));
    } else {
      setModule2Answers((prev) => ({ ...prev, [currentQuestion.id]: record }));
    }

    setQuestionStartTime(Date.now());
  };

  // Toggle flag for review
  const handleToggleFlag = () => {
    if (!currentQuestion) return;
    const currentFlag = !!currentRecord?.flagged;
    const record: UserAnswerRecord = {
      questionId: currentQuestion.id,
      selectedOptionIndex: currentRecord ? currentRecord.selectedOptionIndex : -1,
      isCorrect: currentRecord ? currentRecord.isCorrect : false,
      timeSpentSeconds: currentRecord ? currentRecord.timeSpentSeconds : 0,
      flagged: !currentFlag,
      timestamp: Date.now(),
    };

    if (currentModule === 1) {
      setModule1Answers((prev) => ({ ...prev, [currentQuestion.id]: record }));
    } else {
      setModule2Answers((prev) => ({ ...prev, [currentQuestion.id]: record }));
    }
  };

  const handleToggleEliminate = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setEliminatedOptions((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Move to next question or open review screen
  const handleNext = () => {
    setEliminatedOptions({});
    setQuestionStartTime(Date.now());
    if (currentQuestionIndex < 6) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Reached the end of the 7 questions in this module
      setIsReviewScreenActive(true);
    }
  };

  const handlePrevious = () => {
    setEliminatedOptions({});
    setQuestionStartTime(Date.now());
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // Transition from Module 1 Review Screen to Module 2
  const handleLockAndSubmitModule1 = () => {
    // Evaluate Module 1 score to determine adaptive path
    let m1CorrectCount = 0;
    module1Questions.forEach((q) => {
      const ans = module1Answers[q.id];
      if (ans && ans.selectedOptionIndex === q.correctIndex) {
        m1CorrectCount++;
      }
    });

    const isHighBand = m1CorrectCount >= 5; // 5/7 unlocks the Hard adaptive tier
    setModule2Difficulty(isHighBand ? 'Hard' : 'Standard');

    // Select Module 2 questions from the 315-question bank
    const m1Ids = new Set(module1Questions.map((q) => q.id));
    const m2Pool = isHighBand
      ? QUESTION_BANK.filter((q) => q.difficulty === 'Hard' || q.moduleTier === 2)
      : QUESTION_BANK.filter((q) => q.difficulty !== 'Hard');

    const m2 = sampleBalancedQuestions(m2Pool, m1Ids);

    setModule2Questions(m2);
    setCurrentModule(2);
    setCurrentQuestionIndex(0);
    setIsReviewScreenActive(false);
    setEliminatedOptions({});
    setQuestionStartTime(Date.now());
  };

  const finishExam = () => {
    setExamCompleted(true);
    setIsReviewScreenActive(false);

    // Auto log missed questions into error log
    [...module1Questions, ...module2Questions].forEach((q) => {
      const ans = q.moduleTier === 1 ? module1Answers[q.id] : module2Answers[q.id];
      if (!ans || ans.selectedOptionIndex !== q.correctIndex) {
        onLogMistake(
          ans || {
            questionId: q.id,
            selectedOptionIndex: -1,
            isCorrect: false,
            timeSpentSeconds: 0,
            timestamp: Date.now(),
          },
          q
        );
      }
    });
  };

  // Score Calculation
  const calculateResults = () => {
    let m1Score = 0;
    let m2Score = 0;
    let scCount = 0;
    let scCorrect = 0;
    let crCount = 0;
    let crCorrect = 0;
    let rcCount = 0;
    let rcCorrect = 0;

    const pacingLeaks: { question: Question; timeSpent: number; target: number }[] = [];

    module1Questions.forEach((q) => {
      const ans = module1Answers[q.id];
      const isRight = ans && ans.selectedOptionIndex === q.correctIndex;
      if (isRight) m1Score++;
      if (ans && ans.timeSpentSeconds > q.targetSeconds * 1.3) {
        pacingLeaks.push({ question: q, timeSpent: ans.timeSpentSeconds, target: q.targetSeconds });
      }

      if (q.category === 'SC') { scCount++; if (isRight) scCorrect++; }
      if (q.category === 'CR') { crCount++; if (isRight) crCorrect++; }
      if (q.category === 'RC') { rcCount++; if (isRight) rcCorrect++; }
    });

    module2Questions.forEach((q) => {
      const ans = module2Answers[q.id];
      const isRight = ans && ans.selectedOptionIndex === q.correctIndex;
      if (isRight) m2Score++;
      if (ans && ans.timeSpentSeconds > q.targetSeconds * 1.3) {
        pacingLeaks.push({ question: q, timeSpent: ans.timeSpentSeconds, target: q.targetSeconds });
      }

      if (q.category === 'SC') { scCount++; if (isRight) scCorrect++; }
      if (q.category === 'CR') { crCount++; if (isRight) crCorrect++; }
      if (q.category === 'RC') { rcCount++; if (isRight) rcCorrect++; }
    });

    const totalCorrect = m1Score + m2Score;
    // EA Verbal scale is 8 to 18
    // Base 8, max 18:
    let estimatedScore = 8;
    if (module2Difficulty === 'Hard') {
      estimatedScore = Math.min(18, 11 + Math.round((m2Score / 7) * 7));
    } else {
      estimatedScore = Math.min(13, 8 + Math.round((totalCorrect / 14) * 5));
    }

    return {
      m1Score,
      m2Score,
      totalCorrect,
      estimatedScore,
      scAccuracy: scCount > 0 ? Math.round((scCorrect / scCount) * 100) : 0,
      crAccuracy: crCount > 0 ? Math.round((crCorrect / crCount) * 100) : 0,
      rcAccuracy: rcCount > 0 ? Math.round((rcCorrect / rcCount) * 100) : 0,
      pacingLeaks,
    };
  };

  // Format MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  // --- VIEW 1: PRE-EXAM BRIEFING ---
  if (!examStarted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 shadow-sm">
          <div className="border-b border-slate-100 pb-5">
            <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Executive Assessment · Section Simulator
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 tracking-tight">
              Verbal Section Simulator (14 Questions · 30:00)
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Experience the exact architecture, adaptive difficulty branching, and disciplined pacing of the official Executive Assessment Verbal section.
            </p>
          </div>

          {/* Key Exam Architecture Parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <div className="text-xs text-slate-500 font-medium">Structure</div>
              <div className="text-base font-bold text-slate-900">2 Modules × 7 Questions</div>
              <p className="text-xs text-slate-600">Module 1 anchors your scoring band.</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <div className="text-xs text-slate-500 font-medium">Time Limit</div>
              <div className="text-base font-bold text-slate-900 font-mono">30 Minutes Flat</div>
              <p className="text-xs text-slate-600">Strictly disciplined question pacing.</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <div className="text-xs text-slate-500 font-medium">Adaptive Engine</div>
              <div className="text-base font-bold text-slate-900">Multi-Stage Adaptive</div>
              <p className="text-xs text-slate-600">High accuracy in Mod 1 unlocks Hard tier.</p>
            </div>
          </div>

          {/* Strategic Reminders */}
          <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl space-y-2 text-xs text-blue-950">
            <div className="font-bold flex items-center gap-1.5 text-blue-900">
              <SlidersHorizontal className="w-4 h-4 text-blue-700" />
              <span>Mandatory Execution Protocol:</span>
            </div>
            <ul className="space-y-1 list-disc list-inside text-slate-700">
              <li><strong>Module 1 Review Window:</strong> Reach Question 7 at 16:30 remaining to reserve 90 seconds to check flagged questions on the Review Screen.</li>
              <li><strong>Sentence Correction:</strong> Spend 60–75s. Bank time for CR & RC.</li>
              <li><strong>Critical Reasoning:</strong> Pre-phrase assumptions in 90–120s.</li>
              <li><strong>Reading Comprehension:</strong> Map function over facts in 2.5–3 min.</li>
            </ul>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Official EA Test Engine Simulation
            </span>
            <button
              onClick={startFreshExam}
              className="px-6 py-3 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl shadow-md transition-all cursor-pointer active:scale-95"
            >
              Begin Verbal Exam Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 2: POST-EXAM RESULTS SCORECARD ---
  if (examCompleted) {
    const results = calculateResults();
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        
        {/* Scorecard Header */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Official Simulation Diagnostic
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mt-0.5">
                Executive Assessment Verbal Performance
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Completed 14 questions across Module 1 and Module 2
              </p>
            </div>

            <button
              onClick={startFreshExam}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer transition-all self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Simulation</span>
            </button>
          </div>

          {/* Primary Metric Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50/80 border border-blue-200 rounded-xl space-y-1">
              <div className="text-xs text-blue-700 font-semibold uppercase">Estimated Verbal Score</div>
              <div className="text-3xl font-extrabold text-blue-950 font-mono">
                {results.estimatedScore} <span className="text-xs font-sans text-blue-600 font-normal">/ 18</span>
              </div>
              <div className="text-[11px] text-blue-800 font-medium">EA Scale (8 to 18)</div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <div className="text-xs text-slate-500 font-semibold uppercase">Total Accuracy</div>
              <div className="text-3xl font-extrabold text-slate-900 font-mono">
                {results.totalCorrect} <span className="text-xs font-sans text-slate-500 font-normal">/ 14</span>
              </div>
              <div className="text-[11px] text-slate-600">
                {Math.round((results.totalCorrect / 14) * 100)}% overall precision
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <div className="text-xs text-slate-500 font-semibold uppercase">Module 1 Anchor</div>
              <div className="text-3xl font-extrabold text-slate-900 font-mono">
                {results.m1Score} <span className="text-xs font-sans text-slate-500 font-normal">/ 7</span>
              </div>
              <div className="text-[11px] text-slate-600">
                Unlocked <span className="font-semibold text-blue-700">{module2Difficulty}</span> Module 2
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <div className="text-xs text-slate-500 font-semibold uppercase">Time Left on Clock</div>
              <div className="text-3xl font-extrabold text-slate-900 font-mono">
                {formatTime(timeRemainingSeconds)}
              </div>
              <div className="text-[11px] text-slate-600">
                {timeRemainingSeconds > 0 ? 'Comfortable buffer' : 'Time depleted'}
              </div>
            </div>
          </div>

          {/* Categorical Breakdown */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Component Precision Breakdown
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-slate-900">Sentence Correction</div>
                  <div className="text-slate-500 text-[11px]">Grammar, Splits & Modifiers</div>
                </div>
                <div className="font-mono font-bold text-sm text-slate-900">
                  {results.scAccuracy}%
                </div>
              </div>

              <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-slate-900">Critical Reasoning</div>
                  <div className="text-slate-500 text-[11px]">Assumptions, Boldface & Logic</div>
                </div>
                <div className="font-mono font-bold text-sm text-slate-900">
                  {results.crAccuracy}%
                </div>
              </div>

              <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-slate-900">Reading Comprehension</div>
                  <div className="text-slate-500 text-[11px]">Passage Mapping & Detail</div>
                </div>
                <div className="font-mono font-bold text-sm text-slate-900">
                  {results.rcAccuracy}%
                </div>
              </div>
            </div>
          </div>

          {/* Pacing Leaks Alert (if any) */}
          {results.pacingLeaks.length > 0 && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Pacing Leak Warning: {results.pacingLeaks.length} Question(s) Exceeded Target By &gt;30%</span>
              </div>
              <ul className="text-xs text-amber-800 space-y-1">
                {results.pacingLeaks.map((leak, lIdx) => (
                  <li key={lIdx} className="flex items-center justify-between">
                    <span>
                      {leak.question.category} Question: {leak.question.subtopic}
                    </span>
                    <span className="font-mono font-bold">
                      {leak.timeSpent}s spent (Target: {leak.target}s)
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Detailed Question Review List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Comprehensive Question Review & Trap Breakdown
          </h2>

          <div className="space-y-4">
            {[...module1Questions, ...module2Questions].map((q, idx) => {
              const isMod1 = idx < 7;
              const ans = isMod1 ? module1Answers[q.id] : module2Answers[q.id];
              const selectedIdx = ans?.selectedOptionIndex ?? -1;
              const isCorrect = selectedIdx === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className={`bg-white border rounded-xl p-5 space-y-4 shadow-2xs ${
                    isCorrect ? 'border-slate-200' : 'border-rose-300 bg-rose-50/20'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 font-mono">
                        Q{idx + 1}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-blue-700 font-medium">
                        {isMod1 ? 'Module 1' : `Module 2 (${module2Difficulty})`}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600">{q.category} · {q.subtopic}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-slate-500">
                        Time: {ans?.timeSpentSeconds || 0}s / {q.targetSeconds}s target
                      </span>
                      {isCorrect ? (
                        <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Correct
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-rose-700 font-semibold">
                          <XCircle className="w-4 h-4 text-rose-600" />
                          Missed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Passage if RC */}
                  {q.passage && (
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-serif-reading text-slate-700 max-h-40 overflow-y-auto">
                      {q.passage}
                    </div>
                  )}

                  {/* Prompt */}
                  <div
                    className="text-sm font-serif-reading text-slate-900"
                    dangerouslySetInnerHTML={{ __html: q.prompt }}
                  />

                  {/* Options */}
                  <div className="space-y-1.5 text-xs">
                    {q.options.map((opt, oIdx) => {
                      const isOptionCorrect = oIdx === q.correctIndex;
                      const isOptionSelected = oIdx === selectedIdx;
                      let oClass = 'bg-white border-slate-200 text-slate-700';

                      if (isOptionCorrect) {
                        oClass = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium';
                      } else if (isOptionSelected && !isOptionCorrect) {
                        oClass = 'bg-rose-50 border-rose-300 text-rose-950';
                      }

                      return (
                        <div
                          key={oIdx}
                          className={`p-2.5 border rounded-lg flex items-start gap-2.5 ${oClass}`}
                        >
                          <span className="font-mono font-bold shrink-0">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          <span className="font-serif-reading">{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation & AI Coach Button */}
                  <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <p className="text-slate-600 font-serif-reading max-w-2xl">
                      <strong>Rationale:</strong> {q.explanation}
                    </p>

                    <button
                      onClick={() => onOpenAICoachWithQuestion(q, selectedIdx)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer transition-colors self-start shrink-0"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Ask AI Coach</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    );
  }

  // --- VIEW 3: MODULE 1 REVIEW SCREEN (The Critical 90-Second Review Window!) ---
  if (isReviewScreenActive) {
    const isMod1Review = currentModule === 1;
    const answeredCount = Object.keys(currentAnswersMap).filter(
      (k) => currentAnswersMap[k]?.selectedOptionIndex !== -1
    ).length;

    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div>
              <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                Module {currentModule} Review Screen
              </div>
              <h1 className="text-xl font-bold text-slate-900 mt-0.5">
                Review Your Answers Before Finalizing Module {currentModule}
              </h1>
            </div>

            <div className="flex items-center gap-2 font-mono text-sm bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              <Clock className="w-4 h-4 text-slate-500" />
              <span className="font-bold text-slate-900">{formatTime(timeRemainingSeconds)}</span>
            </div>
          </div>

          {/* Strategic Review Window Guidance Banner */}
          {isMod1Review && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-2 text-xs text-blue-950">
              <div className="font-bold flex items-center gap-1.5 text-blue-900">
                <SlidersHorizontal className="w-4 h-4 text-blue-700" />
                <span>The Mandatory 90-Second Module 1 Review Window:</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                Take a breath. You have reserved time to review your 7 questions. Module 1 anchors your entire verbal score. Click on any flagged or uncertain question below to revisit and verify your answer splits before locking this module forever.
              </p>
            </div>
          )}

          {/* Questions Grid */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Module {currentModule} Questions (7 Questions):
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestionsPool.map((q, idx) => {
                const rec = currentAnswersMap[q.id];
                const isAnswered = rec && rec.selectedOptionIndex !== -1;
                const isFlagged = !!rec?.flagged;

                return (
                  <div
                    key={q.id}
                    onClick={() => {
                      setCurrentQuestionIndex(idx);
                      setIsReviewScreenActive(false);
                      setQuestionStartTime(Date.now());
                    }}
                    className={`p-3.5 border rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all hover:border-blue-400 hover:shadow-xs ${
                      isFlagged ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-xs text-slate-800">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-slate-900">
                          {q.category} · {q.subtopic}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {isAnswered
                            ? `Selected Option ${String.fromCharCode(65 + rec.selectedOptionIndex)}`
                            : 'Unanswered'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isFlagged && (
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                          <Flag className="w-3 h-3 fill-amber-700 text-amber-700" />
                          Flagged
                        </span>
                      )}
                      <span className="text-xs text-blue-700 hover:underline">Revisit</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <button
              onClick={() => {
                setIsReviewScreenActive(false);
                setQuestionStartTime(Date.now());
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Back to Question {currentQuestionIndex + 1}
            </button>

            {isMod1Review ? (
              <button
                onClick={handleLockAndSubmitModule1}
                className="px-6 py-2.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-all cursor-pointer"
              >
                Submit Module 1 & Transition to Module 2
              </button>
            ) : (
              <button
                onClick={finishExam}
                className="px-6 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-all cursor-pointer"
              >
                Submit Exam & View Diagnostic Scorecard
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 4: ACTIVE QUESTION RUNTIME (AUTHENTIC EA TEST INTERFACE) ---
  if (!currentQuestion) return null;

  const isFlagged = !!currentRecord?.flagged;
  const selectedOptionIndex = currentRecord ? currentRecord.selectedOptionIndex : -1;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-4">
      
      {/* Official Top Control Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        
        {/* Module & Question Indicator */}
        <div className="flex items-center gap-3 text-xs">
          <span className="font-bold text-slate-900 uppercase tracking-wider">
            Module {currentModule} of 2
          </span>
          <span className="text-slate-300">|</span>
          <span className="font-semibold text-blue-700 font-mono">
            Question {currentQuestionIndex + 1} of 7
          </span>
          <span className="text-slate-300">|</span>
          <span className="text-slate-600 hidden sm:inline">{currentQuestion.category} · {currentQuestion.subtopic}</span>
        </div>

        {/* Timer & Review Controls */}
        <div className="flex items-center gap-4">
          
          {/* Flag for Review */}
          <button
            onClick={handleToggleFlag}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              isFlagged
                ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-600 text-amber-600' : 'text-slate-400'}`} />
            <span>{isFlagged ? 'Flagged for Review' : 'Flag for Review'}</span>
          </button>

          {/* Time Remaining */}
          <div className="flex items-center gap-2 font-mono text-xs">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            {showTimer ? (
              <span className={`font-bold text-sm tabular-nums ${timeRemainingSeconds < 300 ? 'text-rose-600' : 'text-slate-900'}`}>
                {formatTime(timeRemainingSeconds)}
              </span>
            ) : (
              <span className="text-slate-400 italic">Timer Hidden</span>
            )}
            <button
              onClick={() => setShowTimer(!showTimer)}
              className="text-[11px] text-blue-700 hover:underline cursor-pointer ml-1"
            >
              {showTimer ? 'Hide' : 'Show'}
            </button>
          </div>

          {/* Review Screen Shortcut */}
          <button
            onClick={() => setIsReviewScreenActive(true)}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
          >
            Review Screen
          </button>
        </div>

      </div>

      {/* Main Question Display Area */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        
        {currentQuestion.passage ? (
          // RC Two-Column Layout (Passage Left, Question Right)
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            
            {/* Left Column: Passage */}
            <div className="p-6 bg-slate-50/50 space-y-3 max-h-[580px] overflow-y-auto">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>Reading Passage:</span>
                <span className="font-mono text-slate-400">Lines 1–32</span>
              </div>
              <div className="font-serif-reading text-sm text-slate-800 leading-relaxed space-y-4">
                {currentQuestion.passage.split('\n\n').map((para, pIdx) => (
                  <p key={pIdx} className="relative pl-6">
                    <span className="absolute left-0 top-0 text-[11px] font-mono text-slate-400 select-none">
                      P{pIdx + 1}
                    </span>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Right Column: Question & Choices */}
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Question Prompt:
                </div>
                <div
                  className="text-sm sm:text-base font-serif-reading text-slate-900 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: currentQuestion.prompt }}
                />
              </div>

              {/* Choices */}
              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, oIdx) => {
                  const letter = String.fromCharCode(65 + oIdx);
                  const isSelected = selectedOptionIndex === oIdx;
                  const isEliminated = !!eliminatedOptions[oIdx];

                  return (
                    <div
                      key={oIdx}
                      onClick={() => !isEliminated && handleSelectOption(oIdx)}
                      className={`p-3 border rounded-xl flex items-start justify-between gap-3 cursor-pointer transition-all ${
                        isEliminated
                          ? 'bg-slate-50/70 border-slate-200 text-slate-400 line-through opacity-60'
                          : isSelected
                          ? 'bg-blue-50 border-blue-600 text-blue-950 font-medium shadow-2xs'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-6 h-6 rounded-md flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5 ${
                            isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="text-xs sm:text-sm font-serif-reading leading-relaxed">
                          {opt}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleToggleEliminate(oIdx, e)}
                        className={`p-1 text-slate-400 hover:text-slate-700 rounded hover:bg-slate-100 transition-colors shrink-0 ${
                          isEliminated ? 'text-slate-700 bg-slate-200' : ''
                        }`}
                        title="Cross out option (POE)"
                      >
                        <EyeOff className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        ) : (
          // Single Column Layout for SC & CR
          <div className="p-8 space-y-6">
            <div className="space-y-3">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Question Prompt:
              </div>
              <div
                className="text-base sm:text-lg font-serif-reading text-slate-900 leading-relaxed max-w-4xl"
                dangerouslySetInnerHTML={{ __html: currentQuestion.prompt }}
              />
            </div>

            {/* Choices */}
            <div className="space-y-3 pt-2 max-w-4xl">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-1">
                <span>Select the best answer choice:</span>
                <span>Click the eye icon to cross out options</span>
              </div>

              {currentQuestion.options.map((opt, oIdx) => {
                const letter = String.fromCharCode(65 + oIdx);
                const isSelected = selectedOptionIndex === oIdx;
                const isEliminated = !!eliminatedOptions[oIdx];

                return (
                  <div
                    key={oIdx}
                    onClick={() => !isEliminated && handleSelectOption(oIdx)}
                    className={`p-3.5 border rounded-xl flex items-start justify-between gap-3 cursor-pointer transition-all ${
                      isEliminated
                        ? 'bg-slate-50/70 border-slate-200 text-slate-400 line-through opacity-60'
                        : isSelected
                        ? 'bg-blue-50 border-blue-600 text-blue-950 font-medium shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5 ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="text-sm font-serif-reading leading-relaxed">
                        {opt}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleToggleEliminate(oIdx, e)}
                      className={`p-1.5 text-slate-400 hover:text-slate-700 rounded hover:bg-slate-100 transition-colors shrink-0 ${
                        isEliminated ? 'text-slate-700 bg-slate-200' : ''
                      }`}
                      title="Cross out option (POE)"
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Navigation Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-mono">
              Module {currentModule} Progress: {currentQuestionIndex + 1} / 7
            </span>
          </div>

          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm cursor-pointer transition-all"
          >
            <span>{currentQuestionIndex === 6 ? 'Review Module' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
