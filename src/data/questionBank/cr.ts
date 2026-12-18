import { Question } from '../../types/verbal';

export const CR_QUESTIONS: Question[] = [
  {
    "id": "cr-q-106",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Apex Industrial implemented automated algorithmic high-frequency trading across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Apex Industrial have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Apex Industrial's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Apex Industrial's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-107",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-108",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-109",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Stratos Semiconductor's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-110",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Helios Energy implemented automated precision irrigation infrastructure across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Helios Energy have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Helios Energy's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Helios Energy's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-111",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-112",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-113",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Meridian Capital's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-114",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Zenith Aviation implemented automated sovereign wealth bond issuance across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Zenith Aviation have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Zenith Aviation's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Zenith Aviation's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-115",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Hard",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-116",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-117",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain PharmaCorp's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-118",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Vanguard Logistics implemented automated geothermal carbon sequestration across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Vanguard Logistics have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Vanguard Logistics's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Vanguard Logistics's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-119",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-120",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-121",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Aegis Defense's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-122",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Biolab Global implemented automated satellite broadband mesh networks across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Biolab Global have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Biolab Global's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Biolab Global's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-123",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-124",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-125",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Nordic Maritime's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-126",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Apex Industrial implemented automated algorithmic high-frequency trading across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Apex Industrial have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Apex Industrial's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Apex Industrial's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-127",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Hard",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-128",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-129",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Stratos Semiconductor's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-130",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Helios Energy implemented automated precision irrigation infrastructure across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Helios Energy have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Helios Energy's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Helios Energy's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-131",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-132",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-133",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Meridian Capital's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-134",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Zenith Aviation implemented automated sovereign wealth bond issuance across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Zenith Aviation have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Zenith Aviation's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Zenith Aviation's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-135",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-136",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-137",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain PharmaCorp's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-138",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Vanguard Logistics implemented automated geothermal carbon sequestration across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Vanguard Logistics have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Vanguard Logistics's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Vanguard Logistics's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-139",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Hard",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-140",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-141",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Aegis Defense's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-142",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Biolab Global implemented automated satellite broadband mesh networks across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Biolab Global have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Biolab Global's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Biolab Global's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-143",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-144",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-145",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Nordic Maritime's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-146",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Apex Industrial implemented automated algorithmic high-frequency trading across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Apex Industrial have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Apex Industrial's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Apex Industrial's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-147",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-148",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-149",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Stratos Semiconductor's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-150",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Helios Energy implemented automated precision irrigation infrastructure across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Helios Energy have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Helios Energy's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Helios Energy's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-151",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Hard",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-152",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-153",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Meridian Capital's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-154",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Zenith Aviation implemented automated sovereign wealth bond issuance across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Zenith Aviation have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Zenith Aviation's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Zenith Aviation's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-155",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-156",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-157",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain PharmaCorp's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-158",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Vanguard Logistics implemented automated geothermal carbon sequestration across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Vanguard Logistics have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Vanguard Logistics's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Vanguard Logistics's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-159",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-160",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-161",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Aegis Defense's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-162",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Biolab Global implemented automated satellite broadband mesh networks across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Biolab Global have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Biolab Global's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Biolab Global's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-163",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Hard",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-164",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-165",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Nordic Maritime's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-166",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Apex Industrial implemented automated algorithmic high-frequency trading across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Apex Industrial have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Apex Industrial's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Apex Industrial's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-167",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-168",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-169",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Stratos Semiconductor's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-170",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Helios Energy implemented automated precision irrigation infrastructure across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Helios Energy have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Helios Energy's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Helios Energy's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-171",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-172",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-173",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Meridian Capital's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-174",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Zenith Aviation implemented automated sovereign wealth bond issuance across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Zenith Aviation have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Zenith Aviation's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Zenith Aviation's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-175",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Hard",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-176",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-177",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain PharmaCorp's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-178",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Vanguard Logistics implemented automated geothermal carbon sequestration across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Vanguard Logistics have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Vanguard Logistics's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Vanguard Logistics's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-179",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-180",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-181",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Aegis Defense's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-182",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Biolab Global implemented automated satellite broadband mesh networks across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Biolab Global have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Biolab Global's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Biolab Global's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-183",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-184",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-185",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Nordic Maritime's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-186",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Apex Industrial implemented automated algorithmic high-frequency trading across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Apex Industrial have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Apex Industrial's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Apex Industrial's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-187",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Hard",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-188",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-189",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Stratos Semiconductor's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-190",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Helios Energy implemented automated precision irrigation infrastructure across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Helios Energy have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Helios Energy's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Helios Energy's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-191",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-192",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-193",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Meridian Capital's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-194",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Zenith Aviation implemented automated sovereign wealth bond issuance across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Zenith Aviation have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Zenith Aviation's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Zenith Aviation's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-195",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-196",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-197",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain PharmaCorp's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-198",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Vanguard Logistics implemented automated geothermal carbon sequestration across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Vanguard Logistics have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Vanguard Logistics's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Vanguard Logistics's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-199",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Hard",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-200",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-201",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Aegis Defense's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-202",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Hard",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Biolab Global implemented automated satellite broadband mesh networks across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Biolab Global have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Biolab Global's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Biolab Global's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 2
  },
  {
    "id": "cr-q-203",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-204",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Medium",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 1
  },
  {
    "id": "cr-q-205",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Hard",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Nordic Maritime's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 2
  },
  {
    "id": "cr-q-206",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Apex Industrial implemented automated algorithmic high-frequency trading across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Apex Industrial have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Apex Industrial's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Apex Industrial's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-207",
    "category": "CR",
    "subtopic": "Structure & Role (Boldface)",
    "difficulty": "Easy",
    "prompt": "Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?",
    "options": [
      "The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.",
      "The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.",
      "The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.",
      "The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.",
      "The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation."
    ],
    "correctIndex": 0,
    "explanation": "Deconstruct the roles:\n- Background: Observers predict investors will pull out of infrastructure.\n- Boldface 1: \"However, infrastructure assets have historically generated stable inflation-hedged dividend yields...\" -> Historical factual evidence introduced by the author to counter the observers' prediction.\n- Boldface 2: \"Therefore, institutional capital allocations... are unlikely to decline significantly...\" -> The author's primary conclusion introduced by \"Therefore\".\nOption A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.",
    "trapAnalysis": {
      "A": "Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.",
      "B": "Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.",
      "C": "Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).",
      "D": "Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.",
      "E": "Mischaracterization: Boldface 2 is a conclusion, not a recommendation (\"must do X\")."
    },
    "tacticalTip": "Label boldface portions with [+] (agrees with author) or [-] (opposes author). \"Therefore\" denotes the main conclusion.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Structure & Role (Boldface)",
    "moduleTier": 1
  },
  {
    "id": "cr-q-208",
    "category": "CR",
    "subtopic": "Inference & Flaws",
    "difficulty": "Hard",
    "prompt": "A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?",
    "options": [
      "Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.",
      "Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.",
      "High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.",
      "None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.",
      "Discretionary funds would increase their gross returns by switching to algorithmic trade execution."
    ],
    "correctIndex": 1,
    "explanation": "An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language (\"can be accompanied by disproportionately larger aggregate execution expenditures\").",
    "trapAnalysis": {
      "A": "Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.",
      "B": "Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.",
      "C": "Speculation trap: the passage does not forecast the future extinction of high-frequency trading.",
      "D": "Extreme qualifier trap: \"None of the high-frequency funds achieved positive returns\".",
      "E": "Unsupported recommendation: no evidence that discretionary funds would benefit from switching."
    },
    "tacticalTip": "Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Inference & Flaws",
    "moduleTier": 2
  },
  {
    "id": "cr-q-209",
    "category": "CR",
    "subtopic": "Anatomy of an Argument",
    "difficulty": "Easy",
    "prompt": "Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?",
    "options": [
      "Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.",
      "Smart digital meters require wireless lithium battery replacements once every seven years.",
      "The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.",
      "Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.",
      "Household water consumption in neighboring municipal districts remained steady during the same winter months."
    ],
    "correctIndex": 0,
    "explanation": "The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.",
    "trapAnalysis": {
      "A": "Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.",
      "B": "Irrelevant operational detail: battery lifespan does not explain consumption readings.",
      "C": "Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.",
      "D": "Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.",
      "E": "Neutral regional data: neighbor consumption does not explain Stratos Semiconductor's internal paradox."
    },
    "tacticalTip": "To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Anatomy of an Argument",
    "moduleTier": 1
  },
  {
    "id": "cr-q-210",
    "category": "CR",
    "subtopic": "Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "difficulty": "Medium",
    "prompt": "Executive Committee Briefing:\nIn an effort to lower operating expenditures, Helios Energy implemented automated precision irrigation infrastructure across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?",
    "options": [
      "The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.",
      "Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.",
      "The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.",
      "Warehouse labor unions at Helios Energy have advocated for voluntary early retirement packages over the past two years.",
      "The three trial centers handled approximately eight percent of Helios Energy's total annual shipping volume during the test window."
    ],
    "correctIndex": 0,
    "explanation": "Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.",
    "trapAnalysis": {
      "A": "Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.",
      "B": "Out of scope: other competitors' error rates do not prove Helios Energy's costs will fail to decline.",
      "C": "Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.",
      "D": "Irrelevant: union retirement preferences do not address automation deployment feasibility.",
      "E": "Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends."
    },
    "tacticalTip": "On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.",
    "targetSeconds": 105,
    "ruleReference": "Coursework Pillar 2: Assumptive Reasoning (Strengthen/Weaken/Assumption)",
    "moduleTier": 1
  }
];
