import { QuestionRecord } from "../types/content";

const EXAM_META = {
  qpCode: "24900052",
  examLabel: "MGU-UGP (Honours) Regular Examination · Nov 2024",
  courseCode: "MG1DSCBST100"
};

export const PAST_QUESTIONS: QuestionRecord[] = [
  {
    id: "q-24900052-01",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 1", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [1],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-nature-scope",
    stem: "According to Philip Kotler, marketing management involves which of the following processes?",
    options: [
      { id: "opt1", text: "Manufacturing and distribution only" },
      { id: "opt2", text: "Planning, pricing, promotion, and distribution" },
      { id: "opt3", text: "Only pricing and promotion" },
      { id: "opt4", text: "Customer service management" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Kotler defines marketing management as analysis, planning, implementation, and control of programmes built around coordinating product, price, promotion, and place (distribution).",
    explanationMl:
      "കോട്‌ലറുടെ നിർവചനം അനുസരിച്ച് പ്രൊഡക്റ്റ്, പ്രൈസ് (വിലനിർണ്ണയം), പ്രൊമോഷൻ, പ്ലേസ് (വിതരണം) എന്നിവയുടെ ആസൂത്രണവും ഏകോപനവുമാണ് മാർക്കറ്റിംഗ് മാനേജ്‌മെന്റ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 1, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 10, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt3", c: "opt2", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-02",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 8", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "K",
    courseOutcomes: [2],
    questionType: "direct",
    difficulty: "Foundational",
    moduleId: "mod-1",
    relatedTopicId: "m1-environment-plan",
    stem: "What are micro environmental factors?",
    options: [
      { id: "opt1", text: "Factors that are only related to external market trends" },
      { id: "opt2", text: "Factors that directly impact the marketing operations of a firm" },
      { id: "opt3", text: "Global factors affecting all businesses" },
      { id: "opt4", text: "Historical factors that influence market changes" }
    ],
    correctOptionId: "opt2",
    explanation:
      "As noted in Module 1 (p. 8), the micro (task) environment comprises external forces directly related to a specific firm—suppliers, intermediaries, partners, customers, competitors, and publics.",
    explanationMl:
      "ഒരു സ്ഥാപനത്തിന്റെ മാർക്കറ്റിംഗ് പ്രവർത്തനങ്ങളെ നേരിട്ട് സ്വാധീനിക്കുന്ന വിതരണക്കാർ, ഇടനിലക്കാർ, ഉപഭോക്താക്കൾ, എതിരാളികൾ തുടങ്ങിയ ഘടകങ്ങളാണ് മൈക്രോ പരിസ്ഥിതി.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 2, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 8, part: "A", marks: 1, optionMap: { a: "opt2", b: "opt1", c: "opt3", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-03",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "K",
    courseOutcomes: [2, 6],
    questionType: "direct",
    difficulty: "Foundational",
    moduleId: "mod-1",
    relatedTopicId: "m1-nature-scope",
    stem: "Who is considered the father of modern marketing?",
    options: [
      { id: "opt1", text: "Philip Kotler" },
      { id: "opt2", text: "Peter Drucker" },
      { id: "opt3", text: "David Ogilvy" },
      { id: "opt4", text: "Seth Godin" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Philip Kotler is universally recognized as the father of modern marketing for systematizing marketing management, the 4 Ps, STP, and societal marketing.",
    explanationMl:
      "ആധുനിക മാർക്കറ്റിംഗിന്റെ പിതാവായി ഫിലിപ്പ് കോട്‌ലറെയാണ് കണക്കാക്കുന്നത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 3, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 4, part: "A", marks: 1, optionMap: { a: "opt2", b: "opt4", c: "opt3", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-04",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [2],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-philosophies",
    stem: "Which of the following is not a focus of Marketing 3.0?",
    options: [
      { id: "opt1", text: "Addressing ecological issues" },
      { id: "opt2", text: "Balancing profitability with corporate responsibility" },
      { id: "opt3", text: "Targeting product features" },
      { id: "opt4", text: "Contributing to societal improvement" }
    ],
    correctOptionId: "opt3",
    explanation:
      "Marketing 3.0 is values-driven (ecological sustainability, corporate responsibility, societal well-being), whereas targeting product features characterizes product-centric Marketing 1.0.",
    explanationMl:
      "മാർക്കറ്റിംഗ് 3.0 പാരിസ്ഥിതികവും സാമൂഹികവുമായ മൂല്യങ്ങളിൽ ശ്രദ്ധിക്കുന്നു; ഉൽപ്പന്ന സവിശേഷതകളിൽ മാത്രം ശ്രദ്ധിക്കുന്നത് മാർക്കറ്റിംഗ് 1.0 ആണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 4, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 18, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt3", c: "opt1", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-05",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [1, 2],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-philosophies",
    stem: "Who introduced the concept of the value chain?",
    options: [
      { id: "opt1", text: "Philip Kotler" },
      { id: "opt2", text: "Michael Porter" },
      { id: "opt3", text: "Peter Drucker" },
      { id: "opt4", text: "Richard Thaler" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Michael Porter introduced the Value Chain framework in his 1985 book Competitive Advantage to analyze primary and support activities that create customer value.",
    explanationMl:
      "മൈക്കൽ പോർട്ടറാണ് വാല്യു ചെയിൻ (Value Chain) എന്ന ആശയം അവതരിപ്പിച്ചത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 5, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 14, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt1", c: "opt3", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-06",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [1, 2],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-philosophies",
    stem: "In the value chain, outbound logistics refer to:",
    options: [
      { id: "opt1", text: "The process of purchasing raw materials" },
      { id: "opt2", text: "The activities related to delivering the final product to customers" },
      { id: "opt3", text: "Supporting sales with after-sale service" },
      { id: "opt4", text: "Managing the firm's technology systems" }
    ],
    correctOptionId: "opt2",
    explanation:
      "In Porter's value chain, outbound logistics cover storing, order-handling, and physically distributing finished products to buyers (distinct from inbound raw-material logistics).",
    explanationMl:
      "പൂർത്തിയായ ഉൽപ്പന്നങ്ങൾ ഉപഭോക്താക്കളിലേക്ക് എത്തിക്കുന്നതുമായി ബന്ധപ്പെട്ട പ്രവർത്തനങ്ങളാണ് ഔട്ട്ബൗണ്ട് ലോജിസ്റ്റിക്സ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 6, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 12, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt1", c: "opt2", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-07",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 38–39", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [1, 2],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-3",
    relatedTopicId: "m3-pricing",
    stem: "What is the term for the practice of setting a very low price to rapidly gain market share?",
    options: [
      { id: "opt1", text: "Premium Pricing" },
      { id: "opt2", text: "Parity Pricing" },
      { id: "opt3", text: "Skimming Pricing" },
      { id: "opt4", text: "Penetration Pricing" }
    ],
    correctOptionId: "opt4",
    explanation:
      "Module 3 (p. 38) defines Penetration Pricing as setting a low initial price to capture a large market share quickly when buyers are price-sensitive.",
    explanationMl:
      "വേഗത്തിൽ വലിയ വിപണി വിഹിതം നേടുന്നതിനായി തുടക്കത്തിൽ വളരെ കുറഞ്ഞ വില നിശ്ചയിക്കുന്ന രീതിയാണ് പെനട്രേഷൻ പ്രൈസിംഗ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 7, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 15, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt2", c: "opt3", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-08",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [4],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-3",
    relatedTopicId: "m3-product-classification-levels",
    stem: "What are white goods ?",
    options: [
      { id: "opt1", text: "Heavy household appliances" },
      { id: "opt2", text: "Small appliances" },
      { id: "opt3", text: "Fashion apparel" },
      { id: "opt4", text: "Electronics like smartphones and tablets" }
    ],
    correctOptionId: "opt1",
    explanation:
      "White goods refer to major/heavy household durables such as refrigerators, washing machines, stoves, and air conditioners (historically finished in white enamel).",
    explanationMl:
      "റഫ്രിജറേറ്റർ, വാഷിംഗ് മെഷീൻ തുടങ്ങിയ വലിയ ഗൃഹോപകരണങ്ങളെയാണ് വൈറ്റ് ഗുഡ്‌സ് എന്ന് പറയുന്നത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 8, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 17, part: "A", marks: 1, optionMap: { a: "opt2", b: "opt4", c: "opt3", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-09",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 30", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [4],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-3",
    relatedTopicId: "m3-plc-npd-diffusion",
    stem: "During the Introduction stage of a product, profits are usually",
    options: [
      { id: "opt1", text: "High" },
      { id: "opt2", text: "Low" },
      { id: "opt3", text: "Moderate" },
      { id: "opt4", text: "Extremly High" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Module 3 (p. 30) explains that during the Introduction stage, R&D and launch marketing costs are very high while sales volumes are slow, so profits are low (or negative).",
    explanationMl:
      "ഉൽപ്പന്നത്തിന്റെ പ്രാരംഭ ഘട്ടത്തിൽ ഉയർന്ന വിപണന-ഗവേഷണ ചെലവുകളും കുറഞ്ഞ വിൽപ്പനയും കാരണം ലാഭം കുറവായിരിക്കും.",
    reviewStatus: "review-misprint",
    reviewNote: "Source paper prints option text as 'Extremly High' (misspelling of 'Extremely High'). Answer ('Low') is unambiguous.",
    seriesAppearances: [
      { series: "A", questionNumber: 9, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 20, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt1", c: "opt2", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-10",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 21", crossCheck: "mixed" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [3],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-2",
    relatedTopicId: "m2-stp-strategy",
    stem: "What is the first step in the market segmentation process?",
    options: [
      { id: "opt1", text: "Identification of the market needs" },
      { id: "opt2", text: "Implementation of market strategy" },
      { id: "opt3", text: "Selection of a particular market segment" },
      { id: "opt4", text: "Study of different market segments" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Segmentation begins by identifying customer needs and wants in the overall market before studying/profiling segments, selecting a target segment (targeting), and implementing strategy.",
    explanationMl:
      "വിപണിയിലെ ഉപഭോക്തൃ ആവശ്യങ്ങൾ തിരിച്ചറിയുകയാണ് മാർക്കറ്റ് സെഗ്‌മെന്റേഷന്റെ ആദ്യ ഘട്ടം.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 10, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 5, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-11",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 25", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [3],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-2",
    relatedTopicId: "m2-stp-strategy",
    stem: "What is the focus of Niche marketing?",
    options: [
      { id: "opt1", text: "Serving broad audience" },
      { id: "opt2", text: "Catering to a very specific market segment" },
      { id: "opt3", text: "Offering a single product for everyone" },
      { id: "opt4", text: "Maximising mass appeal" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Module 2 (p. 25) describes market nichers and differentiation focus as dominating a small, well-defined segment with a specialized audience and differentiator.",
    explanationMl:
      "വളരെ കൃത്യമായ ഒരു ചെറിയ വിപണി വിഭാഗത്തിന്റെ ആവശ്യങ്ങൾ നിറവേറ്റുന്നതിലാണ് നിഷ് മാർക്കറ്റിംഗ് ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്നത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 11, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 3, part: "A", marks: 1, optionMap: { a: "opt3", b: "opt4", c: "opt1", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-12",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 16, 22", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [3],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-2",
    relatedTopicId: "m2-buying-behaviour",
    stem: "Which of the following is an example of a personal factor that influences consumer behavior?",
    options: [
      { id: "opt1", text: "Culture" },
      { id: "opt2", text: "Status" },
      { id: "opt3", text: "Lifestyle" },
      { id: "opt4", text: "Reference Groups" }
    ],
    correctOptionId: "opt3",
    explanation:
      "Culture is a cultural factor; Status and Reference Groups are social factors; Lifestyle (along with age, occupation, and personality) is a personal factor.",
    explanationMl:
      "സംസ്കാരം സാംസ്കാരിക ഘടകവും, പദവിയും റഫറൻസ് ഗ്രൂപ്പുകളും സാമൂഹിക ഘടകങ്ങളുമാണ്; ജീവിതശൈലി (Lifestyle) ഒരു വ്യക്തിഗത ഘടകമാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 12, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 13, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt2", c: "opt3", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-13",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 18", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "K",
    courseOutcomes: [3],
    questionType: "direct",
    difficulty: "Foundational",
    moduleId: "mod-2",
    relatedTopicId: "m2-buying-behaviour",
    stem: "The person who creates the idea of buying a product is",
    options: [
      { id: "opt1", text: "Initiator" },
      { id: "opt2", text: "Influencer" },
      { id: "opt3", text: "Buyer" },
      { id: "opt4", text: "User" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Module 2 (p. 18) defines Initiators as the individuals who recognize a need and start or initiate the buying process.",
    explanationMl:
      "ഒരു ഉൽപ്പന്നം വാങ്ങാനുള്ള ആശയം ആദ്യമായി ഉന്നയിക്കുകയും പ്രക്രിയയ്ക്ക് തുടക്കം കുറിക്കുകയും ചെയ്യുന്ന വ്യക്തിയാണ് ഇനിഷ്യേറ്റർ (Initiator).",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 13, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 11, part: "A", marks: 1, optionMap: { a: "opt3", b: "opt4", c: "opt2", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-14",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "A",
    courseOutcomes: [4, 5],
    questionType: "direct",
    difficulty: "Analytical",
    moduleId: "mod-3",
    relatedTopicId: "m3-branding-packaging",
    stem: "Microsoft Excel, Microsoft Word, Microsoft Network are examples of",
    options: [
      { id: "opt1", text: "Family branding" },
      { id: "opt2", text: "Individual branding" },
      { id: "opt3", text: "Combination branding" },
      { id: "opt4", text: "Corporate branding" }
    ],
    correctOptionId: "opt3",
    explanation:
      "In Kotler's brand-naming taxonomy, pairing a company/corporate name ('Microsoft') with distinct individual product names ('Excel', 'Word', 'Network') is Combination branding (company trade name + individual product names).",
    explanationMl:
      "കമ്പനിയുടെ പേര് ('Microsoft') വ്യക്തിഗത ഉൽപ്പന്ന നാമങ്ങളുമായി ('Excel', 'Word') സംയോജിപ്പിക്കുന്നതിനാൽ ഇത് കോമ്പിനേഷൻ ബ്രാൻഡിംഗിന് ഉദാഹരണമാണ്.",
    reviewStatus: "review-ambiguous",
    reviewNote:
      "Flagged for review: Textbooks vary between classifying 'Microsoft Word / Excel' as Combination branding (company name + individual product name), Family/umbrella branding, or Corporate branding. Not covered explicitly in the supplementary MBA notes.",
    seriesAppearances: [
      { series: "A", questionNumber: 14, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 2, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-15",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "K",
    courseOutcomes: [4, 5],
    questionType: "direct",
    difficulty: "Foundational",
    moduleId: "mod-2",
    relatedTopicId: "m2-crm-loyalty",
    stem: "Consumers who are loyal to two or more brands at the same time is known as",
    options: [
      { id: "opt1", text: "Hard-core loyals" },
      { id: "opt2", text: "Split loyals" },
      { id: "opt3", text: "Shifting loyals" },
      { id: "opt4", text: "Switchers" }
    ],
    correctOptionId: "opt2",
    explanation:
      "In Kotler's four brand-loyalty statuses, Split loyals divide their loyalty across two or three brands (unlike hard-core loyals who stick to one, shifting loyals who change over time, or switchers with no loyalty).",
    explanationMl:
      "ഒരേ സമയം രണ്ടോ അതിലധികമോ ബ്രാൻഡുകളോട് വിധേയത്വം പുലർത്തുന്ന ഉപഭോക്താക്കളാണ് സ്പ്ലിറ്റ് ലോയൽസ് (Split loyals).",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 15, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 9, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt3", c: "opt1", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-16",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "A",
    courseOutcomes: [5],
    questionType: "direct",
    difficulty: "Analytical",
    moduleId: "mod-4",
    relatedTopicId: "m4-promotion-mix",
    stem: "The ________ role of advertising aims to remind consumers about products or services they may have forgotten.",
    options: [
      { id: "opt1", text: "Psychological" },
      { id: "opt2", text: "Recollection" },
      { id: "opt3", text: "Transformational" },
      { id: "opt4", text: "Social" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Among the given choices, 'Recollection' directly refers to prompting brand recall and reminding consumers about products they might otherwise forget (standard Kotler terminology calls this reminder advertising).",
    explanationMl:
      "ഉപഭോക്താക്കൾ മറന്നുപോയേക്കാവുന്ന ഉൽപ്പന്നങ്ങളെ ഓർമ്മിപ്പിക്കുക എന്നതാണ് പരസ്യത്തിന്റെ റീകോളക്ഷൻ (Recollection/Reminder) ധർമ്മം.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 16, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 7, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt1", c: "opt2", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-17",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 54–55", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "A",
    courseOutcomes: [5],
    questionType: "direct",
    difficulty: "Analytical",
    moduleId: "mod-4",
    relatedTopicId: "m4-promotion-mix",
    stem: "Flat 50% off is an example for ….............",
    options: [
      { id: "opt1", text: "Sales Promotion" },
      { id: "opt2", text: "Advertisement" },
      { id: "opt3", text: "Direct sale" },
      { id: "opt4", text: "Personal selling" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Short-term price-off offers and discounts are classic Sales Promotion incentives designed to stimulate immediate purchasing.",
    explanationMl:
      "പെട്ടെന്നുള്ള വിൽപ്പന വർദ്ധിപ്പിക്കാനായി നൽകുന്ന 'ഫ്ലാറ്റ് 50% ഓഫ്' പോലുള്ള കിഴിവുകൾ സെയിൽസ് പ്രൊമോഷന് ഉദാഹരണമാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 17, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 22, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt4", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-18",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 42", crossCheck: "notes-supported" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [5],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-4",
    relatedTopicId: "m4-distribution-channels",
    stem: "Which of the following is a key objective of logistics?",
    options: [
      { id: "opt1", text: "Increasing cost" },
      { id: "opt2", text: "Minimizing transportation time" },
      { id: "opt3", text: "Enhancing supplier relations" },
      { id: "opt4", text: "Reducing production efficiency" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Module 4 (p. 42) highlights delivering goods at the right time and location while cutting delivery costs and transit delays—so minimizing transportation time is a core logistics objective.",
    explanationMl:
      "സാധനങ്ങൾ സമയബന്ധിതമായി എത്തിക്കുന്നതിനായി ഗതാഗത സമയം കുറയ്ക്കുക എന്നത് ലോജിസ്റ്റിക്സിന്റെ പ്രധാന ലക്ഷ്യമാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 18, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 16, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-19",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "K",
    courseOutcomes: [5],
    questionType: "direct",
    difficulty: "Foundational",
    moduleId: "mod-3",
    relatedTopicId: "m3-pricing",
    stem: "Who defined pricing as the function of determining the product values in monetary terms?",
    options: [
      { id: "opt1", text: "W. J. Stanton" },
      { id: "opt2", text: "W. G. Leader" },
      { id: "opt3", text: "Philip Kotler" },
      { id: "opt4", text: "Cundiff and Still" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Indian undergraduate marketing syllabi commonly attribute this definition ('pricing is the function of determining product value in monetary terms') to William J. Stanton.",
    explanationMl:
      "ഉൽപ്പന്നത്തിന്റെ മൂല്യം പണത്തിന്റെ രൂപത്തിൽ നിർണ്ണയിക്കുന്ന പ്രക്രിയയാണ് വിലനിർണ്ണയം എന്ന് നിർവചിച്ചത് ഡബ്ല്യു. ജെ. സ്റ്റാൻ്റൺ (W. J. Stanton) ആണെന്ന് പാഠപുസ്തകങ്ങളിൽ രേഖപ്പെടുത്തുന്നു.",
    reviewStatus: "review-ambiguous",
    reviewNote:
      "Flagged for review: While Indian BCom textbooks commonly attribute this wording to W. J. Stanton, Stanton's original Fundamentals of Marketing text defines price as 'the amount of money and/or other items with utility needed to acquire a product'.",
    seriesAppearances: [
      { series: "A", questionNumber: 19, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 21, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt3", c: "opt2", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-20",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "A",
    courseOutcomes: [2, 6],
    questionType: "direct",
    difficulty: "Analytical",
    moduleId: "mod-5",
    relatedTopicId: "m5-modern-trends",
    stem: "How does technology help companies in terms of product offerings?",
    options: [
      { id: "opt1", text: "By standardizing products for all customers" },
      { id: "opt2", text: "By reducing product variety" },
      { id: "opt3", text: "By eliminating the need for product development" },
      { id: "opt4", text: "By customizing products and services to the target market" }
    ],
    correctOptionId: "opt4",
    explanation:
      "Modern technology and customer data enable mass customization and tailoring of products and services to specific target-market needs.",
    explanationMl:
      "ലക്ഷ്യമിടുന്ന വിപണിക്ക് അനുയോജ്യമായി ഉൽപ്പന്നങ്ങളും സേവനങ്ങളും കസ്റ്റമൈസ് ചെയ്യാൻ സാങ്കേതികവിദ്യ സഹായിക്കുന്നു.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 20, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 6, part: "A", marks: 1, optionMap: { a: "opt4", b: "opt3", c: "opt1", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-21",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [5, 6],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-4",
    relatedTopicId: "m4-retailing-wholesaling",
    stem: "Which of the following companies is considered one of the pioneers of e-commerce in India?",
    options: [
      { id: "opt1", text: "Flipkart" },
      { id: "opt2", text: "Reliance" },
      { id: "opt3", text: "Haldiram's" },
      { id: "opt4", text: "Shoppers Stop" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Flipkart (founded in 2007) pioneered large-scale online retail, cash-on-delivery, and e-commerce logistics in India.",
    explanationMl:
      "ഇന്ത്യയിലെ ഇ-കൊമേഴ്‌സ് രംഗത്തെ പ്രമുഖ തുടക്കക്കാരിൽ ഒന്നാണ് ഫ്ലിപ്കാർട്ട് (Flipkart).",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 21, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 1, part: "A", marks: 1, optionMap: { a: "opt2", b: "opt4", c: "opt1", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-22",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "A",
    marks: 1,
    learningDomain: "U",
    courseOutcomes: [6],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-4",
    relatedTopicId: "m4-promotion-mix",
    stem: "What is the primary purpose of remarketing?",
    options: [
      { id: "opt1", text: "To attract new customers" },
      { id: "opt2", text: "To re-engage users who have previously interacted with a brand" },
      { id: "opt3", text: "To increase the price of products" },
      { id: "opt4", text: "To reduce the product line" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Remarketing (retargeting) serves targeted ads or messages to users who previously visited a brand's site, app, or cart to bring them back to convert.",
    explanationMl:
      "മുമ്പ് ഒരു ബ്രാൻഡുമായി ഇടപഴകിയ ഉപഭോക്താക്കളെ വീണ്ടും ആകർഷിക്കുകയും ബന്ധിപ്പിക്കുകയും ചെയ്യുക എന്നതാണ് റീമാർക്കറ്റിംഗിന്റെ പ്രധാന ലക്ഷ്യം.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 22, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 19, part: "A", marks: 1, optionMap: { a: "opt1", b: "opt4", c: "opt2", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-23",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 1, 11", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [1],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-nature-scope",
    stem: "The relationship between marketing and the market can be summarized as:",
    options: [
      { id: "opt1", text: "Marketing creates the market" },
      { id: "opt2", text: "The market dictates marketing strategies" },
      { id: "opt3", text: "Marketing and the market are completely independent" },
      { id: "opt4", text: "Marketing solely focuses on market prices" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Modern consumer-oriented marketing ('sense and respond', Notes pp. 1 & 11) starts with the market's needs and wants, which shape and dictate the firm's marketing strategies.",
    explanationMl:
      "ആധുനിക മാർക്കറ്റിംഗ് ഉപഭോക്തൃ കേന്ദ്രീകൃതമാണ്; വിപണിയുടെ ആവശ്യങ്ങളാണ് മാർക്കറ്റിംഗ് തന്ത്രങ്ങളെ നിർണ്ണയിക്കുന്നത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 23, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 44, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt4", c: "opt1", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-24",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 9", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [1],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-environment-plan",
    stem: "Which of the following is an essential part of the planning function in marketing management?",
    options: [
      { id: "opt1", text: "Employee performance evaluations" },
      { id: "opt2", text: "Direct sales to consumers" },
      { id: "opt3", text: "Managing inventory levels" },
      { id: "opt4", text: "Market analysis" }
    ],
    correctOptionId: "opt4",
    explanation:
      "Module 1 (p. 9) identifies market research/analysis as the backbone of any marketing plan before setting strategy and budgets.",
    explanationMl:
      "മാർക്കറ്റിംഗ് ആസൂത്രണത്തിന്റെ അടിസ്ഥാനപരമായ ഘടകമാണ് മാർക്കറ്റ് അനാലിസിസ് (വിപണി വിശകലനം).",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 24, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 34, part: "B", marks: 2, optionMap: { a: "opt4", b: "opt2", c: "opt3", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-25",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 9, 17", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [2],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-environment-plan",
    stem: "What is the significance of understanding cultural factors in marketing?",
    options: [
      { id: "opt1", text: "They help in establishing supplier relationships" },
      { id: "opt2", text: "They influence the creation of marketing strategies that resonate with consumers" },
      { id: "opt3", text: "They determine the pricing of products" },
      { id: "opt4", text: "They are irrelevant to marketing success" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Social-cultural values, lifestyles, and beliefs differ across regions (Notes p. 9) and help marketers design campaigns and products that resonate with target buyers.",
    explanationMl:
      "ഉപഭോക്താക്കളുടെ സംസ്കാരവും മൂല്യങ്ങളും മനസ്സിലാക്കുന്നത് അവരോട് ഇണങ്ങുന്ന മാർക്കറ്റിംഗ് തന്ത്രങ്ങൾ രൂപപ്പെടുത്താൻ സഹായിക്കുന്നു.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 25, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 46, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt4", c: "opt1", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-26",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [2, 6],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-philosophies",
    stem: "What does Marketing 4.0 transition from?",
    options: [
      { id: "opt1", text: "Digital marketing to offline marketing" },
      { id: "opt2", text: "Traditional retail to e-commerce" },
      { id: "opt3", text: "Brand marketing to influencer marketing" },
      { id: "opt4", text: "Conventional marketing models to advanced digital marketing models" }
    ],
    correctOptionId: "opt4",
    explanation:
      "Kotler's Marketing 4.0 ('Moving from Traditional to Digital') charts the shift from conventional offline models to connected, advanced digital marketing models.",
    explanationMl:
      "പരമ്പരാഗത മാർക്കറ്റിംഗ് മാതൃകകളിൽ നിന്ന് ആധുനിക ഡിജിറ്റൽ മാർക്കറ്റിംഗ് മാതൃകകളിലേക്കുള്ള മാറ്റത്തെയാണ് മാർക്കറ്റിംഗ് 4.0 സൂചിപ്പിക്കുന്നത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 26, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 41, part: "B", marks: 2, optionMap: { a: "opt2", b: "opt1", c: "opt3", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-27",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 4, 11", crossCheck: "mixed" },
    part: "B",
    marks: 2,
    learningDomain: "A",
    courseOutcomes: [2],
    questionType: "assertion-reason",
    difficulty: "Analytical",
    moduleId: "mod-1",
    relatedTopicId: "m1-holistic-mix",
    stem:
      "Consider the following Assertion (A) and Reasoning (R). Choose the correct answer from the alternatives:\nAssertion (A): Cause-related marketing helps companies improve their reputation.\nReason (R): By supporting social or environmental causes, companies can gain positive recognition and build stronger connections with customers.",
    options: [
      { id: "opt1", text: "Both A and R are true, and R is the correct explanation of A." },
      { id: "opt2", text: "Both A and R are true, but R is not the correct explanation of A." },
      { id: "opt3", text: "A is true, but R is false" },
      { id: "opt4", text: "A is false, but R is true." }
    ],
    correctOptionId: "opt1",
    explanation:
      "Supporting social and environmental causes fosters goodwill and stronger emotional connections with customers, directly explaining why cause-related marketing improves reputation.",
    explanationMl:
      "സാമൂഹികവും പാരിസ്ഥിതികവുമായ ലക്ഷ്യങ്ങളെ പിന്തുണയ്ക്കുന്നതിലൂടെ ഉപഭോക്താക്കളുമായി മികച്ച ബന്ധവും സൽപ്പേരും നേടാനാകും; അതിനാൽ A-യും R-ഉം ശരിയാണ്, R ശരിയായ വിശദീകരണവുമാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 27, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 36, part: "B", marks: 2, optionMap: { a: "opt2", b: "opt3", c: "opt4", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-28",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [1, 2],
    questionType: "statement",
    difficulty: "Intermediate",
    moduleId: "mod-1",
    relatedTopicId: "m1-philosophies",
    stem:
      "Consider the following statements and choose the most appropriate answer:\nStatement I - The value chain concept is used to identify areas of inefficiency within an organization.\nStatement II - Inbound logistics refer to activities related to bringing raw materials into the production process.",
    options: [
      { id: "opt1", text: "Both Statements are TRUE" },
      { id: "opt2", text: "Statement I is TRUE and Statement II is FALSE" },
      { id: "opt3", text: "Statement I is FALSE and Statement II is TRUE" },
      { id: "opt4", text: "Both Statements are FALSE" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Porter's value chain breaks organizational activities apart to locate inefficiencies and competitive advantage, and inbound logistics handles receiving/bringing raw materials into production. Both statements are true.",
    explanationMl:
      "സ്ഥാപനത്തിനുള്ളിലെ പോരായ്മകൾ കണ്ടെത്താൻ വാല്യു ചെയിൻ സഹായിക്കുന്നു; അസംസ്കൃത വസ്തുക്കൾ ഉൽപ്പാദനത്തിലേക്ക് എത്തിക്കുന്നതാണ് ഇൻബൗണ്ട് ലോജിസ്റ്റിക്സ്. രണ്ട് പ്രസ്താവനകളും ശരിയാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 28, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 24, part: "B", marks: 2, optionMap: { a: "opt2", b: "opt4", c: "opt1", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-29",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 5", crossCheck: "mixed" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [1, 2],
    questionType: "assertion-reason",
    difficulty: "Intermediate",
    moduleId: "mod-3",
    relatedTopicId: "m3-pricing",
    stem:
      "Consider the following Assertion (A) and Reasoning (R). Choose the correct answer from the alternatives:\nAssertion (A): The 'Price' element of the marketing mix is the most important factor in determining consumer demand.\nReason (R): Price is the only factor in the marketing mix that generates revenue for the business.",
    options: [
      { id: "opt1", text: "Both A and R are true, and R is the correct explanation of A." },
      { id: "opt2", text: "Both A and R are true, but R is not the correct explanation of A." },
      { id: "opt3", text: "A is true, but R is false" },
      { id: "opt4", text: "A is false, but R is true." }
    ],
    correctOptionId: "opt2",
    explanation:
      "Reason (R) is a classic Kotler textbook statement: Price is the only revenue-generating P (the others represent costs). However, whether Price is the *single most important* factor in consumer demand vs. Product/Quality/Brand is debatable—making both (b) and (d) plausible under different keys.",
    explanationMl:
      "മാർക്കറ്റിംഗ് മിക്സിൽ വരുമാനം ഉണ്ടാക്കുന്ന ഏക ഘടകം വില (Price) ആണ് എന്ന R ശരിയാണ്. എന്നാൽ ഉപഭോക്തൃ ആവശ്യകത നിർണ്ണയിക്കുന്ന ഏറ്റവും പ്രധാന ഘടകം വില മാത്രമാണോ എന്നതിൽ വ്യത്യസ്ത വ്യാഖ്യാനങ്ങൾ സാധ്യമാണ്.",
    reviewStatus: "review-ambiguous",
    reviewNote:
      "Flagged for review: Reason (R) is unambiguously true. Assertion (A) ('most important factor in determining consumer demand') may be treated as true (option b: both true, R does not explain A) or overstated/false compared to Product/need satisfaction (option d: A is false, R is true).",
    seriesAppearances: [
      { series: "A", questionNumber: 29, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 43, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt4", c: "opt3", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-30",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 9, 39", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [1, 2],
    questionType: "statement",
    difficulty: "Intermediate",
    moduleId: "mod-3",
    relatedTopicId: "m3-pricing",
    stem:
      "Consider the following statements and choose the most appropriate answer:\nStatement I - Brand reputation has no impact on the pricing element of the marketing mix.\nStatement II - Social factors such as trends and lifestyle changes can affect the marketing mix.",
    options: [
      { id: "opt1", text: "Both Statements are TRUE" },
      { id: "opt2", text: "Statement I is TRUE and Statement II is FALSE" },
      { id: "opt3", text: "Statement I is FALSE and Statement II is TRUE" },
      { id: "opt4", text: "Both Statements are FALSE" }
    ],
    correctOptionId: "opt3",
    explanation:
      "Module 3 (p. 39) explicitly notes that strong firm image/goodwill (e.g., HUL, P&G) enables brands to demand higher prices, so Statement I is FALSE. Social trends and lifestyle changes strongly affect the marketing mix, so Statement II is TRUE.",
    explanationMl:
      "ബ്രാൻഡിന്റെ സൽപ്പേര് വിലനിർണ്ണയത്തെ സ്വാധീനിക്കുന്നതിനാൽ പ്രസ്താവന I തെറ്റാണ്; സാമൂഹിക പ്രവണതകളും ജീവിതശൈലി മാറ്റങ്ങളും മാർക്കറ്റിംഗ് മിക്സിനെ ബാധിക്കുന്നതിനാൽ പ്രസ്താവന II ശരിയാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 30, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 27, part: "B", marks: 2, optionMap: { a: "opt2", b: "opt3", c: "opt4", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-31",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 22", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [3],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-2",
    relatedTopicId: "m2-buying-behaviour",
    stem: "Mr. A is a rich person, still he prefer to lead a simple and inexpensive life. Therefore, he avoids buying luxurious poducts. Which factor affects the buying decision of Mr. A?",
    options: [
      { id: "opt1", text: "Income" },
      { id: "opt2", text: "Lifestyle" },
      { id: "opt3", text: "Gender" },
      { id: "opt4", text: "Education" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Despite high income, Mr. A's pattern of living (activities, interests, opinions—defined as Lifestyle in Notes p. 22) governs his avoidance of luxury products.",
    explanationMl:
      "ഉയർന്ന വരുമാനമുണ്ടായിട്ടും ലളിത ജീവിതം നയിക്കാൻ Mr. A തിരഞ്ഞെടുക്കുന്നതിനാൽ അദ്ദേഹത്തിന്റെ വാങ്ങൽ തീരുമാനത്തെ സ്വാധീനിക്കുന്നത് ജീവിതശൈലി (Lifestyle) ആണ്.",
    reviewStatus: "review-misprint",
    reviewNote: "Source paper prints 'poducts' (typo for 'products') and 'he prefer'. Concept and answer ('Lifestyle') are unambiguous.",
    seriesAppearances: [
      { series: "A", questionNumber: 31, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 38, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt4", c: "opt3", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-32",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 17–18", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [3],
    questionType: "assertion-reason",
    difficulty: "Intermediate",
    moduleId: "mod-2",
    relatedTopicId: "m2-buying-behaviour",
    stem:
      "Given below are two statements. One is labelled as Assertion (A) and Reason (R).\n(A): Evaluation of alternatives is crucial for high-involvement purchases.\n(R): Consumers spend more time comparing products when the purchase involves high financial or emotional investment.\nRead the statements and choose the correct option.",
    options: [
      { id: "opt1", text: "Both A and R are true, and R is the correct explanation of A." },
      { id: "opt2", text: "Both A and R are true, but R is not the correct explanation of A." },
      { id: "opt3", text: "A is true, but R is false." },
      { id: "opt4", text: "A is false, but R is true." }
    ],
    correctOptionId: "opt1",
    explanation:
      "Module 2 (pp. 17–18) explains that high-involvement purchases involve greater financial/personal stakes, prompting extensive external search and evaluative comparison.",
    explanationMl:
      "ഉയർന്ന സാമ്പത്തികമോ വൈകാരികമോ ആയ നിക്ഷേപം ഉൾപ്പെടുന്ന വാങ്ങലുകളിൽ ഉപഭോക്താക്കൾ കൂടുതൽ സമയം താരതമ്യം ചെയ്യുന്നതിനാൽ A-യും R-ഉം ശരിയാണ്, R ശരിയായ വിശദീകരണമാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 32, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 32, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt1", c: "opt4", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-33",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 22", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [3],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-2",
    relatedTopicId: "m2-stp-strategy",
    stem: "Psychological segmentation focuses on:",
    options: [
      { id: "opt1", text: "Age, sex, income" },
      { id: "opt2", text: "Climate, region, area" },
      { id: "opt3", text: "Personality, interests, lifestyle" },
      { id: "opt4", text: "Loyalty, culture, race" }
    ],
    correctOptionId: "opt3",
    explanation:
      "Psychographic (termed 'Psychological' in the paper) segmentation divides buyers by personality traits, activities/interests, lifestyle, and social class (Notes p. 22).",
    explanationMl:
      "വ്യക്തിത്വം, താൽപ്പര്യങ്ങൾ, ജീവിതശൈലി എന്നിവയിലാണ് സൈക്കോഗ്രാഫിക്/സൈക്കോളജിക്കൽ സെഗ്‌മെന്റേഷൻ ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്നത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 33, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 37, part: "B", marks: 2, optionMap: { a: "opt2", b: "opt1", c: "opt4", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-34",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 23", crossCheck: "mixed" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [3],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-2",
    relatedTopicId: "m2-stp-strategy",
    stem:
      "Which of the following is a benefit of market targeting?\nI. Enhanced competitive advantage\nII. Enables a firm to make a cost-benefit analysis\nIII. Increased efficiency in resource allocation\nIV. Ability to Serve diverse consumer groups equally\nV. Implementing marketing mix more effectively",
    options: [
      { id: "opt1", text: "I, III, IV & V" },
      { id: "opt2", text: "II, III, IV & V" },
      { id: "opt3", text: "I, II, III & IV" },
      { id: "opt4", text: "I, II, III & V" }
    ],
    correctOptionId: "opt4",
    explanation:
      "Market targeting selects specific profitable segments for focused competitive advantage, cost-benefit assessment, resource efficiency, and tailored marketing mix execution—it does NOT try to serve all diverse groups equally (IV).",
    explanationMl:
      "മികച്ച മത്സര നേട്ടം, ചെലവ്-ലാഭ വിശകലനം, വിഭവ വിനിയോഗക്ഷമത, ഫലപ്രദമായ മാർക്കറ്റിംഗ് മിക്സ് (I, II, III, V) എന്നിവയാണ് ടാർഗെറ്റിംഗിന്റെ നേട്ടങ്ങൾ; എല്ലാ വിഭാഗങ്ങളെയും ഒരേപോലെ സേവിക്കലല്ല.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 34, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 49, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt4", c: "opt2", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-35",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 23–24", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [3],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-2",
    relatedTopicId: "m2-stp-strategy",
    stem: "The elements of market positioning include:",
    options: [
      { id: "opt1", text: "Attributes, Product communication, Perception" },
      { id: "opt2", text: "Advertising, Customer service, market research" },
      { id: "opt3", text: "Product, price, promotion" },
      { id: "opt4", text: "None of these" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Positioning shapes consumer perception by selecting differentiating product attributes and communicating them consistently to the target market (Notes pp. 23–24).",
    explanationMl:
      "ഉൽപ്പന്ന സവിശേഷതകൾ (Attributes), ആശയവിനിമയം (Product communication), ഉപഭോക്തൃ ധാരണ (Perception) എന്നിവയാണ് മാർക്കറ്റ് പൊസിഷനിംഗിന്റെ ഘടകങ്ങൾ.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 35, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 30, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt4", c: "opt2", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-36",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [4],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-3",
    relatedTopicId: "m3-product-classification-levels",
    stem: "Which among the following characteristics of services make them distinct from products?",
    options: [
      { id: "opt1", text: "Inseparability" },
      { id: "opt2", text: "Heterogenity" },
      { id: "opt3", text: "Perishability" },
      { id: "opt4", text: "All of these" }
    ],
    correctOptionId: "opt4",
    explanation:
      "Services are distinguished from physical goods by the four IHIP traits: Intangibility, Heterogeneity (variability), Inseparability, and Perishability.",
    explanationMl:
      "അവിഭാജ്യത, വൈവിധ്യം, നശീകരണക്ഷമത എന്നിവയെല്ലാം സേവനങ്ങളെ ഉൽപ്പന്നങ്ങളിൽ നിന്ന് വേർതിരിക്കുന്ന സവിശേഷതകളാണ്.",
    reviewStatus: "review-misprint",
    reviewNote: "Source paper prints 'Heterogenity' (misspelling of 'Heterogeneity'). Meaning and answer ('All of these') are clear.",
    seriesAppearances: [
      { series: "A", questionNumber: 36, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 28, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt4", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-37",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 26", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "K",
    courseOutcomes: [4],
    questionType: "direct",
    difficulty: "Foundational",
    moduleId: "mod-3",
    relatedTopicId: "m3-product-classification-levels",
    stem: "Which type of product typically requires comparison shopping based on price, quality, and style?",
    options: [
      { id: "opt1", text: "Shopping product" },
      { id: "opt2", text: "Convenience product" },
      { id: "opt3", text: "Specialty product" },
      { id: "opt4", text: "Unsought product" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Module 3 (p. 26) defines Shopping Products as goods purchased less frequently where customers make careful comparisons on price, quality, suitability, and style.",
    explanationMl:
      "വില, ഗുണനിലവാരം, ശൈലി എന്നിവ താരതമ്യം ചെയ്ത് വാങ്ങുന്ന ഉൽപ്പന്നങ്ങളാണ് ഷോപ്പിംഗ് പ്രോഡക്റ്റുകൾ.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 37, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 35, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt1", c: "opt4", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-38",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 32", crossCheck: "mixed" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [4, 5],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-3",
    relatedTopicId: "m3-branding-packaging",
    stem: "A brand extension strategy refers to",
    options: [
      { id: "opt1", text: "Extending existing brand names to new forms of an existing product category" },
      { id: "opt2", text: "Extending an existing brand name to a new or modified product in a new category" },
      { id: "opt3", text: "Coming out with different brands in a given product category" },
      { id: "opt4", text: "All of these" }
    ],
    correctOptionId: "opt2",
    explanation:
      "In Kotler's framework, extending an existing brand name to a new product category is Brand Extension (opt2), whereas new forms in an existing category is Line Extension (opt1), and multiple brands in one category is Multibranding (opt3).",
    explanationMl:
      "നിലവിലുള്ള ഒരു ബ്രാൻഡ് നാമം പുതിയൊരു ഉൽപ്പന്ന വിഭാഗത്തിലേക്ക് വ്യാപിപ്പിക്കുന്നതിനെയാണ് ബ്രാൻഡ് എക്സ്റ്റൻഷൻ എന്ന് പറയുന്നത്.",
    reviewStatus: "review-ambiguous",
    reviewNote:
      "Terminology note: Standard Kotler definitions distinguish Brand Extension (new category) from Line Extension (existing category), whereas the supplementary MBA notes (p. 32) describe brand extension more loosely across an organization's product line.",
    seriesAppearances: [
      { series: "A", questionNumber: 38, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 40, part: "B", marks: 2, optionMap: { a: "opt4", b: "opt2", c: "opt1", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-39",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "An",
    courseOutcomes: [4, 5],
    questionType: "direct",
    difficulty: "Analytical",
    moduleId: "mod-3",
    relatedTopicId: "m3-branding-packaging",
    stem:
      "Which among the following factors positively affects the brand value?\ni. Quality of the brand\nii. Good consumer care\niii. Brand awareness\niv. Lack of promotion\nv. Lack of goodwill of the firm",
    options: [
      { id: "opt1", text: "i, ii & iii only" },
      { id: "opt2", text: "iv & v only" },
      { id: "opt3", text: "iii, iv & v only" },
      { id: "opt4", text: "i, ii, iv & v only" }
    ],
    correctOptionId: "opt1",
    explanation:
      "High brand quality (i), attentive consumer care (ii), and strong brand awareness (iii) build brand equity and value; lack of promotion (iv) and lack of goodwill (v) erode it.",
    explanationMl:
      "ബ്രാൻഡിന്റെ ഗുണനിലവാരം, മികച്ച ഉപഭോക്തൃ പരിചരണം, ബ്രാൻഡ് അവബോധം (i, ii, iii) എന്നിവയാണ് ബ്രാൻഡ് മൂല്യം വർദ്ധിപ്പിക്കുന്നത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 39, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 23, part: "B", marks: 2, optionMap: { a: "opt4", b: "opt2", c: "opt1", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-40",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 52", crossCheck: "mixed" },
    part: "B",
    marks: 2,
    learningDomain: "A",
    courseOutcomes: [5],
    questionType: "statement",
    difficulty: "Analytical",
    moduleId: "mod-4",
    relatedTopicId: "m4-promotion-mix",
    stem:
      "A Unique Selling Proposition (USP) is a feature that differentiates a product from its competitors, while advertising can only occur in traditional media like newspapers and television",
    options: [
      { id: "opt1", text: "Both statements are true" },
      { id: "opt2", text: "The first statement is true; the second is false" },
      { id: "opt3", text: "The first statement is false; the second is true" },
      { id: "opt4", text: "Both statements are false" }
    ],
    correctOptionId: "opt2",
    explanation:
      "A USP genuinely differentiates a product from competitors (true), whereas advertising spans digital, social, search, and outdoor media in addition to print and TV (second claim is false).",
    explanationMl:
      "ഒരു ഉൽപ്പന്നത്തെ എതിരാളികളിൽ നിന്ന് വേറിട്ടുനിർത്തുന്ന സവിശേഷതയാണ് USP എന്നത് ശരിയാണ്; എന്നാൽ പരസ്യം പത്രങ്ങളിലും ടി.വിയിലും മാത്രമേ നടക്കൂ എന്നത് തെറ്റാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 40, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 48, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt4", c: "opt2", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-41",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes pp. 37, 40–41", crossCheck: "notes-supported" },
    part: "B",
    marks: 2,
    learningDomain: "An",
    courseOutcomes: [5],
    questionType: "match",
    difficulty: "Analytical",
    moduleId: "mod-3",
    relatedTopicId: "m3-pricing",
    stem:
      "Match list I with list II\nList I (Pricing Objectives) | List II (Explanation)\nA. Profit oriented — i. Meeting competition\nB. Sales oriented — ii. Target return\nC. Status Quo — iii. Increase in sales",
    options: [
      { id: "opt1", text: "A. ii, B. iii, C. i" },
      { id: "opt2", text: "A. iii, B. i, C. ii" },
      { id: "opt3", text: "A. i, B. ii, C. iii" },
      { id: "opt4", text: "A. ii, B. i, C. iii" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Profit-oriented pricing targets a specific return (A → ii); Sales-oriented pricing seeks to increase sales volume/share (B → iii); Status Quo pricing aims at meeting or stabilizing competition (C → i).",
    explanationMl:
      "ലാഭാധിഷ്ഠിത ലക്ഷ്യം = ടാർഗെറ്റ് റിട്ടേൺ (A-ii); വിൽപ്പന അധിഷ്ഠിത ലക്ഷ്യം = വിൽപ്പന വർദ്ധനവ് (B-iii); സ്റ്റാറ്റസ് കോ = മത്സരം നേരിടൽ (C-i).",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 41, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 39, part: "B", marks: 2, optionMap: { a: "opt2", b: "opt1", c: "opt4", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-42",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "An",
    courseOutcomes: [5],
    questionType: "assertion-reason",
    difficulty: "Analytical",
    moduleId: "mod-4",
    relatedTopicId: "m4-distribution-channels",
    stem:
      "Given below are two statements. One is labelled as Assertion (A) and other is labelled as Reason (R).\nAssertion (A): Selective distribution results in higher costs for companies due to the need for careful partner selection.\nReason (R): Companies using selective distribution often choose intermediaries based on the quality of service and brand representation.\nRead the statements and choose the correct option.",
    options: [
      { id: "opt1", text: "Both A and R are true, and R is the correct explanation of A" },
      { id: "opt2", text: "Both A and R are true, but R is not the correct explanation of A" },
      { id: "opt3", text: "A is true, but R is false" },
      { id: "opt4", text: "A is false, but R is true" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Selective distribution requires vetting, qualifying, and supporting intermediaries who uphold service quality and brand representation (R), which directly drives the partner-selection effort/cost cited in (A).",
    explanationMl:
      "സെലക്ടീവ് ഡിസ്ട്രിബ്യൂഷനിൽ സേവന നിലവാരവും ബ്രാൻഡ് പ്രതിച്ഛായയും അനുസരിച്ചാണ് ഇടനിലക്കാരെ തിരഞ്ഞെടുക്കുന്നത്; അതിനാൽ സൂക്ഷ്മമായ തിരഞ്ഞെടുപ്പിന് ചെലവേറുന്നു.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 42, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 42, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt1", c: "opt2", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-43",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, notePages: "Notes p. 40", crossCheck: "mixed" },
    part: "B",
    marks: 2,
    learningDomain: "An",
    courseOutcomes: [5],
    questionType: "assertion-reason",
    difficulty: "Analytical",
    moduleId: "mod-3",
    relatedTopicId: "m3-pricing",
    stem:
      "Given below are two statements. One is labelled as Assertion (A) and other is labelled as Reason (R).\nAssertion (A): During periods of inflation, companies typically fix higher prices.\nReason (R): Higher prices during inflation are necessary to cover increasing distribution and promotion costs.\nRead the statements and choose the correct option.",
    options: [
      { id: "opt1", text: "Both A and R are true, and R is the correct explanation of A." },
      { id: "opt2", text: "A is false, but R is true." },
      { id: "opt3", text: "A is true, but R is false." },
      { id: "opt4", text: "Both A and R are true, but R is not the correct explanation of A." }
    ],
    correctOptionId: "opt1",
    explanation:
      "Inflation raises input, distribution, and promotion costs across the value chain, compelling firms to raise prices to recover costs and preserve margins.",
    explanationMl:
      "പണപ്പെരുപ്പ കാലത്ത് വിതരണ-പ്രൊമോഷൻ ചെലവുകൾ വർദ്ധിക്കുന്നത് നികത്താൻ കമ്പനികൾ ഉയർന്ന വില നിശ്ചയിക്കുന്നു. A-യും R-ഉം ശരിയാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 43, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 29, part: "B", marks: 2, optionMap: { a: "opt4", b: "opt1", c: "opt3", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-44",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [5],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-4",
    relatedTopicId: "m4-promotion-mix",
    stem: "Under which section and Act the ASCI was established?",
    options: [
      { id: "opt1", text: "Sec. 25 of the Companies Act 1956" },
      { id: "opt2", text: "Sec. 35 of the Companies Act 1956" },
      { id: "opt3", text: "Sec. 35 of the Consumer Protection Act 2019" },
      { id: "opt4", text: "Sec. 25 of the Consumer Protection Act 2019" }
    ],
    correctOptionId: "opt1",
    explanation:
      "The Advertising Standards Council of India (ASCI), formed in 1985 as a voluntary self-regulatory body, was incorporated as a non-profit company under Section 25 of the Companies Act, 1956.",
    explanationMl:
      "1956-ലെ കമ്പനി ആക്ട് സെക്ഷൻ 25 പ്രകാരമാണ് അഡ്വർടൈസിംഗ് സ്റ്റാൻഡേർഡ്സ് കൗൺസിൽ ഓഫ് ഇന്ത്യ (ASCI) സ്ഥാപിതമായത്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 44, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 47, part: "B", marks: 2, optionMap: { a: "opt4", b: "opt1", c: "opt2", d: "opt3" } }
    ]
  },
  {
    id: "q-24900052-45",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [2, 6],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-5",
    relatedTopicId: "m5-modern-trends",
    stem: "What role does data analytics play in contemporary marketing?",
    options: [
      { id: "opt1", text: "It replaces traditional marketing methods" },
      { id: "opt2", text: "It helps firms gain insights into customer behavior and preferences" },
      { id: "opt3", text: "It increases marketing costs" },
      { id: "opt4", text: "It reduces the need for customer feedback" }
    ],
    correctOptionId: "opt2",
    explanation:
      "Data analytics extracts actionable insights into customer behavior, purchase patterns, and preferences so marketers can personalize offerings and optimize campaigns.",
    explanationMl:
      "ഉപഭോക്താക്കളുടെ പെരുമാറ്റവും മുൻഗണനകളും മനസ്സിലാക്കാൻ ഡാറ്റാ അനലിറ്റിക്സ് സ്ഥാപനങ്ങളെ സഹായിക്കുന്നു.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 45, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 26, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt1", c: "opt2", d: "opt4" } }
    ]
  },
  {
    id: "q-24900052-46",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [2, 6],
    questionType: "direct",
    difficulty: "Intermediate",
    moduleId: "mod-5",
    relatedTopicId: "m5-modern-trends",
    stem: "What is a significant effect of technology on customer engagement?",
    options: [
      { id: "opt1", text: "More memorable brand experiences" },
      { id: "opt2", text: "Decreased opportunities for interaction" },
      { id: "opt3", text: "Focus on one-way communication" },
      { id: "opt4", text: "Increased reliance on physical stores" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Digital technology increases two-way interaction, personalization, and omnichannel touchpoints, creating richer and more memorable brand experiences.",
    explanationMl:
      "സാങ്കേതികവിദ്യ ഉപഭോക്താക്കൾക്ക് കൂടുതൽ അവിസ്മരണീയമായ ബ്രാൻഡ് അനുഭവങ്ങൾ നൽകാൻ സഹായിക്കുന്നു.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 46, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 45, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt4", c: "opt1", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-47",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "A",
    courseOutcomes: [5, 6],
    questionType: "assertion-reason",
    difficulty: "Analytical",
    moduleId: "mod-4",
    relatedTopicId: "m4-retailing-wholesaling",
    stem:
      "Given below are two statements. One is labelled as Assertion (A) and other is labelled as Reason (R).\nAssertion (A): Pop-up stores are a permanent fixture in retailing.\nReason (R): Pop-up stores are temporary retail spaces used to promote products or test new markets.\nRead the statements and choose the correct option.",
    options: [
      { id: "opt1", text: "Both A and R are true, and R is the correct explanation of A" },
      { id: "opt2", text: "Both A and R are true, but R is not the correct explanation of A" },
      { id: "opt3", text: "A is true, but R is false" },
      { id: "opt4", text: "A is false, but R is true" }
    ],
    correctOptionId: "opt4",
    explanation:
      "Pop-up stores are by definition short-term/temporary retail spaces rather than permanent fixtures, so Assertion (A) is false and Reason (R) is true.",
    explanationMl:
      "പോപ്പ്-അപ്പ് സ്റ്റോറുകൾ താൽക്കാലിക വിൽപ്പന കേന്ദ്രങ്ങളാണ്, സ്ഥിരമായവയല്ല; അതിനാൽ A തെറ്റും R ശരിയുമാണ്.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 47, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 33, part: "B", marks: 2, optionMap: { a: "opt2", b: "opt4", c: "opt3", d: "opt1" } }
    ]
  },
  {
    id: "q-24900052-48",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "U",
    courseOutcomes: [5, 6],
    questionType: "assertion-reason",
    difficulty: "Intermediate",
    moduleId: "mod-4",
    relatedTopicId: "m4-retailing-wholesaling",
    stem:
      "Given below are two statements. One is labelled as Assertion (A) and other is labelled as Reason (R).\nAssertion (A): India's retail market is transitioning from unorganized to organized retail at a rapid pace.\nReason (R): Organized retail offers better infrastructure, technology, and customer service compared to unorganized retail.\nRead the statements and choose the correct option.",
    options: [
      { id: "opt1", text: "Both A and R are true, and R is the correct explanation of A" },
      { id: "opt2", text: "Both A and R are true, but R is not the correct explanation of A" },
      { id: "opt3", text: "A is true, but R is false" },
      { id: "opt4", text: "A is false, but R is true" }
    ],
    correctOptionId: "opt1",
    explanation:
      "Superior supply-chain infrastructure, billing/inventory technology, and standardized customer experience are key drivers behind the rapid shift toward organized retail in India.",
    explanationMl:
      "സംഘടിത റീട്ടെയിൽ നൽകുന്ന മികച്ച അടിസ്ഥാന സൗകര്യങ്ങളും സാങ്കേതികവിദ്യയും ഉപഭോക്തൃ സേവനവുമാണ് ഇന്ത്യയിലെ ഈ വേഗത്തിലുള്ള മാറ്റത്തിന് കാരണം.",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 48, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 31, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt4", c: "opt3", d: "opt2" } }
    ]
  },
  {
    id: "q-24900052-49",
    origin: "past-paper",
    sourceMeta: { ...EXAM_META, crossCheck: "subject-knowledge" },
    part: "B",
    marks: 2,
    learningDomain: "A",
    courseOutcomes: [2],
    questionType: "match",
    difficulty: "Analytical",
    moduleId: "mod-1",
    relatedTopicId: "m1-philosophies",
    stem:
      "Match the types of Demarketing with their correct descriptions:\n(A) General Demarketing - (1) Limiting demand among specific segments of the market\n(B) Selective Demarketing - (2) Reducing demand across all customers, regardless of segments\n(C) Ostensible Demarketing - (3) Creating a perception of scarcity to increase demand",
    options: [
      { id: "opt1", text: "A-2;B-1;C-3" },
      { id: "opt2", text: "A-1;B-2;C-3" },
      { id: "opt3", text: "A-3;B-1;C-2" },
      { id: "opt4", text: "A-2;B-3;C-1" }
    ],
    correctOptionId: "opt1",
    explanation:
      "General Demarketing lowers total demand across all customers (A-2); Selective Demarketing restricts demand in specific segments (B-1); Ostensible Demarketing projects artificial scarcity to boost desirability (C-3).",
    explanationMl:
      "ജനറൽ ഡിമാർക്കറ്റിംഗ് = എല്ലാവരിലും ആവശ്യം കുറയ്ക്കൽ (A-2); സെലക്ടീവ് = പ്രത്യേക വിഭാഗങ്ങളിൽ കുറയ്ക്കൽ (B-1); ഓസ്റ്റൻസിബിൾ = ദൗർലഭ്യബോധം സൃഷ്ടിച്ച് ഡിമാൻഡ് കൂട്ടൽ (C-3).",
    reviewStatus: "verified",
    seriesAppearances: [
      { series: "A", questionNumber: 49, part: "B", marks: 2, optionMap: { a: "opt1", b: "opt2", c: "opt3", d: "opt4" } },
      { series: "B", questionNumber: 25, part: "B", marks: 2, optionMap: { a: "opt3", b: "opt2", c: "opt4", d: "opt1" } }
    ]
  }
];
