import { MicroDrillItem } from '../types/verbal';

export const FLASH_DRILLS: MicroDrillItem[] = [
  {
    id: 'drill-split-1',
    type: 'split_spotter',
    category: 'SC',
    title: 'The Vertical Split: Singular vs. Plural Verb',
    scenario: 'You scan the 5 choices below for the beginning of the underlined clause. Identify which option pair correctly resolves the subject-verb split for the subject "A consortium of institutional lenders":',
    question: 'Sentence core: "A consortium of institutional lenders [has / have] approved the debt restructuring package..."',
    options: [
      '"have approved" — because "institutional lenders" is plural',
      '"has approved" — because "consortium" is the singular collective head noun',
      'Either is acceptable in modern corporate reporting',
      '"were approving" — to reflect progressive past action',
      '"having approved" — to function as a participial phrase'
    ],
    correctIndex: 1,
    explanation: 'The true subject is "A consortium" (singular collective noun). The prepositional phrase "of institutional lenders" is an intervening distractor. In EA/GMAT English, collective nouns take singular verbs: "has approved".',
    executiveRule: 'Prepositional phrases ("of...") never change the number of the head subject noun.'
  },
  {
    id: 'drill-negation-1',
    type: 'assumption_negation',
    category: 'CR',
    title: 'The Assumption Negation Test',
    scenario: 'Argument:\n"Company X implemented automated cybersecurity scanners last month. Since then, zero unauthorized network breaches occurred. Therefore, the new automated scanners successfully protected the company from intrusions."',
    question: 'Apply the Negation Test to identify which statement, if negated, completely destroys the argument:',
    options: [
      'Negation: Company X spent more on software licenses than on external penetration testers.',
      'Negation: Unauthorized hackers DID attempt network breaches against Company X during the past month.',
      'Negation: No other cybersecurity companies experienced zero breaches last month.',
      'Negation: Automated scanners are slower than manual human code audits.',
      'Negation: The company will continue using the software for at least two years.'
    ],
    correctIndex: 1,
    explanation: 'The author assumes hackers actually attempted breaches. If we negate this statement ("No hackers attempted any breaches against Company X last month"), then the fact that zero breaches occurred has nothing to do with the scanner! The argument collapses completely.',
    executiveRule: 'The true assumption, when negated, must destroy the causal link between premise and conclusion.'
  },
  {
    id: 'drill-modifier-1',
    type: 'modifier_spotter',
    category: 'SC',
    title: 'Introductory Modifier "Touch" Rule',
    scenario: 'Examine this sentence start:\n"Having conducted a comprehensive forensic audit of the subsidiary\'s balance sheet, _________."',
    question: 'Which clause opening must immediately follow the comma to prevent a dangling modifier?',
    options: [
      '...several unrecorded off-balance-sheet liabilities were identified by the forensic accountant.',
      '...it was discovered that significant accounting irregularities had occurred.',
      '...the senior forensic accountant uncovered several unrecorded off-balance-sheet liabilities.',
      '...there was clear evidence of systemic accounting non-compliance.',
      '...the balance sheet was found to contain substantial irregularities.'
    ],
    correctIndex: 2,
    explanation: 'Ask: Who performed the action "Having conducted a comprehensive forensic audit..."? Not the "liabilities", not "it", not "there", and not the "balance sheet". The agent is "the senior forensic accountant", who must appear immediately after the comma.',
    executiveRule: 'The noun directly following an introductory participial phrase must be the exact entity that did the action.'
  },
  {
    id: 'drill-boldface-1',
    type: 'boldface_role',
    category: 'CR',
    title: 'Boldface Signposting: Evidence vs. Conclusion',
    scenario: 'Argument:\n"Many venture capitalists believe that artificial intelligence will eliminate middle-management positions within five years. <b>However, recent corporate surveys show that managers spend over 70% of their workday on interpersonal conflict resolution rather than data processing.</b> <b>Therefore, automated systems will likely augment rather than replace corporate managers over the next decade.</b>"',
    question: 'What is the exact structural relationship between Boldface 1 and Boldface 2?',
    options: [
      'Boldface 1 is a claim refuted by the author; Boldface 2 is an opposing theory.',
      'Boldface 1 is empirical evidence supporting the author\'s position; Boldface 2 is the main conclusion.',
      'Boldface 1 is the main conclusion; Boldface 2 is an illustrative secondary premise.',
      'Boldface 1 is an assumption; Boldface 2 is a premise.',
      'Both boldfaced portions are rival hypotheses rejected by the author.'
    ],
    correctIndex: 1,
    explanation: 'Boldface 1 introduces factual survey data ("surveys show that managers spend 70%...") that supports the author. Boldface 2 begins with "Therefore" and states the author\'s main conclusion ("automated systems will likely augment rather than replace corporate managers").',
    executiveRule: '"However" + empirical data = supporting evidence against a previous claim. "Therefore" = main conclusion.'
  },
  {
    id: 'drill-qualifier-1',
    type: 'extreme_qualifier',
    category: 'RC',
    title: 'Extreme Qualifier Trap Detector',
    scenario: 'A passage states: "While geothermal energy extraction produces substantially fewer greenhouse gas emissions than fossil-fuel power plants, high initial drilling capital costs and seismic monitoring requirements have tempered its adoption in municipal grids."',
    question: 'Which of the following answer choices contains an "Extreme Qualifier" trap that should be eliminated on an EA inference question?',
    options: [
      'Geothermal energy projects typically require larger upfront capital allocations than conventional grid installations.',
      'The initial capital expenditure required for geothermal drilling has prevented it from completely replacing fossil-fuel power in any municipal grid.',
      'Geothermal energy extraction can be accompanied by seismic monitoring challenges.',
      'Geothermal power generation produces fewer emissions than traditional coal-fired facilities.',
      'High drilling costs are a factor influencing the rate of geothermal adoption.'
    ],
    correctIndex: 1,
    explanation: 'Notice the extreme qualifier in Option B: "completely replacing fossil-fuel power in ANY municipal grid." The passage mentions high capital costs and tempered adoption, but does not claim it has never replaced fossil fuels in ANY single grid globally. "Any" and "completely" are classic unanchored extreme qualifiers.',
    executiveRule: 'Words like "any", "completely", "never", and "solely" are fatal red flags in reading comprehension inferences.'
  }
];
