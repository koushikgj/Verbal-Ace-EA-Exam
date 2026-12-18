export type Category = 'SC' | 'CR' | 'RC';

export type Subtopic = 
  // SC
  | 'Subject-Verb Agreement'
  | 'Parallelism & Comparisons'
  | 'Modifier Integrity'
  | 'Pronoun Clarity & Verb Tenses'
  // CR
  | 'Anatomy of an Argument'
  | 'Assumptive Reasoning (Strengthen/Weaken/Assumption)'
  | 'Structure & Role (Boldface)'
  | 'Inference & Flaws'
  // RC
  | 'Active Passage Mapping'
  | 'Global Questions (Main Idea / Purpose)'
  | 'Detail & Paraphrase Questions'
  | 'Inference & Extreme Qualifier Traps';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  id: string;
  category: Category;
  subtopic: Subtopic;
  difficulty: Difficulty;
  passage?: string; // For RC
  prompt: string; // For SC it has <u>...</u>
  options: string[];
  correctIndex: number;
  explanation: string;
  trapAnalysis: {
    [key: string]: string; // 'A': '...', 'B': '...'
  };
  tacticalTip: string;
  targetSeconds: number; // e.g. 70 for SC, 105 for CR, 160 for RC
  ruleReference?: string;
  moduleTier?: 1 | 2; // For exam simulator
}

export interface UserAnswerRecord {
  questionId: string;
  selectedOptionIndex: number;
  isCorrect: boolean;
  timeSpentSeconds: number;
  flagged?: boolean;
  timestamp: number;
  userNotes?: string;
  trapTag?: string;
}

export interface ExamSession {
  id: string;
  date: string;
  module1Questions: Question[];
  module2Questions: Question[];
  module1Answers: Record<string, UserAnswerRecord>;
  module2Answers: Record<string, UserAnswerRecord>;
  currentModule: 1 | 2;
  currentQuestionIndex: number;
  timeRemainingSeconds: number;
  isCompleted: boolean;
  module1Submitted: boolean;
  module2Difficulty: 'Standard' | 'Hard';
}

export interface MicroDrillItem {
  id: string;
  type: 'split_spotter' | 'assumption_negation' | 'modifier_spotter' | 'boldface_role' | 'extreme_qualifier';
  category: Category;
  title: string;
  scenario: string;
  boldText?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  executiveRule: string;
}
