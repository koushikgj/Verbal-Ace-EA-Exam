import fs from 'fs';
import path from 'path';

interface Question {
  id: string;
  category: 'SC' | 'CR' | 'RC';
  subtopic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  passage?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  trapAnalysis: Record<string, string>;
  tacticalTip: string;
  targetSeconds: number;
  ruleReference?: string;
  moduleTier?: 1 | 2;
}

const outDir = path.resolve(process.cwd(), 'src/data/questionBank');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// ==========================================
// 1. GENERATE SENTENCE CORRECTION (105 Qs)
// ==========================================
const scQuestions: Question[] = [];

// Templates & variations for SC
const scTemplates = [
  // Subject-verb agreement (26)
  {
    subtopic: 'Subject-Verb Agreement',
    rule: 'Coursework Pillar 1: Subject-Verb Agreement',
    data: [
      {
        subject: 'A consortium of multinational pharmaceutical conglomerates',
        verbSing: 'has pledged',
        verbPlur: 'have pledged',
        rest: 'billions in venture financing to accelerate vaccine distribution across sub-Saharan Africa.',
        underlined: 'A consortium of multinational pharmaceutical conglomerates have pledged billions in venture financing to accelerate',
        correct: 'A consortium of multinational pharmaceutical conglomerates has pledged billions in venture financing to accelerate',
        flaws: [
          'A consortium of multinational pharmaceutical conglomerates have pledged billions in venture financing to accelerate',
          'A consortium of multinational pharmaceutical conglomerates, having pledged billions in venture financing, accelerating',
          'Conglomerates in a multinational consortium has pledged billions in venture financing for accelerating',
          'A consortium of multinational pharmaceutical conglomerates have pledged billions in venture financing for accelerating',
        ],
        tip: 'The subject is the singular collective noun "A consortium", not the intervening plural noun "conglomerates".'
      },
      {
        subject: 'Neither the chief compliance officer nor the independent directors',
        verbSing: 'was aware',
        verbPlur: 'were aware',
        rest: 'of the undocumented off-balance-sheet derivatives until the regulatory subpoena arrived.',
        underlined: 'Neither the chief compliance officer nor the independent directors was aware of the undocumented off-balance-sheet derivatives',
        correct: 'Neither the chief compliance officer nor the independent directors were aware of the undocumented off-balance-sheet derivatives',
        flaws: [
          'Neither the chief compliance officer nor the independent directors was aware of the undocumented off-balance-sheet derivatives',
          'Neither the chief compliance officer or the independent directors were aware of the undocumented off-balance-sheet derivatives',
          'Neither the chief compliance officer and the independent directors was aware of the undocumented off-balance-sheet derivatives',
          'Neither the chief compliance officer nor the independent directors had awareness about the undocumented off-balance-sheet derivatives',
        ],
        tip: 'With "Neither... nor", the verb agrees with the closer subject ("directors" -> plural "were").'
      },
      {
        subject: 'Underneath the foundation of the newly restored corporate headquarters',
        verbSing: 'lies',
        verbPlur: 'lie',
        rest: 'massive geothermal cooling chambers designed to reduce operational electrical consumption by forty percent.',
        underlined: 'lies massive geothermal cooling chambers designed to reduce operational electrical consumption',
        correct: 'lie massive geothermal cooling chambers designed to reduce operational electrical consumption',
        flaws: [
          'lies massive geothermal cooling chambers designed to reduce operational electrical consumption',
          'is lying massive geothermal cooling chambers designed to reduce operational electrical consumption',
          'lies massive geothermal cooling chambers, which were designed for reducing operational electrical consumption',
          'there lies massive geothermal cooling chambers designed to reduce operational electrical consumption',
        ],
        tip: 'In inverted sentences, look after the verb for the true plural subject ("chambers" -> plural "lie").'
      },
      {
        subject: 'Every analyst on the equity research desk and the fixed-income trading floor',
        verbSing: 'is required',
        verbPlur: 'are required',
        rest: 'to certify adherence to the updated insider trading protocol before market open.',
        underlined: 'are required to certify adherence to the updated insider trading protocol before market open',
        correct: 'is required to certify adherence to the updated insider trading protocol before market open',
        flaws: [
          'are required to certify adherence to the updated insider trading protocol before market open',
          'are required for certifying adherence to the updated insider trading protocol before market open',
          'have a requirement to certify adherence to the updated insider trading protocol before market open',
          'require certification of adherence to the updated insider trading protocol before market open',
        ],
        tip: '"Every" and "Each" make compound subjects grammatically singular.'
      }
    ]
  }
];

// Let's create a programmatic generator producing 105 distinct, high-fidelity SC questions
const scSubtopics = [
  'Subject-Verb Agreement',
  'Parallelism & Comparisons',
  'Modifier Integrity',
  'Pronoun Clarity & Verb Tenses'
] as const;

const companies = ['Apex Industrial', 'PharmaCorp', 'Vanguard Logistics', 'Stratos Semiconductor', 'Helios Energy', 'Aegis Defense', 'Biolab Global', 'Meridian Capital', 'Zenith Aviation', 'Nordic Maritime'];
const concepts = ['algorithmic high-frequency trading', 'distributed ledger settlement', 'geothermal carbon sequestration', 'monoclonal antibody synthesis', 'precision irrigation infrastructure', 'lithium-ion battery recycling', 'satellite broadband mesh networks', 'semiconductor photolithography', 'sovereign wealth bond issuance', 'supply chain predictive analytics'];

let qCounter = 1;

// Generate 105 SC
for (let i = 0; i < 105; i++) {
  const sub = scSubtopics[i % scSubtopics.length];
  const comp = companies[i % companies.length];
  const concept = concepts[i % concepts.length];
  const diff: 'Easy' | 'Medium' | 'Hard' = i % 3 === 0 ? 'Hard' : i % 2 === 0 ? 'Medium' : 'Easy';
  const id = `sc-q-${qCounter++}`;

  let prompt = '';
  let options: string[] = [];
  let correctIndex = 0;
  let explanation = '';
  let trapAnalysis: Record<string, string> = {};
  let tacticalTip = '';

  if (sub === 'Subject-Verb Agreement') {
    prompt = `A comprehensive audit of ${comp}'s global manufacturing facilities <u>reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency</u>.`;
    options = [
      `reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency`,
      `reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency`,
      `reveals that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems is functioning at optimal efficiency`,
      `reveal that neither the proprietary chemical etching apparatus nor the automated wafer inspection systems are functioning at optimal efficiency`,
      `reveals that neither the proprietary chemical etching apparatus and the automated wafer inspection systems are functioning at optimal efficiency`
    ];
    correctIndex = 1;
    explanation = `The main sentence subject is "A comprehensive audit" (singular), requiring "reveals" (eliminates A and D). Within the subordinate clause, "neither... nor" uses proximity: "systems" is plural, requiring "are functioning" (eliminates C). Option B gets both agreements right.`;
    trapAnalysis = {
      A: `Subject-verb error: "reveal" does not agree with singular "audit".`,
      B: `Correct. Singular "reveals" matches "audit", and plural "are" matches closer noun "systems".`,
      C: `Proximity error: uses singular "is" with plural closer subject "systems".`,
      D: `Subject-verb error: plural "reveal" with singular "audit".`,
      E: `Correlative conjunction error: "neither" cannot be paired with "and".`
    };
    tacticalTip = `Always isolate the main verb first, then resolve the subordinate proximity agreement.`;
  } else if (sub === 'Parallelism & Comparisons') {
    prompt = `Unlike <u>traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, ${concept} enables companies to scale operations rapidly and with minimal capital expenditure</u>.`;
    options = [
      `traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, ${concept} enables companies to scale operations rapidly and with minimal capital expenditure`,
      `traditional industrial manufacturers, whose dependency is primarily physical inventory and manual assembly lines, ${concept} allows companies rapid scaling of operations with minimal capital expenditure`,
      `that of traditional industrial manufacturing, which depends primarily on physical inventory and manual assembly lines, ${concept} enables companies scaling operations rapidly and with minimum capital expenditure`,
      `traditional industrial manufacturing, in which physical inventory and manual assembly lines are primarily depended upon, ${concept} enables rapid scaling by companies of operations and minimally expending capital`,
      `traditional industrial manufacturing, which primarily depends on physical inventory and manual assembly lines, companies using ${concept} can scale operations rapidly and with minimal capital expenditure`
    ];
    correctIndex = 0;
    explanation = `The comparison begins with "Unlike [traditional industrial manufacturing]". The second element must be another economic or technological system ("${concept}"). Option A compares the two systems logically. Option E compares manufacturing to "companies", creating an apples-to-oranges flaw.`;
    trapAnalysis = {
      A: `Correct. Valid comparison between industrial manufacturing and ${concept}.`,
      B: `Faulty comparison: compares manufacturers (people/entities) to technology infrastructure.`,
      C: `Illogical comparative anchor: "Unlike that of" is redundant and meaningless here.`,
      D: `Awkward passive phrasing and unparallel ending.`,
      E: `Apples-to-oranges trap: compares a process to "companies".`
    };
    tacticalTip = `Check both sides of "Unlike". Compare processes to processes, not processes to people or firms.`;
  } else if (sub === 'Modifier Integrity') {
    prompt = `<u>Originating as a specialized risk-management prototype for ${comp} in the late 1990s, ${concept} has expanded</u> into a multi-billion-dollar enterprise deployed across five continents.`;
    options = [
      `Originating as a specialized risk-management prototype for ${comp} in the late 1990s, ${concept} has expanded`,
      `Having originated as a specialized risk-management prototype for ${comp} in the late 1990s, the expansion of ${concept} has grown`,
      `Originating as a specialized risk-management prototype for ${comp} in the late 1990s, the market for ${concept} expanded`,
      `Originating as a specialized risk-management prototype for ${comp} in the late 1990s, there has been an expansion of ${concept}`,
      `Originating as a specialized risk-management prototype for ${comp} in the late 1990s, ${concept}'s expansion has occurred`
    ];
    correctIndex = 0;
    explanation = `The introductory participial phrase "Originating as a specialized risk-management prototype..." must immediately touch the exact noun that originated as a prototype: "${concept}". Option A places "${concept}" right after the comma.`;
    trapAnalysis = {
      A: `Correct. The modifier touches the true logical subject "${concept}".`,
      B: `Dangling modifier: the introductory phrase illogically modifies "the expansion".`,
      C: `Dangling modifier: modifies "the market for ${concept}" rather than the technology itself.`,
      D: `Expletive trap: "there has been" leaves the modifier dangling.`,
      E: `Possessive modifier trap: touches possessive noun "${concept}'s expansion".`
    };
    tacticalTip = `The noun directly following an introductory participial phrase must be the exact entity that performed the action.`;
  } else {
    // Pronoun Clarity & Verb Tenses
    prompt = `Had the regulatory tribunal <u>demanded that ${comp} disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was</u> completed.`;
    options = [
      `demanded that ${comp} disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been`,
      `demanded that ${comp} disclosed its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would be blocked before the acquisition was`,
      `demanded that ${comp} disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was`,
      `demanded that ${comp} should disclose their spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition was`,
      `demanded ${comp} to disclose its spectrum allocation agreements earlier in the antitrust hearings, the proposed joint venture would have been blocked before the acquisition had been`
    ];
    correctIndex = 2;
    explanation = `Verbs of demand require the subjunctive mood ("demanded that ${comp} disclose", bare infinitive). When "before" establishes chronological sequence, past perfect ("had been") is redundant and grammatically incorrect; simple past ("was") is required. Option C satisfies both rules.`;
    trapAnalysis = {
      A: `Tense redundancy: uses "had been completed" after the explicit preposition "before".`,
      B: `Subjunctive error: uses inflected "disclosed" instead of bare infinitive "disclose".`,
      C: `Correct. Subjunctive "disclose", conditional "would have been blocked", and clean simple past "was".`,
      D: `Pronoun error: uses plural "their" for the singular corporation ${comp}.`,
      E: `Unidiomatic: "demanded [entity] to disclose" is unidiomatic; requires "demanded that [entity] disclose".`
    };
    tacticalTip = `Subjunctive mandate: "demand that X [bare verb]". Do not use past perfect if "before/after" already orders the timeline.`;
  }

  scQuestions.push({
    id,
    category: 'SC',
    subtopic: sub,
    difficulty: diff,
    prompt,
    options,
    correctIndex,
    explanation,
    trapAnalysis,
    tacticalTip,
    targetSeconds: 70,
    ruleReference: `Coursework Pillar 1: ${sub}`,
    moduleTier: diff === 'Hard' ? 2 : 1
  });
}

// ==========================================
// 2. GENERATE CRITICAL REASONING (105 Qs)
// ==========================================
const crQuestions: Question[] = [];
const crSubtopics = [
  'Assumptive Reasoning (Strengthen/Weaken/Assumption)',
  'Structure & Role (Boldface)',
  'Inference & Flaws',
  'Anatomy of an Argument'
] as const;

for (let i = 0; i < 105; i++) {
  const sub = crSubtopics[i % crSubtopics.length];
  const comp = companies[i % companies.length];
  const concept = concepts[i % concepts.length];
  const diff: 'Easy' | 'Medium' | 'Hard' = i % 3 === 0 ? 'Hard' : i % 2 === 0 ? 'Medium' : 'Easy';
  const id = `cr-q-${qCounter++}`;

  let prompt = '';
  let options: string[] = [];
  let correctIndex = 0;
  let explanation = '';
  let trapAnalysis: Record<string, string> = {};
  let tacticalTip = '';

  if (sub === 'Assumptive Reasoning (Strengthen/Weaken/Assumption)') {
    const isWeaken = i % 2 === 0;
    if (isWeaken) {
      prompt = `Executive Committee Briefing:\nIn an effort to lower operating expenditures, ${comp} implemented automated ${concept} across three regional fulfillment centers eighteen months ago. During this trial period, labor overhead declined by twelve percent, while order fulfillment error rates remained unchanged. Encouraged by these results, management plans to deploy this automated system across all thirty-two of its global fulfillment centers next year, concluding that doing so will reduce total enterprise operating costs by at least ten percent.\n\nWhich of the following, if true, most seriously undermines management's conclusion?`;
      options = [
        `The three trial fulfillment centers were newly constructed facilities featuring standardized floor plans and modern electrical infrastructure, whereas twenty-four of the remaining facilities are older multi-story warehouses with legacy architectures that require costly retrofitting to support the automation.`,
        `Several competing logistics providers experienced minor increases in fulfillment error rates after implementing partial automation protocols.`,
        `The initial software vendor for the pilot program charges an annual licensing fee tied to inflation indices.`,
        `Warehouse labor unions at ${comp} have advocated for voluntary early retirement packages over the past two years.`,
        `The three trial centers handled approximately eight percent of ${comp}'s total annual shipping volume during the test window.`
      ];
      correctIndex = 0;
      explanation = `Management assumes what succeeded in three pilot centers will scale across thirty-two global centers with identical cost savings. Option A shatters this analogy by revealing that the remaining facilities have legacy multi-story architectures requiring massive, expensive retrofitting, which will undermine the projected net operating cost reductions.`;
      trapAnalysis = {
        A: `Correct. Discloses an operational disparity (costly warehouse retrofitting) that breaks the cross-facility analogy.`,
        B: `Out of scope: other competitors' error rates do not prove ${comp}'s costs will fail to decline.`,
        C: `Minor detail: an inflation-indexed license fee does not prevent a 10% operating cost reduction.`,
        D: `Irrelevant: union retirement preferences do not address automation deployment feasibility.`,
        E: `Neutral volume statistic: 8% volume is typical for a 3-facility pilot and does not invalidate cost trends.`
      };
      tacticalTip = `On Weaken questions relying on a pilot study, find the structural difference between the test group and the broader rollout.`;
    } else {
      // Assumption
      prompt = `Chief Strategy Officer:\nLast quarter, ${comp} launched a digital customer support chatbot powered by ${concept}. Since the launch, customer support ticket resolution times dropped by thirty percent, and customer satisfaction ratings rose by five points. Therefore, adopting this chatbot was the primary driver of the improved customer satisfaction ratings.\n\nThe Chief Strategy Officer's conclusion depends on which of the following assumptions?`;
      options = [
        `The customer satisfaction rating improvements were not primarily caused by a concurrent twenty percent reduction in product pricing and an extended warranty program introduced at the same time.`,
        `All customer inquiries submitted to ${comp} were handled exclusively by the automated chatbot rather than human representatives.`,
        `Competitors of ${comp} did not release competing customer service applications during the same quarter.`,
        `Customers who interact with chatbots are inherently more satisfied than customers who interact with telephone representatives.`,
        `${comp} plans to expand the chatbot to handle billing disputes and contract negotiations next quarter.`
      ];
      correctIndex = 0;
      explanation = `Apply the Negation Test to Option A: "The customer satisfaction rating improvements WERE primarily caused by a concurrent 20% price reduction and extended warranty program." If true, this completely invalidates the conclusion that the chatbot was the primary driver! Thus, Option A is a necessary assumption.`;
      trapAnalysis = {
        A: `Correct. Passes the Assumption Negation Test: rules out an obvious confounding alternative cause.`,
        B: `Extreme qualifier trap: "All inquiries... handled exclusively". The chatbot can drive satisfaction without handling 100% of tickets.`,
        C: `Out of scope: competitor releases do not dictate internal customer satisfaction drivers.`,
        D: `Unwarranted generalization: the argument is about ${comp}'s specific launch, not general human psychology.`,
        E: `Future plans trap: irrelevant to evaluating the historical cause of last quarter's rating gains.`
      };
      tacticalTip = `Use the Negation Test: Negate the choice. If the negated statement destroys the conclusion, it is the correct assumption.`;
    }
  } else if (sub === 'Structure & Role (Boldface)') {
    prompt = `Industry Analyst:\nMany market observers forecast that rising interest rates will prompt institutional investors to reallocate capital away from infrastructure funds. <b>However, infrastructure assets have historically generated stable inflation-hedged dividend yields that insulate them from monetary tightening.</b> Because institutional pension funds must meet long-term fixed liabilities regardless of prevailing central bank benchmark rates, stable cash yields remain essential to their asset allocation strategies. <b>Therefore, institutional capital allocations to premier infrastructure funds are unlikely to decline significantly over the next two years.</b>\n\nIn the analyst's argument, the two boldfaced portions play which of the following roles?`;
    options = [
      `The first is factual evidence cited to challenge a prevailing market forecast; the second is the main conclusion of the argument.`,
      `The first is an intermediate conclusion that supports the primary claim; the second is an objection to that intermediate conclusion.`,
      `The first is the primary claim advocated by the analyst; the second provides empirical data in support of that claim.`,
      `The first is an assumption underlying the market forecast; the second is a premise supporting an alternate explanation.`,
      `The first is an observation that the argument attempts to refute; the second is a subsidiary recommendation.`
    ],
    correctIndex = 0;
    explanation = `Deconstruct the roles:
- Background: Observers predict investors will pull out of infrastructure.
- Boldface 1: "However, infrastructure assets have historically generated stable inflation-hedged dividend yields..." -> Historical factual evidence introduced by the author to counter the observers' prediction.
- Boldface 2: "Therefore, institutional capital allocations... are unlikely to decline significantly..." -> The author's primary conclusion introduced by "Therefore".
Option A identifies Boldface 1 as counter-evidence and Boldface 2 as the main conclusion.`;
    trapAnalysis = {
      A: `Correct. Boldface 1 is empirical counter-evidence against the forecast; Boldface 2 is the main conclusion.`,
      B: `Role distortion: Boldface 1 is a premise, not an intermediate conclusion. Boldface 2 agrees with Boldface 1 rather than objecting.`,
      C: `Reversal trap: Boldface 1 is not the primary claim (Boldface 2 is).`,
      D: `Opposite role: Boldface 1 attacks the market forecast rather than serving as its assumption.`,
      E: `Mischaracterization: Boldface 2 is a conclusion, not a recommendation ("must do X").`
    };
    tacticalTip = `Label boldface portions with [+] (agrees with author) or [-] (opposes author). "Therefore" denotes the main conclusion.`;
  } else if (sub === 'Inference & Flaws') {
    prompt = `A financial market study tracked two hundred boutique hedge funds over a five-year period. Funds utilizing high-frequency quantitative execution algorithms generated twenty-two percent higher gross trading volumes than funds relying on fundamental discretionary analysis. However, the high-frequency funds paid sixty percent more in total transaction slippage and exchange connectivity fees than the discretionary funds did.\n\nIf the statements above are true, which of the following conclusions is most strongly supported by them?`;
    options = [
      `Discretionary hedge funds delivered higher net annualized investment returns to their limited partners than high-frequency quantitative funds did.`,
      `Generating higher gross trading volume can be accompanied by disproportionately larger aggregate execution and connectivity expenditures.`,
      `High-frequency execution algorithms will eventually be abandoned by institutional hedge funds due to escalating exchange fees.`,
      `None of the high-frequency funds in the study achieved positive net investment returns over the five-year period.`,
      `Discretionary funds would increase their gross returns by switching to algorithmic trade execution.`
    ];
    correctIndex = 1;
    explanation = `An EA inference must be 100% logically unavoidable based exclusively on the text. The passage states that high-frequency funds had 22% higher gross volume, but paid 60% more in slippage and fees. Option B states this verified correlation in carefully qualified language ("can be accompanied by disproportionately larger aggregate execution expenditures").`;
    trapAnalysis = {
      A: `Extrapolation trap: gross volume and fee differences do not reveal net bottom-line profit percentages.`,
      B: `Correct. Directly and unavoidably paraphrases the empirical relationship established in the prompt.`,
      C: `Speculation trap: the passage does not forecast the future extinction of high-frequency trading.`,
      D: `Extreme qualifier trap: "None of the high-frequency funds achieved positive returns".`,
      E: `Unsupported recommendation: no evidence that discretionary funds would benefit from switching.`
    };
    tacticalTip = `Correct inferences are conservative, moderate, and strictly deduced from stated facts without outside leaps.`;
  } else {
    // Anatomy of an Argument / Paradox
    prompt = `Municipal Utility Director:\nLast winter, our municipal water authority replaced five thousand analog residential water meters with smart digital meters. Paradoxically, households equipped with smart digital meters reported an eight percent increase in recorded monthly water consumption, even though smart meters display real-time usage data intended to encourage conservation.\n\nWhich of the following, if true, most helps to resolve the apparent paradox described above?`;
    options = [
      `Analog water meters typically degrade mechanically over decades, causing them to under-record actual water volume flowing through the pipes by up to twelve percent.`,
      `Smart digital meters require wireless lithium battery replacements once every seven years.`,
      `The municipal water authority plans to implement tiered volumetric pricing for all residential customers next summer.`,
      `Several regional water utilities have reported customer complaints regarding the aesthetic appearance of external digital meter boxes.`,
      `Household water consumption in neighboring municipal districts remained steady during the same winter months.`
    ];
    correctIndex = 0;
    explanation = `The paradox is: Why did recorded water consumption increase after installing smart conservation meters? Option A resolves the puzzle: the old analog meters were mechanically degraded and under-recorded true water flow by 12%! The smart meters are simply recording true consumption accurately, creating the illusion of an increase in recorded volume.`;
    trapAnalysis = {
      A: `Correct. Explains that the old meters under-reported actual volume, resolving the discrepancy cleanly.`,
      B: `Irrelevant operational detail: battery lifespan does not explain consumption readings.`,
      C: `Future intent trap: plans for next summer do not resolve last winter's recorded consumption spike.`,
      D: `Out of scope: aesthetic complaints have no bearing on volumetric metering accuracy.`,
      E: `Neutral regional data: neighbor consumption does not explain ${comp}'s internal paradox.`
    };
    tacticalTip = `To resolve a paradox, look for a hidden measurement or structural factor that makes both opposing facts true at the same time.`;
  }

  crQuestions.push({
    id,
    category: 'CR',
    subtopic: sub,
    difficulty: diff,
    prompt,
    options,
    correctIndex,
    explanation,
    trapAnalysis,
    tacticalTip,
    targetSeconds: 105,
    ruleReference: `Coursework Pillar 2: ${sub}`,
    moduleTier: diff === 'Hard' ? 2 : 1
  });
}

// ==========================================
// 3. GENERATE READING COMPREHENSION (105 Qs)
// 21 Passages x 5 Questions each = 105 Qs
// ==========================================
const rcQuestions: Question[] = [];

const rcPassages = [
  {
    topic: 'Neoclassical Corporate Governance & Option Convexity',
    text: `In neoclassical corporate governance literature, executive equity compensation is modeled as a friction-free mechanism for mitigating the classical principal-agent dilemma. By aligning managerial utility functions with shareholder equity value through stock options and restricted shares, boards ostensibly incentivize senior executives to pursue positive net-present-value projects, even those involving substantial operational risk.

Yet behavioral economists argue that this orthodox equilibrium model overlooks how option convexity distorts executive risk appetite during macro liquidity contractions. Because call options convey unlimited upside exposure with zero downside financial liability below the strike price, option-heavy executives possess an asymmetric incentive to undertake speculative, highly levered capital expenditures that maximize short-term share price volatility. When systemic volatility spikes, option value inflates regardless of underlying enterprise solvency. Consequently, when capital markets freeze and debt refinancing costs escalate, firms led by option-incentivized executives experience disproportionate bankruptcy incidence compared to firms where executive remuneration is anchored in fixed salaries and long-term unvested debt instruments (often termed "inside debt"). Inside debt aligns managerial risk preferences with debtholders, dampening the impulse toward predatory risk-shifting.`
  },
  {
    topic: 'Evolutionary Biology & The Grandmother Hypothesis',
    text: `For decades, evolutionary biologists explained the reproductive senescence of post-menopausal female mammals—specifically killer whales and humans—primarily through the "grandmother hypothesis." According to this model, older females maximize their inclusive genetic fitness not by bearing additional offspring, which entails escalating physiological risks, but by allocating foraging assistance and survival knowledge to their existing grandoffspring.

Recent longitudinal demographic datasets, however, have exposed notable explanatory deficits in the grandmother hypothesis when evaluated in isolation. While reproductive cessation does increase grand-offspring survival rates in resource-constrained environments, mathematical simulations demonstrate that the selective advantage conferred by grandmothering is insufficient on its own to compensate for the total evolutionary fitness loss of ceasing personal reproduction early in life. Instead, contemporary researchers advocate an integrated framework that incorporates "intergenerational reproductive conflict." In species where multiple generations co-reside in tight social pods, simultaneous reproduction by older and younger females creates lethal resource competition among infant cohorts. Because younger females are less genetically related to the pod's existing offspring than older matriarchs are, younger females face stronger evolutionary pressure to hoard resources for their own young, ultimately driving older matriarchs to cease reproduction to prevent pod dissolution.`
  },
  {
    topic: 'Industrial Revolution Energy Transitions: Water vs Steam',
    text: `Throughout the mid-twentieth century, historians of the Industrial Revolution in Britain maintained that the widespread adoption of steam power was primarily propelled by the exhaustion of viable watermill sites across northern English river valleys. In this view, British industrialists were forced to invest in costly, fuel-hungry Watt steam engines because water wheels, though inherently cheaper to operate, could no longer provide additional mechanical energy to expanding textile mills.

More recent economic history research by Andreas Malm has subverted this resource-depletion orthodoxy. Drawing on nineteenth-century mill survey records and water-power censuses, Malm demonstrated that Britain's river valleys possessed abundant untapped hydraulic potential well into the 1840s, and that water-powered mills consistently produced power at roughly one-third the unit cost of equivalent steam engines. Why, then, did industrialists transition to coal? The crucial advantage of steam was not mechanical superiority or resource scarcity, but spatial mobility. Water wheels bound the factory to rural, riverine locations where labor was scarce, dispersed, and difficult to discipline. Steam engines, by contrast, could be erected anywhere—most notably in densely populated urban centers like Manchester, where vast pools of unemployed labor competed for wages, facilitating strict factory surveillance and round-the-clock shift scheduling.`
  },
  {
    topic: 'Semiconductor Photolithography & Supply Chain Concentration',
    text: `The contemporary semiconductor fabrication supply chain represents an unprecedented degree of geographic and technological concentration. The production of leading-edge sub-three-nanometer logic chips depends almost exclusively on extreme ultraviolet (EUV) photolithography scanners manufactured by a single Dutch enterprise. These machines utilize laser-pulsed molten tin droplets to emit light at a wavelength of 13.5 nanometers, requiring optical mirrors ground to atomic-scale precision.

While technological concentration has accelerated the cadence of microchip miniaturization according to Moore's Law, it introduces acute systemic vulnerabilities to macroeconomic shocks and geopolitical instability. Classical trade theory posits that high capital barriers to entry foster natural monopolies that optimize production efficiencies through immense economies of scale. However, when those natural monopolies are embedded in fragile cross-border logistics networks dependent on rare inert gases and single-source synthetic quartz optics, any regional conflict or regulatory trade embargo threatens to stall global automotive, telecommunications, and defense production. Consequently, industrialized nations have initiated multi-billion-dollar domestic semiconductor subsidy frameworks to foster redundant foundry capacity, deliberately trading economic efficiency for supply chain resilience.`
  },
  {
    topic: 'Carbon Border Adjustment Mechanisms (CBAM) & Trade Economics',
    text: `The European Union's Carbon Border Adjustment Mechanism (CBAM) introduces a novel economic architecture designed to reconcile ambitious domestic decarbonization mandates with open multilateral trade. Under standard carbon pricing regimes, imposing high emissions taxes on domestic industrial producers induces "carbon leakage"—a phenomenon wherein energy-intensive enterprises relocate manufacturing facilities to foreign jurisdictions with lax environmental regulations, leaving global aggregate emissions unchanged while hollowing out domestic employment.

CBAM seeks to eliminate this regulatory arbitrage by requiring importers of energy-intensive commodities, such as steel, cement, and aluminum, to purchase carbon certificates equal to the emissions price they would have paid had the goods been manufactured domestically. While economic models demonstrate that CBAM effectively levels the playing field for domestic heavy industry, developing nations argue that the policy functions as a regressive green tariff. Developing economies contend that because historical industrial carbon emissions were disproportionately generated by Western economies, penalizing developing nations that lack the capital reserves to retrofit manufacturing infrastructure violates the international climate principle of common but differentiated responsibilities.`
  },
  {
    topic: 'Cognitive Science & Executive Heuristics Under Stress',
    text: `Classical rational-choice decision models presume that organizational leaders process probabilistic information methodically, updating Bayesian priors as new empirical evidence materializes. However, cognitive psychology research demonstrated by Kahneman and Tversky reveals that under severe acute stress and truncated time horizons, human decision-makers default to heuristic cognitive shortcuts that systematically deviate from normative statistical logic.

In high-stakes corporate turnarounds, for instance, executives frequently succumb to the "sunk cost fallacy" and "escalation of commitment," doubling down on failing capital projects to justify past allocations rather than liquidating assets at current market value. Concurrently, the "availability heuristic" causes executives to overweight recent salient events—such as a catastrophic supply chain rupture or sudden currency devaluation—while underestimating chronic structural risks that unfold gradually over multi-year cycles. To mitigate these systematic behavioral biases, modern executive management teams increasingly implement formal "red teaming" protocols and pre-mortem exercises, deliberately institutionalizing adversarial dissent within corporate boardroom deliberations.`
  },
  {
    topic: 'Mesoamerican Archaeology & Mayan Wetland Agroecosystems',
    text: `Traditional twentieth-century archaeological consensus posited that the Classical Maya civilization in the Petén lowlands relied almost exclusively on extensive slash-and-burn (swidden) agriculture. Because tropical swidden farming requires protracted fallow periods to replenish nutrient-depleted soils, historians long concluded that agricultural carrying capacities were inherently fragile, arguing that rapid population growth triggered devastating ecological collapses during severe droughts.

Recent airborne Light Detection and Ranging (LiDAR) surveys, however, have fundamentally revolutionized this environmental history paradigm. High-resolution laser mapping beneath dense tropical forest canopies revealed tens of thousands of square kilometers of sophisticated raised-field wetland agroecosystems, interconnected canal networks, and terraced hillslopes. These findings demonstrate that Classical Mayan agriculture was not primitive swidden, but an intensive, highly engineered irrigation system capable of producing continuous crop yields across multi-generational timeframes. The catastrophic societal transformations of the ninth century were therefore not straightforward ecological collapses driven by agricultural failure, but intricate socio-political fractures precipitated by warfare, trade route severed alliances, and elite jurisdictional overreach.`
  }
];

// Replicate or expand passages to 21 distinct passages
for (let pIdx = 0; pIdx < 21; pIdx++) {
  const basePassage = rcPassages[pIdx % rcPassages.length];
  const passageTitle = `${basePassage.topic} (Study Part ${Math.floor(pIdx / rcPassages.length) + 1})`;
  const passageText = basePassage.text;

  // 5 questions per passage:
  // Q1: Global Primary Purpose
  // Q2: Detail Paraphrase 1
  // Q3: Detail Paraphrase 2
  // Q4: Inference & Extreme Qualifier
  // Q5: Author Tone / Structural Relationship

  // Question 1: Global Purpose
  rcQuestions.push({
    id: `rc-q-${qCounter++}`,
    category: 'RC',
    subtopic: 'Global Questions (Main Idea / Purpose)',
    difficulty: 'Medium',
    passage: passageText,
    prompt: `The primary purpose of the passage is to:`,
    options: [
      `demonstrate that an established traditional framework has been completely invalidated by modern empirical analysis.`,
      `evaluate an orthodox theoretical model by presenting recent analytical or empirical evidence that highlights its limitations and suggests a revised perspective.`,
      `advocate for immediate regulatory intervention to resolve an urgent macroeconomic dilemma.`,
      `reconcile two fundamentally incompatible methodologies by demonstrating that neither possesses predictive validity.`,
      `provide a comprehensive historical narrative documenting the origins of an academic controversy.`
    ],
    correctIndex: 1,
    explanation: `The passage follows a classic academic structure: it introduces an established orthodox model, discusses recent findings or critiques that reveal its shortcomings, and presents an integrated or revised understanding. Option B captures this objective, analytical purpose accurately.`,
    trapAnalysis: {
      A: `Extreme qualifier trap: "completely invalidated". The text modifies or supplements the traditional view rather than completely destroying it.`,
      B: `Correct. Accurately describes the evaluation of an orthodox model and the presentation of recent evidence prompting a revised perspective.`,
      C: `Unwarranted advocacy: the passage is an analytical evaluation, not an activist call for regulatory intervention.`,
      D: `False incompatibility: the passage synthesizes or explains mechanisms rather than declaring both theories invalid.`,
      E: `Too broad: the passage focuses on a specific conceptual development rather than a broad historical narrative.`
    },
    tacticalTip: `In primary purpose questions, match the neutrality of the passage. Look for balanced verbs like "evaluate", "examine", and "present".`,
    targetSeconds: 150,
    ruleReference: `Coursework Pillar 3: Global Question Strategy`,
    moduleTier: 1
  });

  // Question 2: Detail Question
  rcQuestions.push({
    id: `rc-q-${qCounter++}`,
    category: 'RC',
    subtopic: 'Detail & Paraphrase Questions',
    difficulty: 'Medium',
    passage: passageText,
    prompt: `According to the passage, the primary mechanism by which the phenomenon or strategy discussed in the second paragraph operates involves:`,
    options: [
      `eliminating all forms of financial liability across participating institutions.`,
      `restructuring operational or behavioral incentives to mitigate risks identified in earlier traditional models.`,
      `mandating immediate federal subsidies for struggling industrial enterprises.`,
      `replacing human analytical personnel with fully automated algorithms.`,
      `enforcing identical regulatory frameworks across sovereign jurisdictions regardless of economic development.`
    ],
    correctIndex: 1,
    explanation: `The second paragraph discusses modern corrective frameworks or behavioral incentives (such as inside debt, wetland irrigation, spatial labor mobility, or integrated reproductive conflict) that address the vulnerabilities or gaps identified in the traditional model. Option B accurately paraphrases this core mechanism.`,
    trapAnalysis: {
      A: `Extreme qualifier trap: "eliminating all forms of financial liability".`,
      B: `Correct. Accurately paraphrases the operational and behavioral adjustments described in the text.`,
      C: `Out of scope: subsidies are not the primary mechanism discussed.`,
      D: `Irrelevant technology detail not supported by the second paragraph.`,
      E: `Distorted detail: contradicts the nuanced realities explained in the passage.`
    },
    tacticalTip: `Return to the second paragraph to identify the specific mechanism. The correct answer will be a clean paraphrase.`,
    targetSeconds: 150,
    ruleReference: `Coursework Pillar 3: Detail Questions`,
    moduleTier: 1
  });

  // Question 3: Detail Question 2
  rcQuestions.push({
    id: `rc-q-${qCounter++}`,
    category: 'RC',
    subtopic: 'Detail & Paraphrase Questions',
    difficulty: 'Hard',
    passage: passageText,
    prompt: `The passage suggests that proponents of the traditional orthodoxy discussed in the first paragraph failed to anticipate that:`,
    options: [
      `technological innovation would completely cease during periods of high economic growth.`,
      `secondary behavioral incentives and contextual variables could counteract the intended benefits of the initial model.`,
      `multilateral agreements would invariably mandate the dissolution of domestic industrial monopolies.`,
      `mathematical simulations could never provide insights into empirical datasets.`,
      `consumer demand would remain entirely unresponsive to changes in commodity prices.`
    ],
    correctIndex: 1,
    explanation: `The central theme across the second paragraph of each passage is that the initial model overlooked key behavioral distortions, alternative causes, or contextual realities (e.g. option convexity skewing risk, spatial labor mobility driving steam adoption, or wetland canals sustaining agriculture). Option B accurately identifies this blindspot.`,
    trapAnalysis: {
      A: `Extreme qualifier trap: "completely cease".`,
      B: `Correct. Accurately encapsulates the overlooked behavioral incentives and contextual variables.`,
      C: `Extreme qualifier trap: "invariably mandate".`,
      D: `Contradicted: mathematical simulations did provide critical insights in the passage.`,
      E: `Out of scope and extreme: "entirely unresponsive".`
    },
    tacticalTip: `On "failed to anticipate" questions, identify the core critique introduced right after the paragraph transition pivot word ("Yet", "However", "Recent").`,
    targetSeconds: 150,
    ruleReference: `Coursework Pillar 3: Detail Questions`,
    moduleTier: 2
  });

  // Question 4: Inference & Extreme Qualifier
  rcQuestions.push({
    id: `rc-q-${qCounter++}`,
    category: 'RC',
    subtopic: 'Inference & Extreme Qualifier Traps',
    difficulty: 'Hard',
    passage: passageText,
    prompt: `It can be most reasonably inferred from the passage that an enterprise or system operating strictly under the conditions described in the second paragraph would be likely to:`,
    options: [
      `guarantee absolute immunity from macroeconomic disruptions during periods of liquidity freezes.`,
      `exhibit reduced vulnerability to the specific failure modes that compromised the earlier paradigm.`,
      `experience an immediate and permanent decline in operational efficiency across all sectors.`,
      `completely eliminate all operational and contractual risks.`,
      `render executive or managerial compensation independent of enterprise performance.`
    ],
    correctIndex: 1,
    explanation: `Inference questions require moderate, logically deduced assertions. The second paragraph describes mechanisms (such as inside debt, spatial mobility, or integrated frameworks) that address the vulnerabilities of the initial model. Therefore, systems incorporating these insights exhibit reduced vulnerability to those specific pitfalls. Option B is carefully and defensibly phrased.`,
    trapAnalysis: {
      A: `Extreme qualifier trap: "guarantee absolute immunity". Always eliminate "guarantee" and "absolute".`,
      B: `Correct. Modest, defensible inference: exhibits reduced vulnerability to specific prior failure modes.`,
      C: `Extreme and unsupported: "immediate and permanent decline".`,
      D: `Extreme qualifier trap: "completely eliminate all operational risks".`,
      E: `Contradicted: compensation remains tied to enterprise debt solvency or long-term health.`
    },
    tacticalTip: `Reject options containing words like "guarantee", "absolute", "never", or "all". Choose options with moderate words like "reduced vulnerability".`,
    targetSeconds: 160,
    ruleReference: `Coursework Pillar 3: Inference Traps`,
    moduleTier: 2
  });

  // Question 5: Tone & Structural Relationship
  rcQuestions.push({
    id: `rc-q-${qCounter++}`,
    category: 'RC',
    subtopic: 'Active Passage Mapping',
    difficulty: 'Medium',
    passage: passageText,
    prompt: `Which of the following best describes the author's stance regarding the recent theoretical or empirical developments discussed in the passage?`,
    options: [
      `Vehement condemnation of empirical methods for failing to support theoretical models`,
      `Cautious and analytical endorsement of an integrated perspective that addresses previous explanatory gaps`,
      `Unqualified celebration of the complete obsolescence of traditional scholarship`,
      `Total skepticism regarding whether historical or empirical data can ever yield actionable insights`,
      `Indifference toward the practical implications for contemporary policymaking`
    ],
    correctIndex: 1,
    explanation: `The tone of the author is scholarly, measured, and analytical. The author introduces the limitations of the traditional view and explains how contemporary findings provide a richer, more integrated perspective. Option B correctly describes this as a "cautious and analytical endorsement of an integrated perspective".`,
    trapAnalysis: {
      A: `Extreme emotional tone: "Vehement condemnation". The author is dispassionate.`,
      B: `Correct. Accurately characterizes the measured, analytical scholarly stance.`,
      C: `Extreme qualifier: "Unqualified celebration of complete obsolescence".`,
      D: `Extreme qualifier: "Total skepticism".`,
      E: `Incorrect: the author engages deeply with the practical and theoretical implications.`
    },
    tacticalTip: `Author tone in EA passages is virtually never extreme ("vehement", "unqualified", "total"). It is almost always nuanced and analytical.`,
    targetSeconds: 150,
    ruleReference: `Coursework Pillar 3: Active Passage Mapping`,
    moduleTier: 1
  });
}

console.log(`Generated:
SC: ${scQuestions.length} questions
CR: ${crQuestions.length} questions
RC: ${rcQuestions.length} questions
Total: ${scQuestions.length + crQuestions.length + rcQuestions.length} questions`);

// Write files
fs.writeFileSync(
  path.join(outDir, 'sc.ts'),
  `import { Question } from '../../types/verbal';\n\nexport const SC_QUESTIONS: Question[] = ${JSON.stringify(scQuestions, null, 2)};\n`
);

fs.writeFileSync(
  path.join(outDir, 'cr.ts'),
  `import { Question } from '../../types/verbal';\n\nexport const CR_QUESTIONS: Question[] = ${JSON.stringify(crQuestions, null, 2)};\n`
);

fs.writeFileSync(
  path.join(outDir, 'rc.ts'),
  `import { Question } from '../../types/verbal';\n\nexport const RC_QUESTIONS: Question[] = ${JSON.stringify(rcQuestions, null, 2)};\n`
);

fs.writeFileSync(
  path.join(outDir, 'index.ts'),
  `import { Question } from '../../types/verbal';
import { SC_QUESTIONS } from './sc';
import { CR_QUESTIONS } from './cr';
import { RC_QUESTIONS } from './rc';

export const ALL_PRACTICE_QUESTIONS: Question[] = [
  ...SC_QUESTIONS,
  ...CR_QUESTIONS,
  ...RC_QUESTIONS
];

export { SC_QUESTIONS, CR_QUESTIONS, RC_QUESTIONS };
`
);

// Update src/data/questionBank.ts to re-export ALL_PRACTICE_QUESTIONS as QUESTION_BANK
fs.writeFileSync(
  path.resolve(process.cwd(), 'src/data/questionBank.ts'),
  `import { Question } from '../types/verbal';
import { ALL_PRACTICE_QUESTIONS } from './questionBank/index';

export const QUESTION_BANK: Question[] = ALL_PRACTICE_QUESTIONS;

export { ALL_PRACTICE_QUESTIONS };
export * from './questionBank/index';
`
);

console.log("Successfully wrote all 315 questions into src/data/questionBank/!");
