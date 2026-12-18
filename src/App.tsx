import React, { useState, useEffect } from 'react';
import { NavTab, Navbar } from './components/Navbar';
import { CourseworkView } from './components/CourseworkView';
import { PracticeDrillsView } from './components/PracticeDrillsView';
import { ExamSimulatorView } from './components/ExamSimulatorView';
import { PacingAnalyticsView } from './components/PacingAnalyticsView';
import { ErrorLogView } from './components/ErrorLogView';
import { AICoachModal } from './components/AICoachModal';
import { Question, UserAnswerRecord, Category } from './types/verbal';
import { QUESTION_BANK } from './data/questionBank';

interface ErrorItem {
  record: UserAnswerRecord;
  question: Question;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('coursework');
  const [drillCategory, setDrillCategory] = useState<Category>('SC');

  // AI Coach state
  const [isAICoachOpen, setIsAICoachOpen] = useState<boolean>(false);
  const [coachActiveQuestion, setCoachActiveQuestion] = useState<Question | undefined>(undefined);
  const [coachSelectedIndex, setCoachSelectedIndex] = useState<number | undefined>(undefined);

  // Persistent Error Log state
  const [errorItems, setErrorItems] = useState<ErrorItem[]>(() => {
    try {
      const saved = localStorage.getItem('verbalace_error_items');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load error log from storage:', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('verbalace_error_items', JSON.stringify(errorItems));
    } catch (e) {
      console.error('Failed to persist error log:', e);
    }
  }, [errorItems]);

  const handleLogMistake = (record: UserAnswerRecord, question: Question) => {
    setErrorItems((prev) => {
      // Don't add duplicate
      const exists = prev.some((item) => item.question.id === question.id);
      if (exists) {
        return prev.map((item) =>
          item.question.id === question.id ? { record, question } : item
        );
      }
      return [{ record, question }, ...prev];
    });
  };

  const handleRemoveError = (questionId: string) => {
    setErrorItems((prev) => prev.filter((item) => item.question.id !== questionId));
  };

  const handleUpdateNotes = (questionId: string, notes: string) => {
    setErrorItems((prev) =>
      prev.map((item) =>
        item.question.id === questionId
          ? { ...item, record: { ...item.record, userNotes: notes } }
          : item
      )
    );
  };

  const handleOpenAICoachWithQuestion = (question: Question, selectedIndex?: number) => {
    setCoachActiveQuestion(question);
    setCoachSelectedIndex(selectedIndex);
    setIsAICoachOpen(true);
  };

  const handleOpenGeneralAICoach = () => {
    setCoachActiveQuestion(undefined);
    setCoachSelectedIndex(undefined);
    setIsAICoachOpen(true);
  };

  const handleStartCategoryDrill = (cat: Category) => {
    setDrillCategory(cat);
    setActiveTab('drills');
  };

  const handleLaunchExam = () => {
    setActiveTab('exam');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      
      {/* Top Bar Contract (1 row, 3 zones) */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onLaunchExam={handleLaunchExam}
        onOpenAICoach={handleOpenGeneralAICoach}
        errorCount={errorItems.length}
      />

      {/* Main Viewport */}
      <main className="flex-1">
        {activeTab === 'coursework' && (
          <CourseworkView
            onStartCategoryDrill={handleStartCategoryDrill}
            onLaunchExam={handleLaunchExam}
          />
        )}

        {activeTab === 'drills' && (
          <PracticeDrillsView
            initialCategory={drillCategory}
            onLogMistake={handleLogMistake}
            onOpenAICoachWithQuestion={handleOpenAICoachWithQuestion}
            errorLogIds={errorItems.map((e) => e.question.id)}
          />
        )}

        {activeTab === 'exam' && (
          <ExamSimulatorView
            onLogMistake={handleLogMistake}
            onOpenAICoachWithQuestion={handleOpenAICoachWithQuestion}
          />
        )}

        {activeTab === 'pacing' && (
          <PacingAnalyticsView onLaunchExam={handleLaunchExam} />
        )}

        {activeTab === 'error-log' && (
          <ErrorLogView
            errorItems={errorItems}
            onRemoveError={handleRemoveError}
            onUpdateNotes={handleUpdateNotes}
            onOpenAICoachWithQuestion={handleOpenAICoachWithQuestion}
            onStartCategoryDrill={handleStartCategoryDrill}
          />
        )}
      </main>

      {/* AI Verbal Coach Side Drawer */}
      <AICoachModal
        isOpen={isAICoachOpen}
        onClose={() => setIsAICoachOpen(false)}
        activeQuestion={coachActiveQuestion}
        selectedOptionIndex={coachSelectedIndex}
      />

      {/* Quiet, Clean Editorial Footer (Anti-slop compliant) */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-800">VerbalAce EA</span>
            <span aria-hidden="true">·</span>
            <span>Targeted Executive Assessment Verbal Mastery</span>
          </div>
          <div className="flex items-center gap-4">
            <span>SC (60–75s)</span>
            <span aria-hidden="true">·</span>
            <span>CR (90–120s)</span>
            <span aria-hidden="true">·</span>
            <span>RC (2.5–3 min)</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">14 Qs / 30 Min</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
