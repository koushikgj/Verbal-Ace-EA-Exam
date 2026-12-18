export interface CourseworkSection {
  id: string;
  pillarNumber: number;
  title: string;
  subtitle: string;
  summary: string;
  timeTarget: string;
  topics: {
    id: string;
    title: string;
    description: string;
    rules: {
      ruleTitle: string;
      explanation: string;
      incorrectExample?: string;
      correctExample?: string;
      tacticalTip: string;
    }[];
  }[];
  executiveTips: string[];
}

export const COURSEWORK_DATA: CourseworkSection[] = [
  {
    id: 'sentence-correction',
    pillarNumber: 1,
    title: 'Sentence Correction (SC)',
    subtitle: 'Grammatical Precision, Structural Economy & Codified Rules',
    summary: 'Sentence Correction tests your mastery of standard written English, grammatical precision, and concision. It offers the fastest route to score gains on the Executive Assessment because questions rely on codified rules rather than long passages.',
    timeTarget: '60–75 Seconds per question',
    topics: [
      {
        id: 'subject-verb-agreement',
        title: 'Subject-Verb Agreement',
        description: 'Drill singular versus plural structures separated by prepositional phrases, inverted word order, collective nouns, and compound subjects joined by or/nor versus and.',
        rules: [
          {
            ruleTitle: '1. Intervening Prepositional Phrases & Distractors',
            explanation: 'The EA test makers routinely insert prepositional phrases, parenthetical clauses, and appositives between the subject and the verb to distract you from whether the head noun is singular or plural.',
            incorrectExample: 'The complex portfolio of high-yield debt securities and venture funds are subject to quarterly review.',
            correctExample: 'The complex portfolio of high-yield debt securities and venture funds is subject to quarterly review.',
            tacticalTip: 'Bracket out all prepositional phrases ("of high-yield debt securities...", "and venture funds") to isolate the true head noun ("portfolio" -> singular verb "is").'
          },
          {
            ruleTitle: '2. Compound Subjects: "And" vs. "Or / Nor"',
            explanation: 'Subjects joined by "and" are plural. Subjects joined by "either... or" or "neither... nor" take the number of the subject closest to the verb (proximity rule).',
            incorrectExample: 'Neither the managing director nor the senior analysts was available for comment.',
            correctExample: 'Neither the managing director nor the senior analysts were available for comment.',
            tacticalTip: 'Look at the noun adjacent to the verb: "analysts" is plural, so use "were". If flipped ("Neither the analysts nor the director..."), use "was".'
          },
          {
            ruleTitle: '3. Inverted Word Order & "There Is / There Are"',
            explanation: 'When a prepositional phrase or locational modifier begins the sentence, the subject frequently follows the verb. "There" and "Here" are expletives, never the grammatical subject.',
            incorrectExample: 'Underneath the company\'s quarterly turnaround projections lies substantial unhedged liabilities.',
            correctExample: 'Underneath the company\'s quarterly turnaround projections lie substantial unhedged liabilities.',
            tacticalTip: 'Find the entity actually doing or being: "liabilities" (plural) lie underneath the projections.'
          },
          {
            ruleTitle: '4. Collective Nouns & Indefinite Pronouns',
            explanation: 'In standard business English tested on the EA, collective nouns (board, committee, team, panel, company, jury) are singular unless the sentence emphasizes members acting individually. "Each", "every", "anyone", "neither" (when alone) are strictly singular.',
            incorrectExample: 'The audit committee have presented their findings to the executive board.',
            correctExample: 'The audit committee has presented its findings to the executive board.',
            tacticalTip: 'Never refer to a corporation or committee as "they" or "their"; always use "it" or "its".'
          }
        ]
      },
      {
        id: 'parallelism-comparisons',
        title: 'Parallelism & Comparisons',
        description: 'Master balanced phrasing in lists, correlative conjunctions (not only... but also, either... or), and valid comparisons using like for nouns and as for clauses.',
        rules: [
          {
            ruleTitle: '1. Balanced Phrasing in Series and Lists',
            explanation: 'All elements joined by coordinating conjunctions (and, but, or) must have matching grammatical weight: gerunds with gerunds, infinitive with infinitive, prepositional phrase with prepositional phrase.',
            incorrectExample: 'The CEO aimed to optimize operational costs, boosting employee retention, and to penetrate emerging markets.',
            correctExample: 'The CEO aimed to optimize operational costs, boost employee retention, and penetrate emerging markets.',
            tacticalTip: 'Distribute the leading auxiliary: "to [optimize], [boost], and [penetrate]". Keep the base verbs parallel.'
          },
          {
            ruleTitle: '2. Correlative Conjunction Precision',
            explanation: 'Pairs such as "not only X... but also Y", "both X and Y", "either X or Y" require immediate structural symmetry after each anchor word.',
            incorrectExample: 'The merger will not only streamline supply logistics but also results in significant synergies.',
            correctExample: 'The merger will not only streamline supply logistics but also produce significant synergies.',
            tacticalTip: 'Check the part of speech right after "not only" (verb "streamline") — the part of speech after "but also" must match ("produce", not inflected "results in").'
          },
          {
            ruleTitle: '3. "Like" vs. "As" & Apples-to-Oranges Comparisons',
            explanation: 'Use "like" strictly to compare nouns or noun phrases. Use "as" or "as if" when comparing clauses with verbs. Never compare an action to an object, or an institution to a person.',
            incorrectExample: 'Like the CFO anticipated, restructuring charges eroded operating margins.',
            correctExample: 'As the CFO anticipated, restructuring charges eroded operating margins.',
            tacticalTip: '"the CFO anticipated" has a subject and verb (clause) -> requires "As". Use "Like the CFO, the CEO anticipated..." to compare the two people.'
          },
          {
            ruleTitle: '4. Logical Comparison Anchors: "That of" & "Those of"',
            explanation: 'You cannot compare a company\'s revenue to another company; you must compare revenue to revenue using "that of" (singular) or "those of" (plural).',
            incorrectExample: 'Quarterly revenues for PharmaCorp were significantly higher than Apex Biotech.',
            correctExample: 'Quarterly revenues for PharmaCorp were significantly higher than those of Apex Biotech.',
            tacticalTip: 'Verify what is on both sides of the comparison word ("than", "as"). Compare revenues to "those of", never to the rival firm itself.'
          }
        ]
      },
      {
        id: 'modifier-integrity',
        title: 'Modifier Integrity',
        description: 'Ensure introductory modifying phrases immediately precede the exact noun they modify; identify dangling modifiers and restrictive (that) versus non-restrictive (which) relative clauses.',
        rules: [
          {
            ruleTitle: '1. The Introductory Modifier "Touch" Rule',
            explanation: 'An introductory participial or descriptive phrase without a subject MUST be followed immediately by a comma and the exact noun that performs or embodies that action. Otherwise, it is a dangling or misplaced modifier.',
            incorrectExample: 'Having thoroughly evaluated the vendor contracts, substantial discrepancies were discovered by the procurement officer.',
            correctExample: 'Having thoroughly evaluated the vendor contracts, the procurement officer discovered substantial discrepancies.',
            tacticalTip: 'Ask: Who had thoroughly evaluated the contracts? Not the "discrepancies", but "the procurement officer". The officer must appear right after the comma.'
          },
          {
            ruleTitle: '2. Restrictive "That" vs. Non-Restrictive ", Which"',
            explanation: '"That" defines essential restrictive information (no comma). ", which" introduces non-essential parenthetical information (preceded by a comma) and must strictly refer back to the noun immediately preceding it, NOT to the entire prior clause.',
            incorrectExample: 'The enterprise expanded its operations overseas, which generated unprecedented quarterly profits.',
            correctExample: 'The enterprise expanded its operations overseas, generating unprecedented quarterly profits.',
            tacticalTip: 'On the EA/GMAT, ", which" CANNOT modify an entire sentence or action. Use an "-ing" participial modifier (", generating...") to express the result of the prior clause.'
          },
          {
            ruleTitle: '3. Misplaced Adverbs & Limiting Modifiers',
            explanation: 'Words such as "only", "nearly", "almost", "just", and "even" must be placed immediately adjacent to the specific word they qualify.',
            incorrectExample: 'The compliance committee only met twice during the third quarter.',
            correctExample: 'The compliance committee met only twice during the third quarter.',
            tacticalTip: '"Only met" implies they did nothing else but meet; "met only twice" correctly limits the frequency.'
          }
        ]
      },
      {
        id: 'pronoun-clarity-verb-tenses',
        title: 'Pronoun Clarity & Verb Tenses',
        description: 'Verify every pronoun has an unambiguous antecedent, and drill proper past perfect (had done) versus simple past sequences.',
        rules: [
          {
            ruleTitle: '1. Unambiguous Antecedent Integrity',
            explanation: 'Every pronoun (it, they, their, this, that) must point to a single clear grammatical noun antecedent in the text. Pronouns cannot point to vague ideas, verbs, or possessive nouns.',
            incorrectExample: 'Because the executives briefed the venture capitalists thoroughly, they approved the bridge financing.',
            correctExample: 'Because the executives briefed the venture capitalists thoroughly, the investors approved the bridge financing.',
            tacticalTip: 'Who does "they" refer to? Executives or capitalists? If two plural nouns precede the pronoun, replace the pronoun with a specific noun.'
          },
          {
            ruleTitle: '2. Past Perfect ("Had" + Past Participle)',
            explanation: 'Use the past perfect ONLY when you must clarify that one past event occurred before another specific past event. Do not use past perfect if the events are sequential with "before" or "after", or if there is no other past reference point.',
            incorrectExample: 'Before the market closed yesterday, the trading desk has liquidated the hedge positions.',
            correctExample: 'Before the market closed yesterday, the trading desk had liquidated the hedge positions.',
            tacticalTip: 'Chronology test: Past Event 1 (liquidated positions = "had liquidated") happened BEFORE Past Event 2 (market closed = simple past).'
          },
          {
            ruleTitle: '3. Subjunctive Mood for Demands, Mandates & Requests',
            explanation: 'Verbs of demand, recommendation, or necessity (mandate, recommend, insist, require, decree) require "that [subject] [bare infinitive verb]" without "should".',
            incorrectExample: 'The regulator mandated that the bank must maintain a Tier-1 capital ratio of 12 percent.',
            correctExample: 'The regulator mandated that the bank maintain a Tier-1 capital ratio of 12 percent.',
            tacticalTip: 'Structure formula: "recommend / mandate that X [bare verb]" (maintain, be, implement).'
          }
        ]
      }
    ],
    executiveTips: [
      'The 2-3 Split Elimination: Scan answer choices vertically. Notice if 2 start with singular verbs and 3 start with plural verbs. Resolve that split first to eliminate half the options in 15 seconds.',
      'Check the Underlined Extremities: Over 80% of errors occur at the very beginning (modifiers, pronouns, verbs) or very end (parallelism, comparative anchors) of the underlined section.',
      'Read Choice A in Context: Never assume the original sentence is wrong. Use Choice A to understand the intended meaning before hunting for errors.',
      'Concision vs. Grammar: Concision is a secondary filter. Never eliminate an option for being "wordy" until you have checked grammar, agreement, and logic.'
    ]
  },
  {
    id: 'critical-reasoning',
    pillarNumber: 2,
    title: 'Critical Reasoning (CR)',
    subtitle: 'Argument Deconstruction, Logical Gaps & Formal Deduction',
    summary: 'Critical Reasoning evaluates your ability to analyze, construct, and critique formal arguments without outside assumptions. On the EA, business logic and causal reasoning predominate.',
    timeTarget: '90–120 Seconds per question',
    topics: [
      {
        id: 'anatomy-of-argument',
        title: 'Anatomy of an Argument',
        description: 'Read the question stem first, then separate the author\'s factual premises from their unstated assumptions and explicit conclusion.',
        rules: [
          {
            ruleTitle: '1. Read the Question Stem First',
            explanation: 'Always read the prompt stem before reading the stimulus passage. Knowing whether you need to Weaken, Strengthen, find an Assumption, or explain a Paradox directs your cognitive focus.',
            tacticalTip: 'Identify the question category within 5 seconds: "Which most undermines..." -> Weaken. "Which relies on..." -> Assumption. "Boldface..." -> Structure.'
          },
          {
            ruleTitle: '2. Deconstruct Premise vs. Conclusion',
            explanation: 'Premises are accepted facts, data, and historical evidence provided by the author. The conclusion is the opinion, forecast, causal claim, or recommendation that the author argues for.',
            tacticalTip: 'Look for conclusion indicator words: "Therefore", "Thus", "Hence", "Consequently", "Clearly", "It follows that". Premises use "Because", "Since", "Given that", "As shown by".'
          },
          {
            ruleTitle: '3. Locate the Logical Gap (Unstated Assumption)',
            explanation: 'The conclusion almost always introduces a new concept or leaps beyond what the premises strictly guarantee. The unstated assumption is the logical bridge connecting the premise to that new concept.',
            tacticalTip: 'Formula: Premise + Unstated Assumption = Conclusion. Ask: "What must be 100% true for this conclusion to hold if we only accept the author\'s facts?"'
          }
        ]
      },
      {
        id: 'assumptive-reasoning',
        title: 'Assumptive Reasoning (Strengthen/Weaken/Assumption)',
        description: 'Isolate the logical leap between premise and conclusion; pre-phrase potential flaws or necessary conditions before reading answer choices.',
        rules: [
          {
            ruleTitle: '1. The Assumption Negation Test (The Silver Bullet)',
            explanation: 'To verify whether an option is an essential assumption, logically negate it (insert "not" or reverse its condition). If the negated option destroys or invalidates the author\'s conclusion, that choice IS the correct assumption.',
            tacticalTip: 'If negating the statement leaves the conclusion still viable, the option is an extraneous detail, not a necessary assumption.'
          },
          {
            ruleTitle: '2. Weakening Causal Claims (Correlation != Causation)',
            explanation: 'When an author argues that X caused Y, attack the link by: (1) presenting an alternate cause Z, (2) showing Y caused X (reverse causality), (3) showing X occurred without Y, or (4) proving the data source was biased.',
            tacticalTip: 'Look for the "alternate cause" split. The most frequent correct answer introduces a third factor that explains the outcome.'
          },
          {
            ruleTitle: '3. Strengthening Arguments',
            explanation: 'A strengthener does not have to make the conclusion 100% airtight; it merely needs to increase the probability that the conclusion holds, often by ruling out a plausible confounding factor.',
            tacticalTip: 'Ruling out an alternative explanation is the single most common correct strengthener on executive exam prompts.'
          }
        ]
      },
      {
        id: 'structure-role-questions',
        title: 'Structure & Role Questions (Boldface)',
        description: 'Practice identifying the function of boldfaced sentences (e.g., whether a statement serves as evidence, a counter-claim, or the main conclusion).',
        rules: [
          {
            ruleTitle: '1. Two-Step Signposting Method',
            explanation: 'Do not get bogged down in technical terminology. For each boldface portion, assign a basic label: (1) Is it Fact/Evidence or Claim/Opinion? (2) Is it in agreement with the author or against the author?',
            tacticalTip: 'Code each boldface as [+] (supports author\'s position) or [-] (opposes author\'s position or represents rival theory).'
          },
          {
            ruleTitle: '2. Differentiating Intermediate vs. Main Conclusion',
            explanation: 'An intermediate conclusion is supported by an earlier premise, but then acts as a premise to support the ultimate overarching conclusion of the paragraph.',
            tacticalTip: 'Ask: "Does statement A support statement B, or does B support A?" The statement at the terminal end of the chain is the main conclusion.'
          }
        ]
      },
      {
        id: 'inference-flaws',
        title: 'Inference & Flaws',
        description: 'Differentiate between an inference (a fact logically unavoidable based on the text) and an assumption (an unstated bridge required to make the conclusion valid).',
        rules: [
          {
            ruleTitle: '1. Inference Must Be 100% Unavoidable',
            explanation: 'On an Inference question, the correct answer requires NO outside assumptions and NO leaps of faith. It is mathematically or logically provable solely from the sentences in the prompt.',
            tacticalTip: 'The safer and more moderate the language ("some", "may", "can", "at least a portion"), the more likely an inference choice is correct.'
          },
          {
            ruleTitle: '2. Flaw in the Reasoning Archetypes',
            explanation: 'Common logical fallacies tested: False Dilemma (assuming only 2 options), Circular Reasoning, Ad Hominem, Scope Shift (premises discuss market volume, conclusion discusses profitability), and Confusing Percentages with Absolute Numbers.',
            tacticalTip: 'Beware of the Percent vs. Real Dollars trap: A company can increase its market share percentage while its total unit sales decline if the total market shrank.'
          }
        ]
      }
    ],
    executiveTips: [
      'Pre-phrase Before You Read Options: After reading the argument, formulate the expected answer in your own words in 5 seconds. If an option matches your pre-phrase, select it with confidence.',
      'Scope Awareness: 70% of wrong CR options discuss issues outside the exact boundaries of the argument (e.g., discussing other industries, future decades, or general consumer trends).',
      'The "True in Real Life" Trap: An answer choice can be a true real-world fact, yet completely irrelevant to the specific logical bridge in the stimulus.'
    ]
  },
  {
    id: 'reading-comprehension',
    pillarNumber: 3,
    title: 'Reading Comprehension (RC)',
    subtitle: 'Structural Passage Mapping, Text Paraphrasing & Trap Avoidance',
    summary: 'Reading Comprehension assesses structural reading, main idea extraction, and text-anchored inference across business, social science, and natural science passages.',
    timeTarget: '2.5–3 Minutes per question (Passage reading + question sets)',
    topics: [
      {
        id: 'active-passage-mapping',
        title: 'Active Passage Mapping',
        description: 'Skim for function over facts—track the author\'s primary purpose, tone, and paragraph transitions rather than memorizing technical data.',
        rules: [
          {
            ruleTitle: '1. The Paragraph Function Blueprint',
            explanation: 'Spend 90 to 120 seconds on the initial read. Do not memorize specific names, dates, or chemical terms. Instead, write down or mentally note the single function of each paragraph: e.g., P1: Introduce traditional theory; P2: Cite recent contradictory empirical data; P3: Author proposes synthesis.',
            tacticalTip: 'Focus on pivot words: "However", "Nevertheless", "In contrast", "Traditionally", "Proponents argue", "Yet newer evidence suggests".'
          },
          {
            ruleTitle: '2. Author Tone & Position Stance',
            explanation: 'Is the author neutral/objective, cautiously critical, enthusiastic, or skeptical? On the EA, scholarly authors are rarely vehemently hostile or unreservedly ecstatic; tones are nuanced and qualified.',
            tacticalTip: 'Correct tone answers typically feature moderate words: "cautious optimism", "critical evaluation", "tempered skepticism", rather than "scathing condemnation".'
          }
        ]
      },
      {
        id: 'global-questions',
        title: 'Global Question Strategy (Main Idea & Purpose)',
        description: 'On main idea and primary purpose prompts, eliminate choices that only describe a single paragraph or overstate the author\'s certainty.',
        rules: [
          {
            ruleTitle: '1. The 100% Scope Rule for Main Ideas',
            explanation: 'A main idea option must encapsulate the whole passage. If an answer choice only describes what happened in Paragraph 2, it is a "Half-Passage Trap" and must be eliminated immediately.',
            tacticalTip: 'Ask: "If the author only had 20 seconds in an elevator, would this sentence summarize everything they wrote?"'
          },
          {
            ruleTitle: '2. Verb Alignment in Primary Purpose Stems',
            explanation: 'Check the opening infinitive verb of each choice: "To criticize", "To reconcile", "To describe", "To advocate". If the author remained impartial throughout, eliminate choices starting with "To advocate" or "To refute".',
            tacticalTip: 'Match author neutrality: Informational passages require verbs like "analyze", "explain", "present", or "describe".'
          }
        ]
      },
      {
        id: 'detail-questions',
        title: 'Detail & Text-Anchored Questions',
        description: 'Locate the exact lines referencing the query; correct answers consistently paraphrase the text without introducing unsupported assertions.',
        rules: [
          {
            ruleTitle: '1. Direct Line Retrieval & Paraphrase',
            explanation: 'Never answer a detail question from general memory. Use your mental passage map to return to the specific 2-3 lines of text containing the keyword.',
            tacticalTip: 'The correct answer is virtually always an elegant synonym or paraphrase of the passage sentence, never a word-for-word copy with a twisted meaning.'
          },
          {
            ruleTitle: '2. The "True But Unresponsive" Trap',
            explanation: 'Test makers often draft options that are verbatim facts from Paragraph 1, but do not actually answer the specific question asked about Paragraph 3.',
            tacticalTip: 'Re-read the question stem carefully: ensure the choice explains WHY the phenomenon occurred, not just that it exists.'
          }
        ]
      },
      {
        id: 'inference-traps',
        title: 'Inference Traps & Extreme Qualifiers',
        description: 'Avoid options containing extreme qualifiers (always, never, invariably, solely) that cannot be strictly deduced from the passage.',
        rules: [
          {
            ruleTitle: '1. The Extreme Qualifier Blacklist',
            explanation: 'On EA inference questions, choices with absolute qualifiers are incorrect 95% of the time: "always", "never", "invariably", "solely", "completely", "impossible", "all", "none".',
            tacticalTip: 'Look for options with soft, defeasible qualifiers: "tends to", "some", "can be influenced by", "partially attributable to".'
          },
          {
            ruleTitle: '2. Speculative Out-of-Scope Extensions',
            explanation: 'If a passage discusses 19th-century railroad expansion in the American Midwest, an option concluding that European transport networks suffered similar bottlenecks is an unanchored out-of-scope speculation.',
            tacticalTip: 'Keep your reasoning strictly within the four corners of the text. Outside historical knowledge is prohibited.'
          }
        ]
      }
    ],
    executiveTips: [
      'Read the Passage Once, Read Well: Skimming too quickly causes you to re-read the entire passage for every single question, losing 45+ seconds per question.',
      'Eliminate 3 Out of 5 Fast: Usually 2 options are blatantly out of scope, and 1 uses extreme qualifiers. Narrow to 2 viable choices and test against the anchor line.',
      'Passage Map Shorthand: Jot down 3-5 words per paragraph on your scratchpad to create an instant navigation index.'
    ]
  },
  {
    id: 'pacing-protocol',
    pillarNumber: 4,
    title: 'Verbal Pacing & Execution Protocol',
    subtitle: '14 Questions in 30 Minutes: Two 7-Question Adaptive Modules',
    summary: 'The Verbal section delivers 14 questions in 30 minutes across two 7-question modules. Because your performance on Module 1 anchors your final scoring band, time allocation must be strictly disciplined.',
    timeTarget: 'Strict 30:00 Total Time Window',
    topics: [
      {
        id: 'question-time-allocations',
        title: 'Question Time Allocations & Speedometers',
        description: 'Spend 60–75 seconds on Sentence Correction, 90–120 seconds on Critical Reasoning, and 2.5–3 minutes on Reading Comprehension (passage reading plus question sets).',
        rules: [
          {
            ruleTitle: '1. Sentence Correction: The Time Bank',
            explanation: 'SC questions are your primary time-generating engine. A well-drilled executive completes an SC question in 55 to 70 seconds, banking 30+ seconds for difficult CR arguments or RC passage digestion.',
            tacticalTip: 'Never spend more than 90 seconds on an SC question. If you are stuck between two choices, check modifier placement and make a decisive choice.'
          },
          {
            ruleTitle: '2. Critical Reasoning: The 105-Second Sweet Spot',
            explanation: 'Target 90 to 120 seconds. Spend 45 seconds actively reading the argument and isolating premise vs. conclusion, and 45-60 seconds evaluating options with the pre-phrase.',
            tacticalTip: 'At the 2-minute mark on a CR question, you must eliminate obvious traps, guess between the remaining 2 choices, and move forward.'
          },
          {
            ruleTitle: '3. Reading Comprehension: Set Budgeting',
            explanation: 'Allocate 2.5 to 3 minutes total for an RC passage (approx. 90-110s for initial structural map read, plus 50-60s per accompanying question).',
            tacticalTip: 'Because the passage investment is amortized over multiple questions, structural comprehension in the first 90 seconds is high-leverage.'
          }
        ]
      },
      {
        id: 'module-1-review-window',
        title: 'Module 1 Review Window & Adaptive Scoring',
        description: 'Reserve 90 seconds at the end of Module 1 to review flagged questions before locking your answers and transitioning into Module 2.',
        rules: [
          {
            ruleTitle: '1. Why Module 1 Anchors Your Score',
            explanation: 'The Executive Assessment is section-adaptive. Your accuracy on Module 1 determines whether Module 2 serves the higher difficulty band (unlocking scores of 12-18) or the lower band (capping verbal performance).',
            tacticalTip: 'Treat Questions 1 through 7 of Module 1 with maximum precision. Careless early mistakes disproportionately depress the ceiling of Module 2.'
          },
          {
            ruleTitle: '2. The 90-Second Flagged Review Protocol',
            explanation: 'Unlike the classic GMAT, the EA allows you to review and alter answers within the current module before final submission. Plan to reach Question 7 at the 16:30 mark of the 30-minute exam.',
            tacticalTip: 'From 16:30 to 15:00 on the timer (a dedicated 90-second buffer), use the Review Screen to revisit your 1 or 2 flagged questions with fresh eyes.'
          },
          {
            ruleTitle: '3. The Strategic Guessing Rule',
            explanation: 'There is no penalty for guessing, but unanswered questions result in severe penalties. Never leave a question blank before submitting a module.',
            tacticalTip: 'If a question has consumed 2:15, guess, flag it, and rely on the review screen buffer only if time remains.'
          }
        ]
      }
    ],
    executiveTips: [
      'The 15:00 Checkpoint: When the clock hits 15:00 remaining, you MUST have submitted Module 1 and be ready to begin Module 2 Question 8.',
      'Flagging Discipline: Never flag more than 2 questions in a 7-question module. Flagging 4 questions creates review paralysis during the 90-second review window.',
      'Reset Mental Slate Between Modules: If Module 1 felt grueling, celebrate: it usually means the adaptive engine recognized high competency and introduced hard-tier questions!'
    ]
  }
];

export const CHEAT_SHEET_TIPS = [
  {
    category: 'Sentence Correction',
    title: 'The 2-3 Split Protocol',
    detail: 'Never read all 5 choices horizontally from start to finish. Scan the first word of each choice vertically: if 2 say "has" and 3 say "have", identify the subject and instantly strike out the losing group.'
  },
  {
    category: 'Sentence Correction',
    title: 'The Dangling Modifier Touch Rule',
    detail: 'If a sentence begins with an -ing or -ed phrase ("Having reviewed the audit..."), the very first noun after the comma MUST be the person or entity performing the review.'
  },
  {
    category: 'Sentence Correction',
    title: 'Restrictive "That" vs. Descriptive ", Which"',
    detail: '", which" requires a comma and cannot modify an entire previous clause. Use an -ing modifier (", resulting in...") to describe the consequence of an action.'
  },
  {
    category: 'Critical Reasoning',
    title: 'The Assumption Negation Silver Bullet',
    detail: 'To verify an assumption choice, negate it (turn "it will reduce costs" into "it will NOT reduce costs"). If the negated statement destroys the author\'s conclusion, it is the correct answer.'
  },
  {
    category: 'Critical Reasoning',
    title: 'The Correlation != Causation Attack',
    detail: 'When an author claims X causes Y, the correct weakers almost always introduce a third confounding variable Z that occurred at the same time.'
  },
  {
    category: 'Reading Comprehension',
    title: 'The Extreme Qualifier Blacklist',
    detail: 'Instantly be skeptical of options containing "always", "never", "invariably", "solely", "impossible", or "all". The correct answer on EA RC almost always uses measured, qualified language.'
  },
  {
    category: 'Pacing Strategy',
    title: 'The 15-Minute Halfway Rule',
    detail: '30 minutes total. 14 questions. You must complete Module 1 (Questions 1-7) and complete your 90-second flagged review before the clock drops below 15:00.'
  }
];
