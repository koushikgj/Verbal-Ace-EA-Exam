import React, { useState, useEffect } from 'react';
import { Question, Category, Difficulty, MicroDrillItem, UserAnswerRecord } from '../types/verbal';
import { QUESTION_BANK } from '../data/questionBank';
import { FLASH_DRILLS } from '../data/flashDrills';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Lightbulb, 
  RotateCcw, 
  ChevronRight, 
  Sparkles, 
  EyeOff, 
  Bookmark, 
  Check, 
  AlertTriangle,
  Play,
  Layers,
  Wand2
} from 'lucide-react';

interface PracticeDrillsViewProps {
  initialCategory?: Category;
  onLogMistake: (record: UserAnswerRecord, question: Question) => void;
  onOpenAICoachWithQuestion: (question: Question, selectedIndex?: number) => void;
  errorLogIds: string[];
}

export const PracticeDrillsView: React.FC<PracticeDrillsViewProps> = ({
  initialCategory = 'SC',
  onLogMistake,
  onOpenAICoachWithQuestion,
  errorLogIds,
}) => {
  const [activeMode, setActiveMode] = useState<'questions' | 'micro'>('questions');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'ALL'>('ALL');
  
  // Question Bank State
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [eliminatedOptions, setEliminatedOptions] = useState<Record<number, boolean>>({});
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);

  // Custom AI Generated Drill State
  const [customDrillQuestions, setCustomDrillQuestions] = useState<Question[]>([]);
  const [isGeneratingCustomDrill, setIsGeneratingCustomDrill] = useState<boolean>(false);
  const [showAIGeneratorModal, setShowAIGeneratorModal] = useState<boolean>(false);
  const [aiGenCategory, setAiGenCategory] = useState<Category>('SC');
  const [aiGenSubtopic, setAiGenSubtopic] = useState<string>('Modifier Integrity');
  const [aiGenDifficulty, setAiGenDifficulty] = useState<Difficulty>('Medium');

  // Search & Navigation State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>('ALL');
  const [jumpInput, setJumpInput] = useState<string>('');
  const [showGridModal, setShowGridModal] = useState<boolean>(false);

  // Persistent answered tracking across the 300+ questions
  const [answeredHistory, setAnsweredHistory] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('verbalace_answered_history');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem('verbalace_answered_history', JSON.stringify(answeredHistory));
    } catch (e) {
      console.error(e);
    }
  }, [answeredHistory]);

  // Micro Drill State
  const [activeMicroIndex, setActiveMicroIndex] = useState<number>(0);
  const [microSelectedOption, setMicroSelectedOption] = useState<number | null>(null);
  const [microSubmitted, setMicroSubmitted] = useState<boolean>(false);

  // Filter questions
  const allAvailableQuestions = [...customDrillQuestions, ...QUESTION_BANK];
  const filteredQuestions = allAvailableQuestions.filter((q) => {
    if (selectedCategory !== 'ALL' && q.category !== selectedCategory) return false;
    if (selectedDifficulty !== 'ALL' && q.difficulty !== selectedDifficulty) return false;
    if (selectedSubtopic !== 'ALL' && q.subtopic !== selectedSubtopic) return false;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchPrompt = q.prompt.toLowerCase().includes(query);
      const matchSub = q.subtopic.toLowerCase().includes(query);
      const matchPassage = q.passage?.toLowerCase().includes(query) ?? false;
      if (!matchPrompt && !matchSub && !matchPassage) return false;
    }
    return true;
  });

  const currentQuestion: Question | undefined = filteredQuestions[activeQuestionIndex] || filteredQuestions[0];
  const currentMicro: MicroDrillItem = FLASH_DRILLS[activeMicroIndex] || FLASH_DRILLS[0];

  const totalCompletedCount = Object.keys(answeredHistory).length;
  const progressPercent = Math.min(100, Math.round((totalCompletedCount / allAvailableQuestions.length) * 100));

  // Timer effect for Question Bank
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && !isAnswerSubmitted && activeMode === 'questions') {
      interval = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, isAnswerSubmitted, activeMode, activeQuestionIndex]);

  // Reset when question changes
  const resetQuestionState = (newIndex: number) => {
    setActiveQuestionIndex(newIndex);
    setSelectedOption(null);
    setEliminatedOptions({});
    setIsAnswerSubmitted(false);
    setElapsedSeconds(0);
    setIsTimerRunning(true);
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    if (eliminatedOptions[idx]) return; // Don't select if struck through
    setSelectedOption(idx);
  };

  const handleToggleEliminate = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAnswerSubmitted) return;
    setEliminatedOptions((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
    if (selectedOption === idx) {
      setSelectedOption(null);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    setIsAnswerSubmitted(true);
    setIsTimerRunning(false);

    const isCorrect = selectedOption === currentQuestion.correctIndex;
    setAnsweredHistory((prev) => ({
      ...prev,
      [currentQuestion.id]: isCorrect,
    }));

    if (!isCorrect) {
      onLogMistake(
        {
          questionId: currentQuestion.id,
          selectedOptionIndex: selectedOption,
          isCorrect: false,
          timeSpentSeconds: elapsedSeconds,
          timestamp: Date.now(),
        },
        currentQuestion
      );
    }
  };

  const handleGenerateCustomDrill = async () => {
    setIsGeneratingCustomDrill(true);
    try {
      const res = await fetch('/api/gemini/generate-drill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: aiGenCategory,
          subtopic: aiGenSubtopic,
          difficulty: aiGenDifficulty,
        }),
      });
      const data = await res.json();
      if (data && data.prompt && data.options) {
        const newQuestion: Question = {
          id: `ai-drill-${Date.now()}`,
          category: data.category || aiGenCategory,
          subtopic: (data.subtopic as any) || aiGenSubtopic,
          difficulty: data.difficulty || aiGenDifficulty,
          passage: data.passage || undefined,
          prompt: data.prompt,
          options: data.options,
          correctIndex: data.correctIndex || 0,
          explanation: data.explanation || 'Detailed AI explanation provided.',
          trapAnalysis: data.trapAnalysis || {},
          tacticalTip: data.tacticalTip || 'Always pre-phrase before looking at answer options.',
          targetSeconds: aiGenCategory === 'SC' ? 70 : aiGenCategory === 'CR' ? 105 : 150,
          ruleReference: `Custom AI Drill · ${aiGenSubtopic}`,
        };
        setCustomDrillQuestions((prev) => [newQuestion, ...prev]);
        setShowAIGeneratorModal(false);
        setSelectedCategory(newQuestion.category);
        resetQuestionState(0);
      }
    } catch (err) {
      console.error('Error generating drill:', err);
    } finally {
      setIsGeneratingCustomDrill(false);
    }
  };

  // Pacing status calculation
  const getPacingStatus = (elapsed: number, target: number) => {
    if (elapsed <= target) return { label: 'On Pace', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (elapsed <= target * 1.25) return { label: 'Approaching Limit', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    return { label: 'Pacing Leak', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-0.5">
            Verbal Workout Lab
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Targeted Practice Drills & Micro-Trainers
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Segmented Mode Control */}
          <div className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/80">
            <button
              onClick={() => setActiveMode('questions')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeMode === 'questions'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Full Questions ({filteredQuestions.length})
            </button>
            <button
              onClick={() => setActiveMode('micro')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeMode === 'micro'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Rapid Reps ({FLASH_DRILLS.length})
            </button>
          </div>

          {activeMode === 'questions' && (
            <button
              onClick={() => setShowAIGeneratorModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Generate AI Drill</span>
            </button>
          )}
        </div>
      </div>

      {/* MODE 1: FULL QUESTION BANK */}
      {activeMode === 'questions' && (
        <div className="space-y-6">

          {/* Overall 315-Question Progress Bar */}
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2">
            <div className="flex flex-wrap items-center justify-between text-xs gap-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900">Question Bank Mastery</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-600 font-mono">
                  {totalCompletedCount} of {allAvailableQuestions.length} Practice Questions Answered
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-blue-700">{progressPercent}% Completed</span>
                <button
                  onClick={() => setShowGridModal(true)}
                  className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                >
                  Browse All Grid ({filteredQuestions.length})
                </button>
              </div>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
          
          {/* Category, Subtopic & Search Filters */}
          <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500 mr-1">Category:</span>
                {(['ALL', 'SC', 'CR', 'RC'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedSubtopic('ALL');
                      resetQuestionState(0);
                    }}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat === 'ALL' ? 'All (315)' : cat === 'SC' ? 'Sentence Correction (105)' : cat === 'CR' ? 'Critical Reasoning (105)' : 'Reading Comp (105)'}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Difficulty:</span>
                {(['ALL', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => {
                      setSelectedDifficulty(diff);
                      resetQuestionState(0);
                    }}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                      selectedDifficulty === diff
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Subtopic Filter & Quick Jump Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
              <div className="flex flex-wrap items-center gap-2 flex-1 max-w-xl">
                <input
                  type="text"
                  placeholder="Search 315 questions by concept, company, keyword..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    resetQuestionState(0);
                  }}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs flex-1 bg-white focus:outline-blue-600 text-slate-800"
                />

                <select
                  value={selectedSubtopic}
                  onChange={(e) => {
                    setSelectedSubtopic(e.target.value);
                    resetQuestionState(0);
                  }}
                  className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white text-slate-800 focus:outline-blue-600"
                >
                  <option value="ALL">All Subtopics</option>
                  {selectedCategory !== 'CR' && selectedCategory !== 'RC' && (
                    <optgroup label="Sentence Correction">
                      <option value="Subject-Verb Agreement">Subject-Verb Agreement</option>
                      <option value="Parallelism & Comparisons">Parallelism & Comparisons</option>
                      <option value="Modifier Integrity">Modifier Integrity</option>
                      <option value="Pronoun Clarity & Verb Tenses">Pronoun Clarity & Verb Tenses</option>
                    </optgroup>
                  )}
                  {selectedCategory !== 'SC' && selectedCategory !== 'RC' && (
                    <optgroup label="Critical Reasoning">
                      <option value="Assumptive Reasoning (Strengthen/Weaken/Assumption)">Strengthen / Weaken / Assumption</option>
                      <option value="Structure & Role (Boldface)">Structure & Role (Boldface)</option>
                      <option value="Inference & Flaws">Inference & Logical Flaws</option>
                      <option value="Anatomy of an Argument">Anatomy of an Argument / Paradox</option>
                    </optgroup>
                  )}
                  {selectedCategory !== 'SC' && selectedCategory !== 'CR' && (
                    <optgroup label="Reading Comprehension">
                      <option value="Global Questions (Main Idea / Purpose)">Main Idea & Purpose</option>
                      <option value="Detail & Paraphrase Questions">Detail Questions</option>
                      <option value="Inference & Extreme Qualifier Traps">Inference & Qualifiers</option>
                      <option value="Active Passage Mapping">Passage Mapping & Tone</option>
                    </optgroup>
                  )}
                </select>
              </div>

              {/* Jump to specific Question Number */}
              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-medium">Jump to #:</span>
                <input
                  type="number"
                  min={1}
                  max={filteredQuestions.length}
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const num = parseInt(jumpInput, 10);
                      if (!isNaN(num) && num >= 1 && num <= filteredQuestions.length) {
                        resetQuestionState(num - 1);
                        setJumpInput('');
                      }
                    }
                  }}
                  placeholder={`1-${filteredQuestions.length}`}
                  className="w-16 px-2 py-1 border border-slate-300 rounded text-xs font-mono text-center focus:outline-blue-600"
                />
                <button
                  type="button"
                  onClick={() => {
                    const num = parseInt(jumpInput, 10);
                    if (!isNaN(num) && num >= 1 && num <= filteredQuestions.length) {
                      resetQuestionState(num - 1);
                      setJumpInput('');
                    }
                  }}
                  className="px-2.5 py-1 bg-slate-900 text-white rounded text-xs font-semibold cursor-pointer hover:bg-slate-800"
                >
                  Go
                </button>
              </div>
            </div>
          </div>

          {currentQuestion ? (
            <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
              
              {/* Question Meta Bar */}
              <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-slate-900">
                    Question {activeQuestionIndex + 1} of {filteredQuestions.length}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-blue-700 font-medium">
                    {currentQuestion.category === 'SC' ? 'Sentence Correction' : currentQuestion.category === 'CR' ? 'Critical Reasoning' : 'Reading Comprehension'}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-600">{currentQuestion.subtopic}</span>
                  <span className="text-slate-400">·</span>
                  <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${currentQuestion.difficulty === 'Hard' ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'bg-slate-200 text-slate-700'}`}>
                    {currentQuestion.difficulty}
                  </span>
                </div>

                {/* Real-Time Pacing Speedometer */}
                <div className="flex items-center gap-3 font-mono">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-sm tabular-nums">
                      {Math.floor(elapsedSeconds / 60)}:{(elapsedSeconds % 60).toString().padStart(2, '0')}
                    </span>
                    <span className="text-slate-400 text-xs">
                      / {Math.floor(currentQuestion.targetSeconds / 60)}:{(currentQuestion.targetSeconds % 60).toString().padStart(2, '0')} target
                    </span>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[11px] font-sans font-semibold border ${getPacingStatus(elapsedSeconds, currentQuestion.targetSeconds).color}`}>
                    {getPacingStatus(elapsedSeconds, currentQuestion.targetSeconds).label}
                  </span>
                </div>
              </div>

              {/* Main Question Body */}
              <div className="p-6 space-y-6">
                
                {/* RC Passage Layout (if applicable) */}
                {currentQuestion.passage && (
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2 max-h-72 overflow-y-auto font-serif-reading text-sm text-slate-800 leading-relaxed">
                    <div className="text-[11px] font-sans font-bold text-slate-500 uppercase tracking-wider">
                      Reference Passage:
                    </div>
                    <p className="whitespace-pre-line">{currentQuestion.passage}</p>
                  </div>
                )}

                {/* Prompt Stem */}
                <div className="space-y-3">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Prompt:
                  </div>
                  <div 
                    className="text-base text-slate-900 leading-relaxed font-serif-reading"
                    dangerouslySetInnerHTML={{ __html: currentQuestion.prompt }}
                  />
                </div>

                {/* Options List with Strikethrough Elimination Tool */}
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
                    <span>Select the best answer choice:</span>
                    <span className="text-[11px] text-slate-400">Tip: Click the eye icon to cross out traps</span>
                  </div>

                  {currentQuestion.options.map((option, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = selectedOption === idx;
                    const isEliminated = !!eliminatedOptions[idx];
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let optionStyle = 'bg-white border-slate-200 text-slate-800 hover:border-slate-300';

                    if (isEliminated) {
                      optionStyle = 'bg-slate-50/60 border-slate-200 text-slate-400 line-through opacity-60';
                    } else if (isAnswerSubmitted) {
                      if (isCorrect) {
                        optionStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                      } else if (isSelected && !isCorrect) {
                        optionStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                      }
                    } else if (isSelected) {
                      optionStyle = 'bg-blue-50/80 border-blue-600 text-blue-950 shadow-2xs';
                    }

                    return (
                      <div
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        className={`group p-3.5 border rounded-xl flex items-start justify-between gap-3 transition-all cursor-pointer ${optionStyle}`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`flex items-center justify-center w-6 h-6 rounded-md text-xs font-mono font-bold shrink-0 mt-0.5 ${
                              isSelected
                                ? 'bg-blue-600 text-white'
                                : isAnswerSubmitted && isCorrect
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm font-serif-reading leading-relaxed">
                            {option}
                          </span>
                        </div>

                        {/* Strikethrough POE Button */}
                        {!isAnswerSubmitted && (
                          <button
                            type="button"
                            onClick={(e) => handleToggleEliminate(idx, e)}
                            className={`p-1.5 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-700 transition-colors shrink-0 cursor-pointer ${
                              isEliminated ? 'text-slate-700 bg-slate-200' : ''
                            }`}
                            title="Cross out choice (Process of Elimination)"
                          >
                            <EyeOff className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {isAnswerSubmitted && (
                          <div className="shrink-0 mt-0.5">
                            {isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : isSelected ? (
                              <XCircle className="w-5 h-5 text-rose-600" />
                            ) : null}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Submit and Navigation Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => resetQuestionState(Math.max(0, activeQuestionIndex - 1))}
                      disabled={activeQuestionIndex === 0}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Previous
                    </button>

                    <button
                      onClick={() => resetQuestionState((activeQuestionIndex + 1) % filteredQuestions.length)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      Next Question
                    </button>

                    <button
                      onClick={() => resetQuestionState(activeQuestionIndex)}
                      className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                      title="Reset Question"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    {!isAnswerSubmitted ? (
                      <button
                        onClick={handleSubmitAnswer}
                        disabled={selectedOption === null}
                        className="px-5 py-2 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                      >
                        Confirm Answer
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onOpenAICoachWithQuestion(currentQuestion, selectedOption ?? undefined)}
                          className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Ask AI Verbal Coach</span>
                        </button>

                        <button
                          onClick={() => resetQuestionState((activeQuestionIndex + 1) % filteredQuestions.length)}
                          className="flex items-center gap-1 px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-all cursor-pointer"
                        >
                          <span>Next Question</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Post-Submission In-Depth Explanation & Trap Breakdown */}
                {isAnswerSubmitted && (
                  <div className="mt-6 p-5 rounded-xl border space-y-4 bg-slate-50/80 border-slate-200">
                    {/* Outcome Banner */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        {selectedOption === currentQuestion.correctIndex ? (
                          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            <span>Correct! Superb Executive Precision</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
                            <XCircle className="w-5 h-5 text-rose-600" />
                            <span>Incorrect — Option {String.fromCharCode(65 + currentQuestion.correctIndex)} was the correct answer</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-slate-500">Pacing Time:</span>
                        <span className="font-mono font-bold text-slate-900">{elapsedSeconds}s</span>
                        {errorLogIds.includes(currentQuestion.id) ? (
                          <span className="flex items-center gap-1 text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 text-[11px]">
                            <Bookmark className="w-3 h-3" /> Logged to Errors
                          </span>
                        ) : (
                          <button
                            onClick={() =>
                              onLogMistake(
                                {
                                  questionId: currentQuestion.id,
                                  selectedOptionIndex: selectedOption ?? 0,
                                  isCorrect: selectedOption === currentQuestion.correctIndex,
                                  timeSpentSeconds: elapsedSeconds,
                                  timestamp: Date.now(),
                                },
                                currentQuestion
                              )
                            }
                            className="text-xs text-blue-700 hover:underline cursor-pointer"
                          >
                            + Add to Error Log
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Core Rule Rationale */}
                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                        Core Grammatical & Reasoning Rationale:
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed font-serif-reading">
                        {currentQuestion.explanation}
                      </p>
                    </div>

                    {/* Option-by-Option Trap Analysis */}
                    {currentQuestion.trapAnalysis && Object.keys(currentQuestion.trapAnalysis).length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-slate-200">
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                          Distractor & Trap Analysis (Why Wrong Choices Fail):
                        </div>
                        <div className="grid grid-cols-1 gap-1.5">
                          {Object.entries(currentQuestion.trapAnalysis).map(([optLetter, analysis]) => (
                            <div
                              key={optLetter}
                              className={`p-2 rounded text-xs leading-relaxed flex items-start gap-2 ${
                                optLetter === String.fromCharCode(65 + currentQuestion.correctIndex)
                                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 font-medium'
                                  : 'bg-white border border-slate-200 text-slate-600'
                              }`}
                            >
                              <span className="font-mono font-bold shrink-0">{optLetter}:</span>
                              <span>{analysis}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tactical Tip */}
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-2 text-xs text-blue-950">
                      <Lightbulb className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <div>
                        <strong>Executive Strategic Takeaway:</strong> {currentQuestion.tacticalTip}
                      </div>
                    </div>

                  </div>
                )}

              </div>
            </div>
          ) : (
            <div className="p-8 text-center bg-white border border-slate-200 rounded-xl space-y-3">
              <p className="text-sm text-slate-600">No questions found matching your filter selection.</p>
              <button
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSelectedDifficulty('ALL');
                }}
                className="px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>
      )}

      {/* MODE 2: RAPID REPS (MICRO-TRAINERS) */}
      {activeMode === 'micro' && (
        <div className="space-y-6">
          <div className="p-4 bg-slate-900 text-white rounded-xl flex items-center justify-between">
            <div>
              <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider">
                Instant Cognitive Conditioning
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                Rapid Rule Drills: 20-Second Precision Reps
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              Drill {activeMicroIndex + 1} of {FLASH_DRILLS.length}
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-100">
              <span className="font-bold text-blue-700 uppercase tracking-wider">
                {currentMicro.title}
              </span>
              <span className="text-slate-500 font-mono">
                Category: {currentMicro.category}
              </span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 leading-relaxed font-serif-reading whitespace-pre-line">
              {currentMicro.scenario}
            </div>

            <div className="text-sm font-semibold text-slate-900">
              {currentMicro.question}
            </div>

            <div className="space-y-2">
              {currentMicro.options.map((opt, oIdx) => {
                const isSelected = microSelectedOption === oIdx;
                const isCorrect = oIdx === currentMicro.correctIndex;
                let style = 'bg-white border-slate-200 hover:border-slate-300 text-slate-800';

                if (microSubmitted) {
                  if (isCorrect) style = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                  else if (isSelected) style = 'bg-rose-50 border-rose-400 text-rose-950';
                } else if (isSelected) {
                  style = 'bg-blue-50 border-blue-600 text-blue-950';
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => !microSubmitted && setMicroSelectedOption(oIdx)}
                    className={`w-full p-3 text-left border rounded-lg text-xs leading-relaxed transition-all cursor-pointer flex items-center justify-between ${style}`}
                  >
                    <span>{opt}</span>
                    {microSubmitted && isCorrect && <Check className="w-4 h-4 text-emerald-600 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                onClick={() => {
                  setActiveMicroIndex((prev) => (prev + 1) % FLASH_DRILLS.length);
                  setMicroSelectedOption(null);
                  setMicroSubmitted(false);
                }}
                className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Skip / Next Drill
              </button>

              {!microSubmitted ? (
                <button
                  onClick={() => microSelectedOption !== null && setMicroSubmitted(true)}
                  disabled={microSelectedOption === null}
                  className="px-4 py-2 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg disabled:opacity-40 cursor-pointer"
                >
                  Verify Rule
                </button>
              ) : (
                <button
                  onClick={() => {
                    setActiveMicroIndex((prev) => (prev + 1) % FLASH_DRILLS.length);
                    setMicroSelectedOption(null);
                    setMicroSubmitted(false);
                  }}
                  className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                >
                  Next Rep
                </button>
              )}
            </div>

            {microSubmitted && (
              <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-lg text-xs space-y-2">
                <div className="font-bold text-blue-900">Executive Rule Codified:</div>
                <p className="text-slate-700">{currentMicro.explanation}</p>
                <div className="pt-1 text-blue-800 font-semibold">
                  Rule: {currentMicro.executiveRule}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Drill Generator Modal */}
      {showAIGeneratorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Generate Custom EA Drill
                </h3>
              </div>
              <button
                onClick={() => setShowAIGeneratorModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Generate an authentic Executive Assessment verbal question on demand powered by Gemini 3.8 Flash to drill your specific weak spot.
            </p>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-slate-800 block mb-1">Category:</label>
                <select
                  value={aiGenCategory}
                  onChange={(e) => {
                    const cat = e.target.value as Category;
                    setAiGenCategory(cat);
                    if (cat === 'SC') setAiGenSubtopic('Modifier Integrity');
                    else if (cat === 'CR') setAiGenSubtopic('Assumptive Reasoning (Strengthen/Weaken/Assumption)');
                    else setAiGenSubtopic('Inference & Extreme Qualifier Traps');
                  }}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white text-slate-800 focus:outline-blue-600"
                >
                  <option value="SC">Sentence Correction (SC)</option>
                  <option value="CR">Critical Reasoning (CR)</option>
                  <option value="RC">Reading Comprehension (RC)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-800 block mb-1">Target Subtopic:</label>
                <select
                  value={aiGenSubtopic}
                  onChange={(e) => setAiGenSubtopic(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white text-slate-800 focus:outline-blue-600"
                >
                  {aiGenCategory === 'SC' && (
                    <>
                      <option value="Subject-Verb Agreement">Subject-Verb Agreement</option>
                      <option value="Parallelism & Comparisons">Parallelism & Comparisons</option>
                      <option value="Modifier Integrity">Modifier Integrity</option>
                      <option value="Pronoun Clarity & Verb Tenses">Pronoun Clarity & Verb Tenses</option>
                    </>
                  )}
                  {aiGenCategory === 'CR' && (
                    <>
                      <option value="Assumptive Reasoning (Strengthen/Weaken/Assumption)">Strengthen / Weaken / Assumption</option>
                      <option value="Structure & Role (Boldface)">Structure & Role (Boldface)</option>
                      <option value="Inference & Flaws">Inference & Logical Flaws</option>
                      <option value="Anatomy of an Argument">Anatomy of an Argument</option>
                    </>
                  )}
                  {aiGenCategory === 'RC' && (
                    <>
                      <option value="Inference & Extreme Qualifier Traps">Inference & Extreme Qualifier Traps</option>
                      <option value="Global Questions (Main Idea / Purpose)">Main Idea & Primary Purpose</option>
                      <option value="Detail & Paraphrase Questions">Detail & Anchor Line Retrieval</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-800 block mb-1">Difficulty:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Medium', 'Hard'] as const).map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setAiGenDifficulty(diff)}
                      className={`p-2 border rounded-lg text-center cursor-pointer transition-colors ${
                        aiGenDifficulty === diff
                          ? 'border-blue-700 bg-blue-50 text-blue-900 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
              <button
                onClick={() => setShowAIGeneratorModal(false)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerateCustomDrill}
                disabled={isGeneratingCustomDrill}
                className="px-4 py-2 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg disabled:opacity-50 flex items-center gap-2 cursor-pointer shadow-sm"
              >
                {isGeneratingCustomDrill ? (
                  <>
                    <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Synthesizing EA Drill...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Create Question</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Question Grid Modal for rapid jumping */}
      {showGridModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 shrink-0">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Question Bank Grid Navigator
                </h3>
                <p className="text-xs text-slate-500">
                  Browse {filteredQuestions.length} questions in current filter. Click any box to jump.
                </p>
              </div>
              <button
                onClick={() => setShowGridModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs shrink-0 py-1 border-b border-slate-100">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3.5 h-3.5 rounded bg-blue-600 inline-block" /> Current
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3.5 h-3.5 rounded bg-emerald-100 border border-emerald-300 inline-block" /> Answered
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-200 inline-block" /> Unanswered
              </span>
            </div>

            {/* Grid of question tiles */}
            <div className="flex-1 overflow-y-auto p-1 grid grid-cols-6 sm:grid-cols-10 gap-2">
              {filteredQuestions.map((q, idx) => {
                const isCurrent = idx === activeQuestionIndex;
                const isAnswered = answeredHistory[q.id] !== undefined;
                const isCorrect = answeredHistory[q.id] === true;

                let tileStyle = 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';
                if (isCurrent) {
                  tileStyle = 'bg-blue-600 text-white font-bold border-blue-700 shadow-xs';
                } else if (isAnswered) {
                  tileStyle = isCorrect
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-medium'
                    : 'bg-rose-50 text-rose-800 border-rose-300 font-medium';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      resetQuestionState(idx);
                      setShowGridModal(false);
                    }}
                    className={`h-9 border rounded-lg flex items-center justify-center text-xs font-mono transition-all cursor-pointer ${tileStyle}`}
                    title={`Q${idx + 1}: ${q.category} · ${q.subtopic}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end shrink-0">
              <button
                onClick={() => setShowGridModal(false)}
                className="px-4 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
