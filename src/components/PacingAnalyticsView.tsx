import React, { useState } from 'react';
import { 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  SlidersHorizontal, 
  TrendingUp, 
  ArrowUpRight, 
  Zap, 
  ShieldCheck,
  Calculator,
  Compass
} from 'lucide-react';

interface PacingAnalyticsViewProps {
  onLaunchExam: () => void;
}

export const PacingAnalyticsView: React.FC<PacingAnalyticsViewProps> = ({ onLaunchExam }) => {
  // Interactive Pacing Milestone Calculator State
  const [currentQuestionNumber, setCurrentQuestionNumber] = useState<number>(4);
  const [currentModule, setCurrentModule] = useState<1 | 2>(1);

  // Target benchmarks
  const benchmarks = [
    {
      category: 'Sentence Correction (SC)',
      targetMin: 60,
      targetMax: 75,
      targetAvg: 68,
      sampleAvg: 64, // Good pace
      role: 'The Time Generator Bank',
      tactics: 'Vertical split elimination (singular vs plural, like vs as, dangling modifiers) must happen within 45s. Finalize by 70s.',
      status: 'Nominal',
    },
    {
      category: 'Critical Reasoning (CR)',
      targetMin: 90,
      targetMax: 120,
      targetAvg: 105,
      sampleAvg: 112, // Slightly high
      role: 'The Precision Anchor',
      tactics: 'Read question stem first. 45s to isolate Premise vs. Conclusion. Pre-phrase assumption flaw. If stuck past 2:00, eliminate traps and make an educated guess.',
      status: 'Watch',
    },
    {
      category: 'Reading Comprehension (RC)',
      targetMin: 150,
      targetMax: 180,
      targetAvg: 165,
      sampleAvg: 158, // Good pace
      role: 'The Structural Marathon',
      tactics: 'Map paragraph functions (P1: theory, P2: conflict) in 90s. Amortize reading across questions. Paraphrase anchor lines without re-reading entire text.',
      status: 'Nominal',
    },
  ];

  // Milestone schedule for 30 minutes
  const milestones = [
    { q: 'Question 1', targetTimeLeft: '30:00', note: 'Start Module 1 with maximum composure' },
    { q: 'Question 3', targetTimeLeft: '25:30', note: 'Pacing check: ~4:30 elapsed' },
    { q: 'Question 5', targetTimeLeft: '21:00', note: 'Passage or CR block transition' },
    { q: 'Question 7 (End of Mod 1)', targetTimeLeft: '16:30', note: 'MANDATORY: Enter 90s Flagged Review Window' },
    { q: 'Module 1 Submitted', targetTimeLeft: '15:00', note: 'Halfway mark! Lock answers and start Module 2' },
    { q: 'Question 10', targetTimeLeft: '10:30', note: 'Adaptive Module 2 mid-point' },
    { q: 'Question 12', targetTimeLeft: '05:30', note: 'Final sprint; preserve 30s per remaining question' },
    { q: 'Question 14 Finalized', targetTimeLeft: '00:45', note: 'Buffer for final check and submit' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">
              Verbal Section Strategy
              <span aria-hidden="true">·</span>
              Pacing Diagnostics
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Pacing Speedometers & Timing Execution Protocol
            </h1>
            <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
              The Executive Assessment Verbal section tests 14 questions in exactly 30 minutes. Strict timing discipline guarantees you complete both modules, avoid punitive unanswered penalties, and capitalize on the 90-second Module 1 review buffer.
            </p>
          </div>

          <button
            onClick={onLaunchExam}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-all cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            Launch 30:00 Simulation
          </button>
        </div>
      </div>

      {/* Speedometer Target Benchmarks Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 tracking-tight">
            Target Time Allocations by Component
          </h2>
          <span className="text-xs text-slate-500 font-mono">14 Questions · 30:00 Total</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {benchmarks.map((bench, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs hover:border-slate-300 transition-all"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-slate-900 line-clamp-1">
                  {bench.category}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
                    bench.status === 'Nominal'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {bench.status === 'Nominal' ? '● On Target' : '▲ Watch Time'}
                </span>
              </div>

              <div>
                <div className="text-[11px] text-slate-400 uppercase font-medium">Target Allocation</div>
                <div className="text-2xl font-bold font-mono text-slate-900 mt-0.5">
                  {bench.targetMin}–{bench.targetMax} <span className="text-xs text-slate-500 font-sans">seconds</span>
                </div>
                <div className="text-xs text-blue-700 font-medium mt-0.5">
                  Role: {bench.role}
                </div>
              </div>

              {/* Progress Visualization Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>Target Range: {bench.targetMin}s</span>
                  <span>Cap: {bench.targetMax}s</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${bench.status === 'Nominal' ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    style={{ width: `${Math.min(100, (bench.sampleAvg / bench.targetMax) * 100)}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {bench.tactics}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* The 14-Question Executive Pacing Milestone Timeline */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight">
              Official 30-Minute Executive Milestone Schedule
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Check your clock at these milestones to maintain strict pacing control.
            </p>
          </div>
          <span className="text-xs font-mono text-blue-800 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
            Clock: 30:00 Down to 00:00
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {milestones.map((m, idx) => {
            const isReviewWindow = m.q.includes('Review Window') || m.q.includes('End of Mod 1');
            return (
              <div
                key={idx}
                className={`p-3.5 rounded-lg border text-xs space-y-1.5 transition-all ${
                  isReviewWindow
                    ? 'bg-amber-50/80 border-amber-300 text-amber-950 font-medium'
                    : 'bg-slate-50/70 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-slate-900">{m.q}</span>
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${isReviewWindow ? 'bg-amber-200 text-amber-900' : 'bg-white text-slate-800 border border-slate-200'}`}>
                    {m.targetTimeLeft}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  {m.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* The Module 1 Review Window Deep Dive */}
      <div className="bg-slate-900 text-white rounded-xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          The Secret Weapon of Executive Assessment Test-Takers
        </div>

        <h3 className="text-xl font-bold text-white tracking-tight">
          The 90-Second Module 1 Review Window (16:30 to 15:00)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed">
          <div className="space-y-2">
            <h4 className="font-semibold text-white">Why It Matters Disproportionately:</h4>
            <p>
              Unlike the standard GMAT where you can never look back, the Executive Assessment allows intra-module review. Because Module 1 dictates whether your Module 2 serves the <strong>Hard band</strong> (unlocking scores of 12–18) or caps you in the <strong>Standard band</strong>, every question in Module 1 is high-stakes.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-white">The Execution Protocol:</h4>
            <p>
              Finish Question 7 when the timer reads <strong>16:30 remaining</strong>. Do not rush into Module 2! Spend exactly 90 seconds reviewing your 1 or 2 flagged questions with fresh eyes. Check for modifier placement, split traps, or negation tests. Once the clock hits <strong>15:00</strong>, lock your answers and transition to Module 2.
            </p>
          </div>
        </div>
      </div>

      {/* Pacing Leaks & Tactical Remedies */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <h3 className="text-base font-bold text-slate-900">
            The 3 Most Common Verbal Pacing Leaks & How to Plug Them
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="font-bold text-slate-900">1. The Sentence Correction Loop</div>
            <p className="text-slate-600 leading-relaxed">
              <strong>The Leak:</strong> Re-reading all 5 options horizontally 3 times, burning 130+ seconds on a single grammar sentence.
            </p>
            <p className="text-blue-700 font-medium">
              <strong>The Plug:</strong> Use the 2-3 Vertical Split. Look at the first word of each option. Eliminate the 3 with incorrect subject-verb agreement or comparison errors in 20 seconds flat.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="font-bold text-slate-900">2. The Critical Reasoning Rabbit Hole</div>
            <p className="text-slate-600 leading-relaxed">
              <strong>The Leak:</strong> Getting paralyzed between two attractive choices on a Weaken prompt and agonizing past the 2:30 mark.
            </p>
            <p className="text-blue-700 font-medium">
              <strong>The Plug:</strong> Strict 2-minute decision cap. Pre-phrase the flaw before reading options. If stuck between two choices, flag it, pick your best instinct, and move to question 7.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="font-bold text-slate-900">3. Full Reading Comprehension Re-reads</div>
            <p className="text-slate-600 leading-relaxed">
              <strong>The Leak:</strong> Skimming the passage too fast, having zero mental map, and re-reading the entire 250 words for every single question.
            </p>
            <p className="text-blue-700 font-medium">
              <strong>The Plug:</strong> Invest 90–110 seconds upfront mapping paragraph purpose (function over facts). For detail questions, return solely to the 2-3 anchor lines.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
