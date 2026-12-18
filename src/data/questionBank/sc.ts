import { Question } from '../../types/verbal';

export const SC_QUESTIONS: Question[] = [
  {
    "id": "sc-q-1",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Apex Industrial's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-2",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, distributed ledger settlement allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, distributed ledger settlement enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using distributed ledger settlement can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"distributed ledger settlement\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and distributed ledger settlement.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-3",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded",
      "Having originated as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the expansion of geothermal carbon sequestration has grown",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the market for geothermal carbon sequestration expanded",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, there has been an expansion of geothermal carbon sequestration",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"geothermal carbon sequestration\". Option A places \"geothermal carbon sequestration\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"geothermal carbon sequestration\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for geothermal carbon sequestration\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"geothermal carbon sequestration's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-4",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Stratos Semiconductor disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Stratos Semiconductor should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Stratos Semiconductor to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Stratos Semiconductor disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Stratos Semiconductor.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-5",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Helios Energy's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-6",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, lithium-ion battery recycling allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, lithium-ion battery recycling enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using lithium-ion battery recycling can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"lithium-ion battery recycling\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and lithium-ion battery recycling.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-7",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded",
      "Having originated as a specialized risk-management prototype for Biolab Global in the late 1990s, the expansion of satellite broadband mesh networks has grown",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, the market for satellite broadband mesh networks expanded",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, there has been an expansion of satellite broadband mesh networks",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"satellite broadband mesh networks\". Option A places \"satellite broadband mesh networks\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"satellite broadband mesh networks\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for satellite broadband mesh networks\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"satellite broadband mesh networks's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-8",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Meridian Capital disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Meridian Capital should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Meridian Capital to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Meridian Capital disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Meridian Capital.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-9",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Zenith Aviation's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-10",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Hard",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, supply chain predictive analytics allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, supply chain predictive analytics enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using supply chain predictive analytics can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"supply chain predictive analytics\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and supply chain predictive analytics.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 2
  },
  {
    "id": "sc-q-11",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded",
      "Having originated as a specialized risk-management prototype for Apex Industrial in the late 1990s, the expansion of algorithmic high-frequency trading has grown",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, the market for algorithmic high-frequency trading expanded",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, there has been an expansion of algorithmic high-frequency trading",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"algorithmic high-frequency trading\". Option A places \"algorithmic high-frequency trading\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"algorithmic high-frequency trading\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for algorithmic high-frequency trading\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"algorithmic high-frequency trading's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-12",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that PharmaCorp disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that PharmaCorp should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded PharmaCorp to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that PharmaCorp disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation PharmaCorp.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-13",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Vanguard Logistics's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-14",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, monoclonal antibody synthesis allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, monoclonal antibody synthesis enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using monoclonal antibody synthesis can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"monoclonal antibody synthesis\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and monoclonal antibody synthesis.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-15",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded",
      "Having originated as a specialized risk-management prototype for Helios Energy in the late 1990s, the expansion of precision irrigation infrastructure has grown",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, the market for precision irrigation infrastructure expanded",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, there has been an expansion of precision irrigation infrastructure",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"precision irrigation infrastructure\". Option A places \"precision irrigation infrastructure\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"precision irrigation infrastructure\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for precision irrigation infrastructure\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"precision irrigation infrastructure's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-16",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Aegis Defense disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Aegis Defense should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Aegis Defense to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Aegis Defense disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Aegis Defense.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-17",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Biolab Global's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-18",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, semiconductor photolithography allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, semiconductor photolithography enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using semiconductor photolithography can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"semiconductor photolithography\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and semiconductor photolithography.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-19",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded",
      "Having originated as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the expansion of sovereign wealth bond issuance has grown",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the market for sovereign wealth bond issuance expanded",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, there has been an expansion of sovereign wealth bond issuance",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"sovereign wealth bond issuance\". Option A places \"sovereign wealth bond issuance\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"sovereign wealth bond issuance\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for sovereign wealth bond issuance\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"sovereign wealth bond issuance's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-20",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Nordic Maritime disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Nordic Maritime should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Nordic Maritime to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Nordic Maritime disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Nordic Maritime.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-21",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Apex Industrial's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-22",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Hard",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, distributed ledger settlement allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, distributed ledger settlement enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using distributed ledger settlement can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"distributed ledger settlement\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and distributed ledger settlement.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 2
  },
  {
    "id": "sc-q-23",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded",
      "Having originated as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the expansion of geothermal carbon sequestration has grown",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the market for geothermal carbon sequestration expanded",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, there has been an expansion of geothermal carbon sequestration",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"geothermal carbon sequestration\". Option A places \"geothermal carbon sequestration\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"geothermal carbon sequestration\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for geothermal carbon sequestration\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"geothermal carbon sequestration's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-24",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Stratos Semiconductor disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Stratos Semiconductor should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Stratos Semiconductor to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Stratos Semiconductor disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Stratos Semiconductor.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-25",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Helios Energy's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-26",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, lithium-ion battery recycling allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, lithium-ion battery recycling enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using lithium-ion battery recycling can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"lithium-ion battery recycling\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and lithium-ion battery recycling.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-27",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded",
      "Having originated as a specialized risk-management prototype for Biolab Global in the late 1990s, the expansion of satellite broadband mesh networks has grown",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, the market for satellite broadband mesh networks expanded",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, there has been an expansion of satellite broadband mesh networks",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"satellite broadband mesh networks\". Option A places \"satellite broadband mesh networks\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"satellite broadband mesh networks\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for satellite broadband mesh networks\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"satellite broadband mesh networks's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-28",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Meridian Capital disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Meridian Capital should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Meridian Capital to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Meridian Capital disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Meridian Capital.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-29",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Zenith Aviation's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-30",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, supply chain predictive analytics allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, supply chain predictive analytics enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using supply chain predictive analytics can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"supply chain predictive analytics\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and supply chain predictive analytics.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-31",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded",
      "Having originated as a specialized risk-management prototype for Apex Industrial in the late 1990s, the expansion of algorithmic high-frequency trading has grown",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, the market for algorithmic high-frequency trading expanded",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, there has been an expansion of algorithmic high-frequency trading",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"algorithmic high-frequency trading\". Option A places \"algorithmic high-frequency trading\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"algorithmic high-frequency trading\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for algorithmic high-frequency trading\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"algorithmic high-frequency trading's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-32",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that PharmaCorp disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that PharmaCorp should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded PharmaCorp to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that PharmaCorp disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation PharmaCorp.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-33",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Vanguard Logistics's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-34",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Hard",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, monoclonal antibody synthesis allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, monoclonal antibody synthesis enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using monoclonal antibody synthesis can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"monoclonal antibody synthesis\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and monoclonal antibody synthesis.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 2
  },
  {
    "id": "sc-q-35",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded",
      "Having originated as a specialized risk-management prototype for Helios Energy in the late 1990s, the expansion of precision irrigation infrastructure has grown",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, the market for precision irrigation infrastructure expanded",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, there has been an expansion of precision irrigation infrastructure",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"precision irrigation infrastructure\". Option A places \"precision irrigation infrastructure\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"precision irrigation infrastructure\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for precision irrigation infrastructure\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"precision irrigation infrastructure's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-36",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Aegis Defense disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Aegis Defense should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Aegis Defense to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Aegis Defense disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Aegis Defense.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-37",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Biolab Global's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-38",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, semiconductor photolithography allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, semiconductor photolithography enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using semiconductor photolithography can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"semiconductor photolithography\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and semiconductor photolithography.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-39",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded",
      "Having originated as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the expansion of sovereign wealth bond issuance has grown",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the market for sovereign wealth bond issuance expanded",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, there has been an expansion of sovereign wealth bond issuance",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"sovereign wealth bond issuance\". Option A places \"sovereign wealth bond issuance\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"sovereign wealth bond issuance\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for sovereign wealth bond issuance\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"sovereign wealth bond issuance's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-40",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Nordic Maritime disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Nordic Maritime should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Nordic Maritime to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Nordic Maritime disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Nordic Maritime.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-41",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Apex Industrial's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-42",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, distributed ledger settlement allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, distributed ledger settlement enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using distributed ledger settlement can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"distributed ledger settlement\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and distributed ledger settlement.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-43",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded",
      "Having originated as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the expansion of geothermal carbon sequestration has grown",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the market for geothermal carbon sequestration expanded",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, there has been an expansion of geothermal carbon sequestration",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"geothermal carbon sequestration\". Option A places \"geothermal carbon sequestration\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"geothermal carbon sequestration\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for geothermal carbon sequestration\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"geothermal carbon sequestration's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-44",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Stratos Semiconductor disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Stratos Semiconductor should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Stratos Semiconductor to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Stratos Semiconductor disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Stratos Semiconductor.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-45",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Helios Energy's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-46",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Hard",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, lithium-ion battery recycling allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, lithium-ion battery recycling enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using lithium-ion battery recycling can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"lithium-ion battery recycling\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and lithium-ion battery recycling.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 2
  },
  {
    "id": "sc-q-47",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded",
      "Having originated as a specialized risk-management prototype for Biolab Global in the late 1990s, the expansion of satellite broadband mesh networks has grown",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, the market for satellite broadband mesh networks expanded",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, there has been an expansion of satellite broadband mesh networks",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"satellite broadband mesh networks\". Option A places \"satellite broadband mesh networks\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"satellite broadband mesh networks\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for satellite broadband mesh networks\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"satellite broadband mesh networks's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-48",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Meridian Capital disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Meridian Capital should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Meridian Capital to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Meridian Capital disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Meridian Capital.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-49",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Zenith Aviation's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-50",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, supply chain predictive analytics allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, supply chain predictive analytics enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using supply chain predictive analytics can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"supply chain predictive analytics\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and supply chain predictive analytics.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-51",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded",
      "Having originated as a specialized risk-management prototype for Apex Industrial in the late 1990s, the expansion of algorithmic high-frequency trading has grown",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, the market for algorithmic high-frequency trading expanded",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, there has been an expansion of algorithmic high-frequency trading",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"algorithmic high-frequency trading\". Option A places \"algorithmic high-frequency trading\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"algorithmic high-frequency trading\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for algorithmic high-frequency trading\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"algorithmic high-frequency trading's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-52",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that PharmaCorp disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that PharmaCorp should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded PharmaCorp to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that PharmaCorp disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation PharmaCorp.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-53",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Vanguard Logistics's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-54",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, monoclonal antibody synthesis allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, monoclonal antibody synthesis enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using monoclonal antibody synthesis can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"monoclonal antibody synthesis\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and monoclonal antibody synthesis.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-55",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded",
      "Having originated as a specialized risk-management prototype for Helios Energy in the late 1990s, the expansion of precision irrigation infrastructure has grown",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, the market for precision irrigation infrastructure expanded",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, there has been an expansion of precision irrigation infrastructure",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"precision irrigation infrastructure\". Option A places \"precision irrigation infrastructure\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"precision irrigation infrastructure\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for precision irrigation infrastructure\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"precision irrigation infrastructure's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-56",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Aegis Defense disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Aegis Defense should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Aegis Defense to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Aegis Defense disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Aegis Defense.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-57",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Biolab Global's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-58",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Hard",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, semiconductor photolithography allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, semiconductor photolithography enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using semiconductor photolithography can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"semiconductor photolithography\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and semiconductor photolithography.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 2
  },
  {
    "id": "sc-q-59",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded",
      "Having originated as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the expansion of sovereign wealth bond issuance has grown",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the market for sovereign wealth bond issuance expanded",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, there has been an expansion of sovereign wealth bond issuance",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"sovereign wealth bond issuance\". Option A places \"sovereign wealth bond issuance\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"sovereign wealth bond issuance\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for sovereign wealth bond issuance\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"sovereign wealth bond issuance's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-60",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Nordic Maritime disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Nordic Maritime should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Nordic Maritime to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Nordic Maritime disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Nordic Maritime.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-61",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Apex Industrial's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-62",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, distributed ledger settlement allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, distributed ledger settlement enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using distributed ledger settlement can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"distributed ledger settlement\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and distributed ledger settlement.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-63",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded",
      "Having originated as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the expansion of geothermal carbon sequestration has grown",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the market for geothermal carbon sequestration expanded",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, there has been an expansion of geothermal carbon sequestration",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"geothermal carbon sequestration\". Option A places \"geothermal carbon sequestration\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"geothermal carbon sequestration\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for geothermal carbon sequestration\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"geothermal carbon sequestration's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-64",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Stratos Semiconductor disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Stratos Semiconductor should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Stratos Semiconductor to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Stratos Semiconductor disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Stratos Semiconductor.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-65",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Helios Energy's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-66",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, lithium-ion battery recycling allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, lithium-ion battery recycling enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using lithium-ion battery recycling can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"lithium-ion battery recycling\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and lithium-ion battery recycling.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-67",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded",
      "Having originated as a specialized risk-management prototype for Biolab Global in the late 1990s, the expansion of satellite broadband mesh networks has grown",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, the market for satellite broadband mesh networks expanded",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, there has been an expansion of satellite broadband mesh networks",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"satellite broadband mesh networks\". Option A places \"satellite broadband mesh networks\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"satellite broadband mesh networks\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for satellite broadband mesh networks\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"satellite broadband mesh networks's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-68",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Meridian Capital disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Meridian Capital should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Meridian Capital to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Meridian Capital disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Meridian Capital.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-69",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Zenith Aviation's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-70",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Hard",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, supply chain predictive analytics allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, supply chain predictive analytics enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using supply chain predictive analytics can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"supply chain predictive analytics\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and supply chain predictive analytics.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 2
  },
  {
    "id": "sc-q-71",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded",
      "Having originated as a specialized risk-management prototype for Apex Industrial in the late 1990s, the expansion of algorithmic high-frequency trading has grown",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, the market for algorithmic high-frequency trading expanded",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, there has been an expansion of algorithmic high-frequency trading",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"algorithmic high-frequency trading\". Option A places \"algorithmic high-frequency trading\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"algorithmic high-frequency trading\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for algorithmic high-frequency trading\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"algorithmic high-frequency trading's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-72",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that PharmaCorp disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that PharmaCorp should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded PharmaCorp to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that PharmaCorp disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation PharmaCorp.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-73",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Vanguard Logistics's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-74",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, monoclonal antibody synthesis allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, monoclonal antibody synthesis enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using monoclonal antibody synthesis can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"monoclonal antibody synthesis\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and monoclonal antibody synthesis.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-75",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded",
      "Having originated as a specialized risk-management prototype for Helios Energy in the late 1990s, the expansion of precision irrigation infrastructure has grown",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, the market for precision irrigation infrastructure expanded",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, there has been an expansion of precision irrigation infrastructure",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"precision irrigation infrastructure\". Option A places \"precision irrigation infrastructure\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"precision irrigation infrastructure\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for precision irrigation infrastructure\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"precision irrigation infrastructure's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-76",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Aegis Defense disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Aegis Defense should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Aegis Defense to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Aegis Defense disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Aegis Defense.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-77",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Biolab Global's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-78",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, semiconductor photolithography allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, semiconductor photolithography enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using semiconductor photolithography can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"semiconductor photolithography\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and semiconductor photolithography.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-79",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded",
      "Having originated as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the expansion of sovereign wealth bond issuance has grown",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the market for sovereign wealth bond issuance expanded",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, there has been an expansion of sovereign wealth bond issuance",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"sovereign wealth bond issuance\". Option A places \"sovereign wealth bond issuance\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"sovereign wealth bond issuance\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for sovereign wealth bond issuance\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"sovereign wealth bond issuance's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-80",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Nordic Maritime disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Nordic Maritime should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Nordic Maritime to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Nordic Maritime disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Nordic Maritime.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-81",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Apex Industrial's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-82",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Hard",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, distributed ledger settlement allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, distributed ledger settlement enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using distributed ledger settlement can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"distributed ledger settlement\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and distributed ledger settlement.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 2
  },
  {
    "id": "sc-q-83",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded",
      "Having originated as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the expansion of geothermal carbon sequestration has grown",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the market for geothermal carbon sequestration expanded",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, there has been an expansion of geothermal carbon sequestration",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"geothermal carbon sequestration\". Option A places \"geothermal carbon sequestration\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"geothermal carbon sequestration\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for geothermal carbon sequestration\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"geothermal carbon sequestration's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-84",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Stratos Semiconductor disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Stratos Semiconductor should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Stratos Semiconductor to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Stratos Semiconductor disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Stratos Semiconductor.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-85",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Helios Energy's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-86",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, lithium-ion battery recycling allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, lithium-ion battery recycling enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, lithium-ion battery recycling enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using lithium-ion battery recycling can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"lithium-ion battery recycling\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and lithium-ion battery recycling.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-87",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks has expanded",
      "Having originated as a specialized risk-management prototype for Biolab Global in the late 1990s, the expansion of satellite broadband mesh networks has grown",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, the market for satellite broadband mesh networks expanded",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, there has been an expansion of satellite broadband mesh networks",
      "Originating as a specialized risk-management prototype for Biolab Global in the late 1990s, satellite broadband mesh networks's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"satellite broadband mesh networks\". Option A places \"satellite broadband mesh networks\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"satellite broadband mesh networks\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for satellite broadband mesh networks\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"satellite broadband mesh networks's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-88",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Meridian Capital disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Meridian Capital disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Meridian Capital should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Meridian Capital to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Meridian Capital disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Meridian Capital.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-89",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Zenith Aviation's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-90",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, supply chain predictive analytics allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, supply chain predictive analytics enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, supply chain predictive analytics enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using supply chain predictive analytics can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"supply chain predictive analytics\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and supply chain predictive analytics.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-91",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading has expanded",
      "Having originated as a specialized risk-management prototype for Apex Industrial in the late 1990s, the expansion of algorithmic high-frequency trading has grown",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, the market for algorithmic high-frequency trading expanded",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, there has been an expansion of algorithmic high-frequency trading",
      "Originating as a specialized risk-management prototype for Apex Industrial in the late 1990s, algorithmic high-frequency trading's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"algorithmic high-frequency trading\". Option A places \"algorithmic high-frequency trading\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"algorithmic high-frequency trading\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for algorithmic high-frequency trading\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"algorithmic high-frequency trading's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-92",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that PharmaCorp disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that PharmaCorp disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that PharmaCorp should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded PharmaCorp to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that PharmaCorp disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation PharmaCorp.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-93",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Vanguard Logistics's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-94",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Hard",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, monoclonal antibody synthesis allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, monoclonal antibody synthesis enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, monoclonal antibody synthesis enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using monoclonal antibody synthesis can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"monoclonal antibody synthesis\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and monoclonal antibody synthesis.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 2
  },
  {
    "id": "sc-q-95",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure has expanded",
      "Having originated as a specialized risk-management prototype for Helios Energy in the late 1990s, the expansion of precision irrigation infrastructure has grown",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, the market for precision irrigation infrastructure expanded",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, there has been an expansion of precision irrigation infrastructure",
      "Originating as a specialized risk-management prototype for Helios Energy in the late 1990s, precision irrigation infrastructure's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"precision irrigation infrastructure\". Option A places \"precision irrigation infrastructure\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"precision irrigation infrastructure\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for precision irrigation infrastructure\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"precision irrigation infrastructure's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-96",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Aegis Defense disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Aegis Defense disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Aegis Defense should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Aegis Defense to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Aegis Defense disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Aegis Defense.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-97",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Hard",
    "prompt": "A comprehensive audit of Biolab Global's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 2
  },
  {
    "id": "sc-q-98",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, semiconductor photolithography allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, semiconductor photolithography enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, semiconductor photolithography enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using semiconductor photolithography can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"semiconductor photolithography\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and semiconductor photolithography.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-99",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Medium",
    "prompt": "<u>Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance has expanded",
      "Having originated as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the expansion of sovereign wealth bond issuance has grown",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, the market for sovereign wealth bond issuance expanded",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, there has been an expansion of sovereign wealth bond issuance",
      "Originating as a specialized risk-management prototype for Zenith Aviation in the late 1990s, sovereign wealth bond issuance's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"sovereign wealth bond issuance\". Option A places \"sovereign wealth bond issuance\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"sovereign wealth bond issuance\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for sovereign wealth bond issuance\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"sovereign wealth bond issuance's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 1
  },
  {
    "id": "sc-q-100",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Hard",
    "prompt": "Had the regulatory tribunal <u>demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Nordic Maritime disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Nordic Maritime disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Nordic Maritime should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Nordic Maritime to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Nordic Maritime disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Nordic Maritime.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 2
  },
  {
    "id": "sc-q-101",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Apex Industrial's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  },
  {
    "id": "sc-q-102",
    "category": "SC",
    "subtopic": "Parallelism & Comparisons",
    "difficulty": "Easy",
    "prompt": "Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure</u>.",
    "options": [
      "traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies to scale operations rapidly and with minimal capital expenditure",
      "traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, distributed ledger settlement allows companies rapid scaling of operations with minimal capital expenditure",
      "that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, distributed ledger settlement enables companies scaling operations rapidly and with minimum capital expenditure",
      "traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, distributed ledger settlement enables rapid scaling by companies of operations and minimally expending capital",
      "traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using distributed ledger settlement can scale operations rapidly and with minimal capital expenditure"
    ],
    "correctIndex": 0,
    "explanation": "The comparison begins with \"Unlike [traditional industrial manufacturing]\". The second element must be another economic or technological system (\"distributed ledger settlement\"). Option A compares the two systems logically. Option E compares manufacturing to \"companies\", creating an apples-to-oranges flaw.",
    "trapAnalysis": {
      "A": "Correct. Valid comparison between industrial manufacturing and distributed ledger settlement.",
      "B": "Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.",
      "C": "Illogical comparative anchor: \"Unlike that of\" is redundant and meaningless here.",
      "D": "Awkward passive phrasing and unparallel ending.",
      "E": "Apples-to-oranges trap: compares a process to \"companies\"."
    },
    "tacticalTip": "Check both sides of \"Unlike\". Compare processes to processes, not processes to people or firms.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Parallelism & Comparisons",
    "moduleTier": 1
  },
  {
    "id": "sc-q-103",
    "category": "SC",
    "subtopic": "Modifier Integrity",
    "difficulty": "Hard",
    "prompt": "<u>Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.",
    "options": [
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration has expanded",
      "Having originated as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the expansion of geothermal carbon sequestration has grown",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, the market for geothermal carbon sequestration expanded",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, there has been an expansion of geothermal carbon sequestration",
      "Originating as a specialized risk-management prototype for Vanguard Logistics in the late 1990s, geothermal carbon sequestration's expansion has occurred"
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase \"Originating as a specialized risk-management prototype...\" must immediately touch the exact noun that originated as a prototype: \"geothermal carbon sequestration\". Option A places \"geothermal carbon sequestration\" right after the comma.",
    "trapAnalysis": {
      "A": "Correct. The modifier touches the true logical subject \"geothermal carbon sequestration\".",
      "B": "Dangling modifier: the introductory phrase illogically modifies \"the expansion\".",
      "C": "Dangling modifier: modifies \"the market for geothermal carbon sequestration\" rather than the technology itself.",
      "D": "Expletive trap: \"there has been\" leaves the modifier dangling.",
      "E": "Possessive modifier trap: touches possessive noun \"geothermal carbon sequestration's expansion\"."
    },
    "tacticalTip": "The noun directly following an introductory participial phrase must be the exact entity that performed the action.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Modifier Integrity",
    "moduleTier": 2
  },
  {
    "id": "sc-q-104",
    "category": "SC",
    "subtopic": "Pronoun Clarity & Verb Tenses",
    "difficulty": "Easy",
    "prompt": "Had the regulatory tribunal <u>demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.",
    "options": [
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been",
      "demanded that Stratos Semiconductor disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was",
      "demanded that Stratos Semiconductor disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded that Stratos Semiconductor should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was",
      "demanded Stratos Semiconductor to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been"
    ],
    "correctIndex": 2,
    "explanation": "Verbs of demand require the subjunctive mood (\"demanded that Stratos Semiconductor disclose\", bare infinitive). When \"before\" establishes chronological sequence, past perfect (\"had been\") is redundant and grammatically incorrect; simple past (\"was\") is required. Option C satisfies both rules.",
    "trapAnalysis": {
      "A": "Tense redundancy: uses \"had been completed\" after the explicit preposition \"before\".",
      "B": "Subjunctive error: uses inflected \"disclosed\" instead of bare infinitive \"disclose\".",
      "C": "Correct. Subjunctive \"disclose\", conditional \"would have been blocked\", and clean simple past \"was\".",
      "D": "Pronoun error: uses plural \"their\" for the singular corporation Stratos Semiconductor.",
      "E": "Unidiomatic: \"demanded [entity] to disclose\" is unidiomatic; requires \"demanded that [entity] disclose\"."
    },
    "tacticalTip": "Subjunctive mandate: \"demand that X [bare verb]\". Do not use past perfect if \"before/after\" already orders the timeline.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Pronoun Clarity & Verb Tenses",
    "moduleTier": 1
  },
  {
    "id": "sc-q-105",
    "category": "SC",
    "subtopic": "Subject-Verb Agreement",
    "difficulty": "Medium",
    "prompt": "A comprehensive audit of Helios Energy's global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.",
    "options": [
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency",
      "reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency",
      "reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency"
    ],
    "correctIndex": 1,
    "explanation": "The main sentence subject is \"A comprehensive audit\" (singular), requiring \"reveals\" (eliminates A and D). Within the subordinate clause, \"neither... nor\" uses proximity: \"systems\" is plural, requiring \"are functioning\" (eliminates C). Option B gets both agreements right.",
    "trapAnalysis": {
      "A": "Subject-verb error: \"reveal\" does not agree with singular \"audit\".",
      "B": "Correct. Singular \"reveals\" matches \"audit\", and plural \"are\" matches closer noun \"systems\".",
      "C": "Proximity error: uses singular \"is\" with plural closer subject \"systems\".",
      "D": "Subject-verb error: plural \"reveal\" with singular \"audit\".",
      "E": "Correlative conjunction error: \"neither\" cannot be paired with \"and\"."
    },
    "tacticalTip": "Always isolate the main verb first, then resolve the subordinate proximity agreement.",
    "targetSeconds": 70,
    "ruleReference": "Coursework Pillar 1: Subject-Verb Agreement",
    "moduleTier": 1
  }
];
