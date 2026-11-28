export type Topic = {
  id: string;
  title: string;
  malayalam: string;
  intro: string;
  introEn: string;
  points: string[];
  pointsEn: string[];
  example: string;
  exampleEn: string;
  question: string;
  questionEn: string;
  practical?: boolean;
};

export type CourseModule = {
  id: number;
  title: string;
  titleMl: string;
  shortTitle: string;
  shortTitleMl: string;
  malayalam: string;
  description: string;
  descriptionMl: string;
  color: string;
  tags: string[];
  tagsMl: string[];
  topics: Topic[];
};

export type QuizQuestion = {
  question: string;
  questionEn: string;
  options: string[];
  optionsEn: string[];
  answer: number;
  explanation: string;
  explanationEn: string;
  topic: string;
};

export const modules: CourseModule[] = [
  {
    id: 1,
    title: "Marketing Management: Introduction & Developments",
    titleMl: "മാർക്കറ്റിംഗ് മാനേജ്‌മെന്റ്: ആമുഖവും വികാസങ്ങളും",
    shortTitle: "The marketing essentials",
    shortTitleMl: "മാർക്കറ്റിംഗിന്റെ അടിസ്ഥാനങ്ങൾ",
    malayalam: "മാർക്കറ്റിങ്ങിന്റെ ആദ്യ പടി",
    description: "Start with the basics. Build your marketing foundation.",
    descriptionMl: "അടിസ്ഥാന ആശയങ്ങളിൽ നിന്ന് തുടങ്ങി ശക്തമായ മാർക്കറ്റിംഗ് അടിത്തറ നിർമ്മിക്കാം.",
    color: "sage",
    tags: ["Fundamentals", "Marketing mix", "+5"],
    tagsMl: ["അടിസ്ഥാനങ്ങൾ", "മാർക്കറ്റിംഗ് മിക്സ്", "+5"],
    topics: [
      {
        id: "1.1",
        title: "Understanding Marketing",
        malayalam: "മാർക്കറ്റിങ് എന്താണ്?",
        intro:
          "ഉപഭോക്താവിന്റെ ആവശ്യങ്ങൾ കണ്ടെത്തി, അവ നിറവേറ്റുന്ന ഉൽപ്പന്നങ്ങളും സേവനങ്ങളും സൃഷ്ടിച്ച്, മൂല്യം കൈമാറുകയും ദീർഘകാല ബന്ധം വളർത്തുകയും ചെയ്യുന്ന പ്രക്രിയയാണ് മാർക്കറ്റിങ്. പരസ്യവും വിൽപ്പനയും ഇതിന്റെ ഭാഗങ്ങൾ മാത്രമാണ്; മാർക്കറ്റിങ് അവയിൽ ഒതുങ്ങുന്നില്ല.",
        introEn:
          "Marketing is the process of identifying customer needs, creating products and services that satisfy them, delivering value, and building long-term customer relationships. Advertising and selling are only parts of marketing — not the whole picture.",
        points: [
          "Needs, wants & demand — അടിസ്ഥാന ആവശ്യമാണ് need. അത് നിറവേറ്റാനുള്ള വ്യക്തിപരമായ ആഗ്രഹമാണ് want. വാങ്ങാനുള്ള ശേഷിയും സന്നദ്ധതയും കൂടിയ ആഗ്രഹമാണ് demand. വിശപ്പ് need, ബിരിയാണി വേണമെന്നത് want, വാങ്ങാൻ പണം കൂടിയുള്ളത് demand.",
          "Marketing vs selling — Selling നിലവിലുള്ള ഉൽപ്പന്നം വിറ്റഴിക്കാനും വിൽപ്പനയുടെ അളവ് കൂട്ടാനും ശ്രമിക്കുന്നു. Marketing ഉപഭോക്താവിന്റെ ആവശ്യത്തിൽ നിന്ന് ആരംഭിച്ച് അനുയോജ്യമായ ഉൽപ്പന്നം രൂപപ്പെടുത്തുന്നു. Selling-ന്റെ ശ്രദ്ധ ഇടപാടിലും marketing-ന്റെ ശ്രദ്ധ സംതൃപ്തിയിലും ദീർഘകാല ബന്ധത്തിലുമാണ്.",
          "Marketing management — ലക്ഷ്യവിപണി തിരഞ്ഞെടുക്കൽ, ഉപഭോക്താവിന് മൂല്യം സൃഷ്ടിക്കൽ, അത് അറിയിക്കൽ, വിതരണം ചെയ്യൽ എന്നിവ ആസൂത്രണം ചെയ്ത് നടപ്പാക്കുകയും നിയന്ത്രിക്കുകയും ചെയ്യുന്ന പ്രവർത്തനമാണ്. Market analysis, planning, implementation, control എന്നിവ പ്രധാന ഘട്ടങ്ങളാണ്.",
          "പ്രധാന പ്രവർത്തനങ്ങൾ — വിപണി ഗവേഷണം, ഉൽപ്പന്ന ആസൂത്രണം, branding, packaging, pricing, promotion, distribution, after-sales service എന്നിവ. ഓരോ പ്രവർത്തനവും മറ്റുള്ളവയുമായി ബന്ധപ്പെട്ടു പ്രവർത്തിക്കണം.",
          "പ്രാധാന്യം — ഉപഭോക്താവിന് അനുയോജ്യമായ തിരഞ്ഞെടുപ്പുകൾ ലഭിക്കുന്നു; സ്ഥാപനത്തിന് വരുമാനവും സ്ഥിരമായ ബന്ധങ്ങളും ലഭിക്കുന്നു. ആവശ്യങ്ങൾ തിരിച്ചറിയുന്നത് നവീകരണത്തിനും തൊഴിൽ സൃഷ്ടിക്കും സഹായിക്കുന്നു. എന്നാൽ അമിത ഉപഭോഗം പ്രോത്സാഹിപ്പിക്കാതെ സാമൂഹിക ഉത്തരവാദിത്വം പാലിക്കണം."
        ],
        pointsEn: [
          "Needs, wants & demand — A need is a basic human requirement. A want is a specific desire shaped by culture and personality. Demand is a want backed by the ability and willingness to pay. Hunger is a need, wanting biryani is a want, and having money to buy it creates demand.",
          "Marketing vs selling — Selling focuses on pushing existing products and increasing sales volume. Marketing starts with customer needs and shapes the right offering. Selling focuses on the transaction; marketing focuses on satisfaction and long-term relationships.",
          "Marketing management — The art and science of choosing target markets and planning, implementing, and controlling programmes to create, communicate, and deliver superior customer value. Core stages are analysis, planning, implementation, and control.",
          "Key functions — Market research, product planning, branding, packaging, pricing, promotion, distribution, and after-sales service. Every function must work in alignment with the others.",
          "Importance — Customers get choices suited to their needs; firms earn sustainable revenue and trust. Identifying needs drives innovation and employment while encouraging responsible consumption."
        ],
        example:
          "ഒരു കോളേജ് കാന്റീൻ വിദ്യാർത്ഥികളോട് അഭിപ്രായം ചോദിച്ച് കുറഞ്ഞ വിലയിലുള്ള ആരോഗ്യകരമായ lunch combo തുടങ്ങുന്നു. ആവശ്യങ്ങൾ കണ്ടെത്തുന്നതുമുതൽ feedback അനുസരിച്ച് മെനു മാറ്റുന്നതുവരെ marketing ആണ്. കൗണ്ടറിൽ ഭക്ഷണം കൈമാറി പണം വാങ്ങുന്നത് selling ആണ്.",
        exampleEn:
          "A college canteen asks students what they prefer and launches an affordable, healthy lunch combo. Everything from researching student needs to adjusting the menu using feedback is marketing; handing over food at the counter for payment is selling.",
        question: "Marketing-ഉം selling-ഉം തമ്മിലുള്ള വ്യത്യാസങ്ങൾ ഉദാഹരണസഹിതം വിശദീകരിക്കുക.",
        questionEn: "Explain the differences between marketing and selling with an example."
      },
      {
        id: "1.2",
        title: "The Marketing Environment",
        malayalam: "മാർക്കറ്റിങ് പരിസ്ഥിതി",
        intro:
          "സ്ഥാപനത്തിന്റെ വിപണന തീരുമാനങ്ങളെ സ്വാധീനിക്കുന്ന സ്ഥാപനത്തിനകത്തും പുറത്തുമുള്ള ഘടകങ്ങളാണ് marketing environment. ഇവ നിരീക്ഷിക്കുന്നത് അവസരങ്ങൾ കണ്ടെത്താനും ഭീഷണികൾക്ക് തയ്യാറെടുക്കാനും സഹായിക്കുന്നു.",
        introEn:
          "The marketing environment consists of internal and external forces that influence an organization's marketing decisions. Monitoring these forces helps spot opportunities early and prepare for threats.",
        points: [
          "Micro environment — കമ്പനി, suppliers, marketing intermediaries, customers, competitors, publics എന്നിവ നേരിട്ട് സ്ഥാപനവുമായി ഇടപെടുന്നു. വിതരണക്കാരന്റെ വില വർധന ഉൽപ്പന്നത്തിന്റെ ചെലവും വിലനിർണ്ണയവും ബാധിക്കും.",
          "Macro environment — ജനസംഖ്യ, സമ്പദ്‌വ്യവസ്ഥ, പ്രകൃതി, സാങ്കേതികവിദ്യ, രാഷ്ട്രീയ-നിയമ വ്യവസ്ഥ, സാമൂഹിക-സാംസ്കാരിക ഘടകങ്ങൾ എന്നിവ വിശാലമായ ശക്തികളാണ്. ഒരു സ്ഥാപനത്തിന് ഇവയെ പൂർണമായി നിയന്ത്രിക്കാനാവില്ല.",
          "തീരുമാനങ്ങളിലെ സ്വാധീനം — പണപ്പെരുപ്പം വന്നാൽ ചെറിയ pack-കളും value pricing-ഉം പരിഗണിക്കാം. ഡിജിറ്റൽ ഉപയോഗം വർധിക്കുമ്പോൾ online distribution ആവശ്യമായി വരാം. ഉപഭോക്തൃ സംരക്ഷണനിയമങ്ങൾ label, claim, refund policy എന്നിവയെ ബാധിക്കും.",
          "Environmental scanning — വിവരങ്ങൾ ശേഖരിക്കുക, പ്രവണതകൾ വിലയിരുത്തുക, അവസരങ്ങളും ഭീഷണികളും കണ്ടെത്തുക, തന്ത്രം പുതുക്കുക. എല്ലാ ബാഹ്യ മാറ്റങ്ങളും ഭീഷണിയല്ല; പുതിയ ആവശ്യങ്ങൾ ഒരു അവസരവുമാകാം."
        ],
        pointsEn: [
          "Micro environment — Actors close to the firm that directly affect its ability to serve customers: the company, suppliers, marketing intermediaries, customers, competitors, and publics. A supplier price hike directly affects product cost and pricing.",
          "Macro environment — Broader societal forces: demographic, economic, natural, technological, political-legal, and socio-cultural factors. An individual firm cannot fully control them.",
          "Impact on decisions — Inflation may call for smaller packs and value pricing; rising smartphone adoption calls for digital channels; consumer protection laws govern labels, claims, and refund policies.",
          "Environmental scanning — Gather market intelligence, assess emerging trends, separate opportunities from threats, and adapt strategies. Not every external shift is a threat — new needs create new openings."
        ],
        example:
          "കേരളത്തിൽ മഴക്കാലത്ത് ഒരു ചെരുപ്പ് കട water-resistant footwear കൂടുതൽ സ്റ്റോക്ക് ചെയ്യുന്നത് പ്രകൃതിപരിസ്ഥിതിയോടുള്ള പ്രതികരണമാണ്. സമീപത്ത് പുതിയ കട വരുമ്പോൾ സേവനം മെച്ചപ്പെടുത്തുന്നത് micro environment-നോടുള്ള പ്രതികരണമാണ്.",
        exampleEn:
          "A footwear store in Kerala stocking extra water-resistant sandals during the monsoon responds to the natural macro environment. Upgrading customer service when a rival shop opens nearby responds to the micro environment.",
        question: "Micro, macro environment ഘടകങ്ങൾ ബിസിനസ് തീരുമാനങ്ങളെ എങ്ങനെ സ്വാധീനിക്കുന്നു?",
        questionEn: "How do micro and macro environmental factors influence business decisions?"
      },
      {
        id: "1.3",
        title: "Marketing 1.0 to 5.0",
        malayalam: "മാർക്കറ്റിങ്ങിന്റെ മാറുന്ന ലോകം",
        intro:
          "മാർക്കറ്റിങ് ഉൽപ്പന്നകേന്ദ്രിത സമീപനത്തിൽ നിന്ന് ഉപഭോക്താവ്, മൂല്യങ്ങൾ, ഡിജിറ്റൽ ബന്ധങ്ങൾ, മനുഷ്യകേന്ദ്രിത സാങ്കേതികവിദ്യ എന്നിവയിലേക്കു വികസിച്ചു. 1.0 മുതൽ 5.0 വരെയുള്ള ആശയങ്ങൾ ഈ മാറ്റം മനസ്സിലാക്കാനുള്ള ചട്ടക്കൂടുകളാണ്; എല്ലാ സ്ഥാപനങ്ങളും ഒരേ സമയം ഒരേ ഘട്ടത്തിലല്ല.",
        introEn:
          "Marketing evolved from a product-centric focus to customer satisfaction, values, digital connectivity, and human-centric technology. Marketing 1.0 to 5.0 is a framework for understanding this shift — not every business sits at the same stage.",
        points: [
          "Marketing 1.0 & 2.0 — 1.0 ഉൽപ്പന്നകേന്ദ്രിതമാണ്: മികച്ച ഉൽപ്പന്നം വലിയ തോതിൽ നിർമ്മിച്ച് വിൽക്കുക. 2.0 ഉപഭോക്തൃകേന്ദ്രിതമാണ്: വ്യത്യസ്ത ആവശ്യങ്ങൾ മനസ്സിലാക്കി segmentation, targeting, positioning വഴി സംതൃപ്തി നൽകുക.",
          "Marketing 3.0 — ഉപഭോക്താവിനെ വാങ്ങുന്നയാളായി മാത്രമല്ല, മൂല്യങ്ങളും സാമൂഹിക ആശങ്കകളും ഉള്ള വ്യക്തിയായി കാണുന്നു. സ്ഥാപനത്തിന്റെ സാമൂഹിക-പരിസ്ഥിതി ഉത്തരവാദിത്വവും ലക്ഷ്യവും പ്രാധാന്യമാകുന്നു.",
          "Marketing 4.0 — online-ഉം offline-ഉം ബന്ധിപ്പിക്കുന്ന സമീപനം. Social media, customer communities, reviews, omnichannel experiences എന്നിവ വാങ്ങൽയാത്രയെ സ്വാധീനിക്കുന്നു.",
          "Marketing 5.0 — മനുഷ്യരുടെ ആവശ്യങ്ങൾ നിറവേറ്റാൻ AI, data analytics, automation തുടങ്ങിയ സാങ്കേതികവിദ്യകൾ ഉപയോഗിക്കുന്നു. Personalisation-നൊപ്പം സ്വകാര്യത, ഡാറ്റയുടെ ഗുണമേന്മ, മനുഷ്യ മേൽനോട്ടം എന്നിവയും പ്രധാനമാണ്.",
          "Technology impact — വിവരശേഖരണവും ആശയവിനിമയവും വേഗത്തിലാകുന്നു; customer experience വ്യക്തിഗതമാക്കാം. അതേസമയം digital divide, data misuse, algorithmic bias തുടങ്ങിയ അപകടങ്ങൾ നിയന്ത്രിക്കണം."
        ],
        pointsEn: [
          "Marketing 1.0 & 2.0 — 1.0 is product-centric: build standardized goods efficiently at scale. 2.0 is customer-centric: understand diverse buyer needs and deliver satisfaction via segmentation, targeting, and positioning.",
          "Marketing 3.0 — Views customers as whole human beings with values, emotions, and social concerns. Brand purpose, ethics, and environmental responsibility take center stage.",
          "Marketing 4.0 — Bridges online and offline touchpoints. Social media, peer reviews, communities, and omnichannel journeys shape how customers discover and advocate for brands.",
          "Marketing 5.0 — Applies technology like AI, data analytics, and automation to mimic human empathy and enhance customer value. Requires strict attention to data privacy, quality, and human oversight.",
          "Technology impact — Speeds up market research, communication, and personalization while requiring safeguards against digital divides, data misuse, and algorithmic bias."
        ],
        example:
          "ഒരു വസ്ത്രക്കട എല്ലാവർക്കും ഒരേ വസ്ത്രം വിൽക്കുന്നതിൽ നിന്ന് വ്യത്യസ്ത customer groups-നുള്ള collections, sustainable sourcing, online–offline shopping, data-based recommendations എന്നിവയിലേക്ക് മാറുന്നത് ഈ ആശയങ്ങൾ വിശദീകരിക്കാൻ ഉപയോഗിക്കാം.",
        exampleEn:
          "An apparel brand moving from selling one uniform style to tailored collections, sustainable fabrics, seamless online-and-store shopping, and smart size recommendations illustrates this evolution.",
        question: "Marketing 1.0 മുതൽ 5.0 വരെയുള്ള പരിണാമവും സാങ്കേതികവിദ്യയുടെ സ്വാധീനവും വിശദീകരിക്കുക.",
        questionEn: "Explain the evolution from Marketing 1.0 to 5.0 and the impact of technology."
      },
      {
        id: "1.4",
        title: "New-age Marketing Concepts",
        malayalam: "പുതിയ മാർക്കറ്റിങ് സമീപനങ്ങൾ",
        intro:
          "എല്ലാ സാഹചര്യങ്ങളിലും ആവശ്യകത കൂട്ടുക മാത്രമല്ല marketing-ന്റെ ലക്ഷ്യം. ആവശ്യം നിയന്ത്രിക്കാനും കുറഞ്ഞ ചെലവിൽ ശ്രദ്ധ നേടാനും സാമൂഹിക കാരണങ്ങളെ പിന്തുണയ്ക്കാനും വ്യത്യസ്ത സമീപനങ്ങൾ ഉപയോഗിക്കുന്നു.",
        introEn:
          "Marketing is not always about maximizing demand. Organizations also use specialized approaches to moderate demand, win attention on lean budgets, or connect purchases to social causes.",
        points: [
          "Demarketing — ആവശ്യകത താൽക്കാലികമായോ സ്ഥിരമായോ കുറയ്ക്കാനുള്ള ശ്രമം. ലഭ്യതക്കുറവ്, ശേഷിപരിമിതി, ആരോഗ്യ-സാമൂഹിക കാരണങ്ങൾ എന്നിവ ഇതിന് കാരണമാകാം. ജലക്ഷാമസമയത്തെ ജലോപയോഗ നിയന്ത്രണ സന്ദേശം ഉദാഹരണമാണ്.",
          "Remarketing — പരമ്പരാഗത അർത്ഥത്തിൽ കുറഞ്ഞുവരുന്ന demand പുനരുജ്ജീവിപ്പിക്കൽ. Digital marketing-ൽ മുമ്പ് website സന്ദർശിച്ചവരുമായി വീണ്ടും ബന്ധപ്പെടുന്ന പരസ്യരീതിയെയും ഈ പദം സൂചിപ്പിക്കുന്നു. ഉത്തരത്തിൽ ഏത് അർത്ഥമാണെന്ന് വ്യക്തമാക്കണം.",
          "Guerrilla marketing — കുറഞ്ഞ ബജറ്റിൽ അസാധാരണവും സൃഷ്ടിപരവുമായ പ്രവർത്തനങ്ങളിലൂടെ ശ്രദ്ധ നേടൽ. അനുവാദമില്ലാത്ത ഇടപെടലോ പൊതുജനങ്ങൾക്ക് ബുദ്ധിമുട്ടോ ഉണ്ടാകരുത്.",
          "Ambush marketing — ഔദ്യോഗിക sponsor അല്ലാതിരുന്നിട്ടും ഒരു പരിപാടിയുമായി ബന്ധമുണ്ടെന്ന തോന്നൽ സൃഷ്ടിച്ച് നേട്ടം നേടൽ. ഇത് sponsorship അവകാശങ്ങളുമായി ബന്ധപ്പെട്ട നിയമപരവും നൈതികവുമായ പ്രശ്നങ്ങൾ സൃഷ്ടിക്കാം.",
          "Cause-related marketing — വിൽപ്പനയെയോ campaign-നെയോ ഒരു സാമൂഹിക കാരണവുമായി ബന്ധിപ്പിക്കൽ. സംഭാവനയുടെ തുകയും നിബന്ധനകളും വ്യക്തമായിരിക്കണം; തെളിവില്ലാത്ത സാമൂഹിക അവകാശവാദങ്ങൾ ഒഴിവാക്കണം."
        ],
        pointsEn: [
          "Demarketing — Deliberate effort to reduce demand temporarily or permanently due to scarcity, capacity limits, or public health goals (e.g., water conservation campaigns during summer shortages).",
          "Remarketing — Traditionally means reviving declining demand; in digital marketing, it also refers to re-engaging previous website visitors with targeted ads. Clarify both senses in exam answers.",
          "Guerrilla marketing — Using unconventional, high-creativity, low-budget tactics to earn memorable attention without causing public nuisance or trespassing.",
          "Ambush marketing — Associating a brand with a major event without being an official sponsor, which can raise serious legal and ethical trademark issues.",
          "Cause-related marketing — Linking product sales or campaigns to a charitable or social cause. Terms and contribution amounts must be transparent rather than vague claims."
        ],
        example:
          "‘ഓരോ notebook വിൽപ്പനയ്ക്കും ₹5 ലൈബ്രറി പദ്ധതിയിലേക്ക്’ എന്ന വ്യക്തമായ campaign cause-related marketing ആണ്. ഇത് donation നിബന്ധനകൾ വ്യക്തമാക്കാത്ത ഒരു പരസ്യത്തിൽ നിന്ന് വ്യത്യസ്തമാണ്.",
        exampleEn:
          "A campaign stating '₹5 from every notebook goes to a rural library fund' is transparent cause-related marketing — unlike vague ads that promise support without measurable terms.",
        question: "Demarketing, remarketing, guerrilla, ambush, cause-related marketing എന്നിവ ഉദാഹരണങ്ങളോടെ വിശദീകരിക്കുക.",
        questionEn: "Explain demarketing, remarketing, guerrilla, ambush, and cause-related marketing with examples."
      },
      {
        id: "1.5",
        title: "The Value Chain",
        malayalam: "മൂല്യശൃംഖല",
        intro:
          "ഒരു ഉൽപ്പന്നത്തിനോ സേവനത്തിനോ മൂല്യം കൂട്ടുന്ന സ്ഥാപനത്തിന്റെ പ്രവർത്തനങ്ങളുടെ ശൃംഖലയാണ് value chain. ഓരോ പ്രവർത്തനത്തിലും ചെലവ് കുറയ്ക്കാനും വ്യത്യസ്തത സൃഷ്ടിക്കാനുമുള്ള അവസരങ്ങൾ കണ്ടെത്തുകയാണ് value chain analysis-ന്റെ ലക്ഷ്യം.",
        introEn:
          "Michael Porter's value chain maps the internal activities a firm performs to design, produce, market, deliver, and support its product. Analyzing each activity reveals ways to lower costs or create stronger differentiation.",
        points: [
          "Inbound logistics — അസംസ്കൃത വസ്തുക്കൾ സ്വീകരിക്കൽ, സംഭരണം, inventory നിയന്ത്രണം എന്നിവ. സമയബന്ധിതമായ input ലഭ്യത ഉൽപ്പാദന തടസ്സങ്ങൾ കുറയ്ക്കുന്നു.",
          "Operations & outbound logistics — Operations inputs-നെ ഉൽപ്പന്നമായി മാറ്റുന്നു. Outbound logistics തയ്യാറായ ഉൽപ്പന്നത്തിന്റെ സംഭരണം, order processing, ഉപഭോക്താവിലേക്കുള്ള വിതരണം എന്നിവയാണ്.",
          "Marketing, sales & service — ഉൽപ്പന്നത്തിന്റെ മൂല്യം അറിയിക്കൽ, വാങ്ങൽ സൗകര്യമൊരുക്കൽ, installation, repair, customer support എന്നിവ. വിൽപ്പനയ്ക്കുശേഷവും മൂല്യം സൃഷ്ടിക്കപ്പെടുന്നു.",
          "Support activities — Procurement, technology development, human resource management, firm infrastructure എന്നിവ primary activities-നെ പിന്തുണയ്ക്കുന്നു. Primary-യും support-ഉം തമ്മിലുള്ള ബന്ധം മെച്ചപ്പെടുത്തുന്നതാണ് സമഗ്രമായ നേട്ടത്തിന് സഹായിക്കുന്നത്."
        ],
        pointsEn: [
          "Inbound logistics — Receiving, storing, and managing raw materials and inventory. Reliable input handling prevents production bottlenecks.",
          "Operations & outbound logistics — Operations transform inputs into finished products; outbound logistics covers warehousing, order processing, and delivering finished goods to buyers.",
          "Marketing, sales & service — Communicating value, enabling purchase, and delivering installation, repair, and customer support. Value creation continues well after the sale.",
          "Support activities — Procurement, technology development, human resource management, and firm infrastructure reinforce primary activities. Strong linkages across both layers build competitive advantage."
        ],
        example:
          "ഒരു ബേക്കറിയിൽ മാവ് വാങ്ങി സംഭരിക്കൽ inbound logistics; bread നിർമ്മാണം operations; കടകളിലേക്ക് എത്തിക്കൽ outbound logistics; offers അറിയിക്കൽ marketing; പരാതി പരിഹരിക്കൽ service ആണ്.",
        exampleEn:
          "In a bakery, receiving and storing flour is inbound logistics; baking bread is operations; delivering loaves to stores is outbound logistics; running offers is marketing; and handling feedback is service.",
        question: "Value chain-ന്റെ അഞ്ച് primary activities വിശദീകരിക്കുക.",
        questionEn: "Explain the five primary activities of the value chain."
      },
      {
        id: "1.6",
        title: "The Marketing Mix",
        malayalam: "മാർക്കറ്റിങ് മിക്സ്: 4 Ps",
        intro:
          "ലക്ഷ്യവിപണിയെ സേവിക്കാൻ ഒരു സ്ഥാപനം ചേർത്ത് ഉപയോഗിക്കുന്ന നിയന്ത്രിക്കാവുന്ന marketing ഘടകങ്ങളുടെ കൂട്ടമാണ് marketing mix. Product, Price, Place, Promotion എന്ന നാല് ഘടകങ്ങൾ പരസ്പരം പൊരുത്തപ്പെടണം.",
        introEn:
          "The marketing mix is the set of controllable tactical tools — Product, Price, Place, and Promotion — that a firm blends to create the desired response in its target market. All four elements must reinforce one another.",
        points: [
          "Product — ഉപഭോക്താവിന് നൽകുന്ന ഗുണങ്ങൾ, quality, design, brand, packaging, services എന്നിവ. ഒരു സാധനം മാത്രമല്ല; അത് പരിഹരിക്കുന്ന പ്രശ്നവും ലഭിക്കുന്ന അനുഭവവുമാണ് പ്രധാനമാകുന്നത്.",
          "Price — വാങ്ങാൻ നൽകേണ്ട പണവും ബന്ധപ്പെട്ട നിബന്ധനകളും. ചെലവ്, perceived value, demand, competition, സ്ഥാപനലക്ഷ്യം എന്നിവ കണക്കിലെടുക്കണം.",
          "Place & promotion — Place ഉൽപ്പന്നം എവിടെ, എങ്ങനെ ലഭ്യമാക്കുന്നു എന്നതാണ്. Promotion പരസ്യം, personal selling, sales promotion തുടങ്ങിയവ വഴി മൂല്യം അറിയിക്കുന്നു.",
          "Mix-നെ സ്വാധീനിക്കുന്ന ഘടകങ്ങൾ — ലക്ഷ്യഉപഭോക്താവ്, budget, product life cycle, മത്സരാവസ്ഥ, നിയമങ്ങൾ, distribution സൗകര്യങ്ങൾ എന്നിവ. Services-ൽ people, process, physical evidence ഉൾപ്പെടുത്തിയ 7 Ps സമീപനവും ഉപയോഗിക്കുന്നു."
        ],
        pointsEn: [
          "Product — Goods, quality, features, design, branding, packaging, and services offered to satisfy a need. Customers buy solutions and experiences, not just physical items.",
          "Price — The amount customers pay plus discounts, credit, and payment terms. Shaped by cost, perceived value, demand, competition, and company objectives.",
          "Place & promotion — Place ensures the product is accessible at the right time and location; promotion communicates benefits through advertising, personal selling, sales promotion, and PR.",
          "Factors & 7 Ps — Target audience, budget, product life cycle stage, competition, regulations, and channel availability shape the mix. Services add People, Process, and Physical Evidence (7 Ps)."
        ],
        example:
          "ഒരു campus café-യുടെ product affordable coffee, price ₹40, place കോളേജിനടുത്തുള്ള counter, promotion student combo offer എന്നിങ്ങനെയാകാം. Premium price നിശ്ചയിച്ചിട്ട് മോശം service നൽകുന്നത് mix-ലെ പൊരുത്തക്കേടാണ്.",
        exampleEn:
          "For a campus café: Product is fresh coffee, Price is ₹40, Place is a counter near the gate, and Promotion is a student combo offer. Charging a premium price with poor service creates a mismatch in the mix.",
        question: "Marketing mix-ന്റെ ഘടകങ്ങളും അതിനെ സ്വാധീനിക്കുന്ന കാര്യങ്ങളും വിശദീകരിക്കുക.",
        questionEn: "Explain the elements of the marketing mix and the factors influencing it."
      },
      {
        id: "1.7",
        title: "Field Study: Marketing in Real Life",
        malayalam: "പഠിച്ചത് പ്രയോഗിക്കാം",
        practical: true,
        intro:
          "സമീപത്തെ ഒരു സ്ഥാപനത്തിന്റെ marketing സമീപനം പഠിച്ച് ആശയങ്ങളെ യാഥാർത്ഥ്യവുമായി ബന്ധിപ്പിക്കുന്ന പ്രവർത്തനമാണിത്. താഴെയുള്ളത് ഒരു നിർദ്ദേശിത പഠനരീതിയാണ്; തയ്യാറായ field-study ഫലങ്ങളല്ല.",
        introEn:
          "A hands-on activity to observe how a local business applies marketing concepts in practice. The steps below outline a structured study method rather than pre-filled field results.",
        points: [
          "ലക്ഷ്യവും സ്ഥാപനവും — ഒരു café, bakery, supermarket പോലുള്ള സ്ഥാപനം തിരഞ്ഞെടുക്കുക. ഉപഭോക്താവിന്റെ ആവശ്യങ്ങൾ എങ്ങനെ കണ്ടെത്തുന്നു, 4 Ps എങ്ങനെ ഉപയോഗിക്കുന്നു എന്നിവ പഠനലക്ഷ്യമായി നിശ്ചയിക്കുക.",
          "വിവരശേഖരണം — അനുമതിയോടെ ഉടമയെയും കുറച്ച് ഉപഭോക്താക്കളെയും അഭിമുഖം ചെയ്യുക. വില, ഉൽപ്പന്നങ്ങൾ, customer service, promotion എന്നിവ നിരീക്ഷിക്കുക. വ്യക്തിവിവരങ്ങൾ അനാവശ്യമായി ശേഖരിക്കരുത്.",
          "വിശകലനം — Product, selling, marketing, societal orientation എന്നിവയിൽ ഏതാണ് പ്രകടമാകുന്നതെന്ന് തെളിവുകൾ സഹിതം വിലയിരുത്തുക. Digital payment, online orders, സാമൂഹികമാറ്റങ്ങൾ എന്നിവയുടെ സ്വാധീനം ഉൾപ്പെടുത്തുക.",
          "Report format — Introduction, objectives, method, observations, marketing mix analysis, findings, suggestions, limitations, sources എന്ന ക്രമത്തിൽ എഴുതുക. ചെറിയ sample-ന്റെ നിഗമനങ്ങൾ മുഴുവൻ വിപണിയിലേക്കും പൊതുവാക്കരുത്."
        ],
        pointsEn: [
          "Objective & site selection — Pick a nearby café, bakery, or supermarket. Set clear objectives: how customer needs are understood and how the 4 Ps operate on the ground.",
          "Data collection — With permission, interview the owner and a few customers. Observe pricing, assortment, service, and promotions without collecting unnecessary personal data.",
          "Analysis — Evaluate which orientation (product, selling, marketing, or societal) is visible, backed by evidence. Note digital payments, online ordering, and local trends.",
          "Report structure — Organize into Introduction, Objectives, Method, Observations, 4 Ps Analysis, Findings, Suggestions, Limitations, and Sources without over-generalizing from a small sample."
        ],
        example:
          "കോളേജിനടുത്തുള്ള juice shop-ൽ വിദ്യാർത്ഥികൾക്ക് വിലയും വേഗത്തിലുള്ള സേവനവും പ്രധാനമാണോ എന്ന് അന്വേഷിക്കാം. ലഭിച്ച മറുപടികൾ അടിസ്ഥാനമാക്കി combo pricing അല്ലെങ്കിൽ pre-order സൗകര്യം നിർദ്ദേശിക്കാം.",
        exampleEn:
          "At a juice shop near college, ask whether students value low prices or faster counter service most, then recommend combo pricing or WhatsApp pre-ordering based on real responses.",
        question: "ഒരു പ്രാദേശിക സ്ഥാപനത്തിന്റെ marketing orientation-ഉം marketing mix-ഉം വിലയിരുത്തുന്ന field-study report തയ്യാറാക്കുക.",
        questionEn: "Prepare a field-study report evaluating the marketing orientation and marketing mix of a local business."
      }
    ]
  },
  {
    id: 2,
    title: "STP of Marketing & Product Mix",
    titleMl: "STP മാർക്കറ്റിംഗും പ്രൊഡക്റ്റ് മിക്സും",
    shortTitle: "Find your people. Build your product.",
    shortTitleMl: "ലക്ഷ്യവിപണിയും ഉൽപ്പന്ന തന്ത്രവും",
    malayalam: "ശരിയായ ആളുകൾ, ശരിയായ ഉൽപ്പന്നം",
    description: "Know your audience. Make something they actually want.",
    descriptionMl: "ഉപഭോക്താവിനെ തിരിച്ചറിഞ്ഞ് അവർക്ക് യഥാർത്ഥത്തിൽ വേണ്ട ഉൽപ്പന്നങ്ങൾ ഒരുക്കാം.",
    color: "peach",
    tags: ["STP", "Consumer behaviour", "+5"],
    tagsMl: ["STP", "ഉപഭോക്തൃ പെരുമാറ്റം", "+5"],
    topics: [
      {
        id: "2.1",
        title: "Market Segmentation",
        malayalam: "വിപണി വിഭജനം",
        intro:
          "സമാന ആവശ്യങ്ങളോ സ്വഭാവങ്ങളോ ഉള്ള ഉപഭോക്താക്കളെ വ്യത്യസ്ത ഗ്രൂപ്പുകളായി തിരിക്കുന്നതാണ് market segmentation. എല്ലാവരെയും ഒരേ രീതിയിൽ സമീപിക്കുന്നതിനുപകരം ഓരോ വിഭാഗത്തിനും യോജിച്ച മൂല്യം നൽകാൻ ഇത് സഹായിക്കുന്നു.",
        introEn:
          "Market segmentation divides a broad market into distinct groups of buyers with similar needs, characteristics, or behaviors who may require separate marketing strategies or offerings.",
        points: [
          "ആവശ്യകത — ഉപഭോക്താക്കളുടെ വരുമാനം, ജീവിതശൈലി, ഉപയോഗരീതി എന്നിവ വ്യത്യസ്തമാണ്. Segmentation പരിമിതമായ വിഭവങ്ങൾ ഫലപ്രദമായി വിനിയോഗിക്കാനും അനുയോജ്യമായ product, price, communication തിരഞ്ഞെടുക്കാനും സഹായിക്കുന്നു.",
          "Geographic & demographic — സ്ഥലം, കാലാവസ്ഥ, നഗരം/ഗ്രാമം എന്നിവ geographic bases ആണ്. പ്രായം, വരുമാനം, തൊഴിൽ, കുടുംബവലുപ്പം തുടങ്ങിയവ demographic bases ആണ്. ഇവ ഉപയോഗപ്രദമാണെങ്കിലും വ്യക്തികളെ stereotypes-ൽ ഒതുക്കരുത്.",
          "Psychographic & behavioural — ജീവിതശൈലി, മൂല്യങ്ങൾ, personality എന്നിവ psychographic bases ആണ്. Usage rate, benefits sought, loyalty, purchase occasion എന്നിവ behavioural bases ആണ്.",
          "Effective segmentation — വിഭാഗം measurable, substantial, accessible, differentiable, actionable ആയിരിക്കണം. അതായത് തിരിച്ചറിയാനും അളക്കാനും എത്തിച്ചേരാനും പ്രത്യേക തന്ത്രത്തിലൂടെ സേവിക്കാനും കഴിയണം."
        ],
        pointsEn: [
          "Why segment — Buyers vary widely in income, habits, and needs. Segmentation helps firms deploy limited budgets efficiently and craft relevant products, prices, and messages.",
          "Geographic & demographic — Geographic factors include region, climate, and urban/rural location. Demographic factors include age, income, occupation, and family size — useful as baselines without stereotyping.",
          "Psychographic & behavioural — Psychographics group buyers by lifestyle, values, and personality. Behavioural segmentation groups by usage rate, benefits sought, loyalty status, and purchase occasion.",
          "Criteria for effectiveness — Segments must be measurable, substantial, accessible, differentiable, and actionable so the firm can realistically reach and serve them."
        ],
        example:
          "ഒരു footwear brand ഓട്ടക്കാർക്ക് running shoes, ഓഫീസിൽ പോകുന്നവർക്ക് formal shoes, യാത്രക്കാർക്ക് trekking shoes നൽകുന്നു. ഇവിടെ benefits sought അടിസ്ഥാനമാക്കിയ segmentation കാണാം.",
        exampleEn:
          "A footwear brand designs cushioned running shoes for athletes, formal leather shoes for office-goers, and sturdy boots for trekkers — a clear example of benefit-sought segmentation.",
        question: "Market segmentation-ന്റെ ആവശ്യകതയും പ്രധാന bases-ഉം വിശദീകരിക്കുക.",
        questionEn: "Explain the need for market segmentation and its major bases."
      },
      {
        id: "2.2",
        title: "Targeting Strategies",
        malayalam: "ലക്ഷ്യവിപണി തിരഞ്ഞെടുക്കൽ",
        intro:
          "തിരിച്ചറിഞ്ഞ segments വിലയിരുത്തി ഏതൊക്കെയാണ് സേവിക്കേണ്ടതെന്ന് തീരുമാനിക്കുന്നതാണ് targeting. Segment-ന്റെ വലുപ്പം മാത്രമല്ല, വളർച്ച, മത്സരം, profitability, സ്ഥാപനത്തിന്റെ ശേഷി എന്നിവയും പരിശോധിക്കണം.",
        introEn:
          "Targeting evaluates each segment's attractiveness — size, growth, competition, profitability, and fit with company resources — and selects which segment(s) to enter.",
        points: [
          "Undifferentiated marketing — മുഴുവൻ വിപണിക്കും ഒരേ offer-ഉം marketing mix-ഉം. Scale മൂലം ചെലവ് കുറയാം; എന്നാൽ പ്രത്യേക ആവശ്യങ്ങൾ അവഗണിക്കപ്പെടാം.",
          "Differentiated marketing — പല segments-നും വ്യത്യസ്ത offers. കൂടുതൽ customer fit ലഭിക്കാം; product development-നും promotion-നും ചെലവ് കൂടും.",
          "Concentrated marketing — ഒരു ചെറിയ പ്രത്യേക segment-ൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്നു. പരിമിത വിഭവമുള്ള സ്ഥാപനങ്ങൾക്ക് അനുയോജ്യമാകാം; ഒരു segment-നെ ആശ്രയിക്കുന്ന അപകടമുണ്ട്.",
          "Micromarketing — local groups അല്ലെങ്കിൽ വ്യക്തികളുടെ ആവശ്യത്തിന് അനുയോജ്യമായ offer. Personalisation ഗുണകരമെങ്കിലും data privacy-യും ചെലവും ശ്രദ്ധിക്കണം. തിരഞ്ഞെടുപ്പ് കമ്പനിയുടെ വിഭവങ്ങളോടും ലക്ഷ്യങ്ങളോടും പൊരുത്തപ്പെടണം."
        ],
        pointsEn: [
          "Undifferentiated (mass) marketing — Targets the whole market with a single offer. Saves production and promotion costs through scale, though specialized needs go unmet.",
          "Differentiated marketing — Targets multiple segments with tailored offers for each. Improves market fit and total sales, at higher product and marketing costs.",
          "Concentrated (niche) marketing — Focuses resources on one specific segment. Ideal for smaller firms seeking strong positioning, though reliant on one market niche.",
          "Micromarketing — Tailors products and campaigns to local groups or individuals. Boosts relevance while demanding careful management of costs and customer data privacy."
        ],
        example:
          "ഒരു ചെറിയ bakery gluten-free products ആവശ്യമുള്ള വിഭാഗത്തിൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്നത് concentrated targeting-ന്റെ സാങ്കൽപ്പിക ഉദാഹരണമാണ്. എല്ലാ ആരോഗ്യാവകാശവാദങ്ങൾക്കും തെളിവ് വേണം.",
        exampleEn:
          "A small neighborhood bakery focusing exclusively on verified gluten-free bakes illustrates concentrated targeting — every nutritional claim must be backed by proper testing.",
        question: "നാല് targeting strategies-ന്റെ ഗുണങ്ങളും പരിമിതികളും താരതമ്യം ചെയ്യുക.",
        questionEn: "Compare the advantages and limitations of the four targeting strategies."
      },
      {
        id: "2.3",
        title: "Differentiation & Positioning",
        malayalam: "വ്യത്യസ്തതയും മനസ്സിലെ സ്ഥാനവും",
        intro:
          "മത്സരിക്കുന്ന offers-ൽ നിന്ന് ഉൽപ്പന്നത്തെ യഥാർത്ഥത്തിൽ വ്യത്യസ്തമാക്കുന്നതാണ് differentiation. ഉപഭോക്താവിന്റെ മനസ്സിൽ വ്യക്തവും ആകർഷകവുമായ സ്ഥാനം നേടുന്നതാണ് positioning. ഇവ ബന്ധപ്പെട്ട ആശയങ്ങളാണെങ്കിലും ഒരേ കാര്യമല്ല.",
        introEn:
          "Differentiation is designing meaningful differences to distinguish a firm's offering from competitors. Positioning is arranging for a product to occupy a clear, distinctive, and desirable place in the minds of target consumers.",
        points: [
          "Differentiation bases — Product quality, features, design, service, people, channels, image എന്നിവയിലൂടെ വ്യത്യസ്തത സൃഷ്ടിക്കാം. ഉപഭോക്താവിന് വിലപ്പെട്ടതും വിശ്വസനീയവുമായ വ്യത്യാസമാണ് വേണ്ടത്.",
          "Positioning process — ലക്ഷ്യവിഭാഗം തിരിച്ചറിയുക, മത്സര offers വിലയിരുത്തുക, പ്രത്യേക benefit തിരഞ്ഞെടുക്കുക, അത് വ്യക്തമായി അറിയിക്കുക. പറഞ്ഞ വാഗ്ദാനം യഥാർത്ഥ അനുഭവത്തിലും ലഭിക്കണം.",
          "Value proposition — എന്തുകൊണ്ട് ഈ brand തിരഞ്ഞെടുക്കണം എന്നതിനുള്ള വ്യക്തമായ ഉത്തരം. Target customer, need, key benefit, reason to believe എന്നിവ positioning statement-ൽ ഉൾപ്പെടുത്താം.",
          "Positioning errors — അവ്യക്തമായ സ്ഥാനം under-positioning; വളരെ ചുരുങ്ങിയ ചിത്രം over-positioning; സ്ഥിരമായി മാറുന്ന സന്ദേശം confused positioning. അവകാശവാദത്തിന് തെളിവില്ലെങ്കിൽ വിശ്വാസ്യത നഷ്ടപ്പെടും."
        ],
        pointsEn: [
          "Bases of differentiation — Brands differentiate via product quality, features, design, service reliability, people, distribution channels, and brand image. Differences must be valuable and credible.",
          "Positioning process — Identify target buyers, analyze competitors, choose key points of difference, and communicate them consistently. Real product experience must match the promise.",
          "Value proposition — The compelling reason a target buyer should pick your brand, uniting target audience, core need, key benefit, and proof.",
          "Positioning errors — Under-positioning (vague identity), over-positioning (too narrow an image), and confused positioning (constantly shifting claims) weaken trust."
        ],
        example:
          "ഒരു campus café ‘വിദ്യാർത്ഥികൾക്കായി 5 മിനിറ്റിൽ affordable healthy lunch’ എന്ന് position ചെയ്യാം. അതിനുള്ള യഥാർത്ഥ differentiation വേഗമുള്ള kitchen process-ഉം അനുയോജ്യമായ menu-ഉം ആയിരിക്കണം.",
        exampleEn:
          "A campus café positioning itself as '5-minute healthy student lunches' must back that promise with real differentiation — an efficient kitchen workflow and nutritious, budget-friendly menu.",
        question: "Differentiation-ഉം positioning-ഉം തമ്മിലുള്ള ബന്ധം ഉദാഹരണത്തോടെ വിശദീകരിക്കുക.",
        questionEn: "Explain the relationship between differentiation and positioning with an example."
      },
      {
        id: "2.4",
        title: "Consumer Buying Decisions",
        malayalam: "വാങ്ങലിന് പിന്നിലെ കാരണങ്ങൾ",
        intro:
          "ഉപഭോക്താവിനെ വാങ്ങാൻ പ്രേരിപ്പിക്കുന്ന കാരണങ്ങളാണ് buying motives. വിലയും quality-യും മാത്രമല്ല, വികാരങ്ങൾ, സാമൂഹിക സ്വാധീനം, വ്യക്തിപരമായ അനുഭവങ്ങൾ എന്നിവയും തീരുമാനത്തെ ബാധിക്കുന്നു.",
        introEn:
          "Buying motives are the inner drives that move a consumer to purchase. Beyond price and quality, emotions, social influences, and personal experiences shape how buyers decide.",
        points: [
          "Rational & emotional motives — വില, durability, safety, usefulness എന്നിവ rational motives. അഭിമാനം, സന്തോഷം, belonging, self-expression എന്നിവ emotional motives. ഒരു വാങ്ങലിൽ രണ്ടും ഒരുമിച്ച് പ്രവർത്തിക്കാം.",
          "Product & patronage motives — പ്രത്യേക product തിരഞ്ഞെടുക്കാനുള്ള കാരണവും പ്രത്യേക store അല്ലെങ്കിൽ seller തിരഞ്ഞെടുക്കാനുള്ള കാരണവും വേറെയാണ്. Store convenience, trust, service എന്നിവ patronage motives ആകാം.",
          "Decision process — Need recognition, information search, evaluation of alternatives, purchase decision, post-purchase behaviour എന്നതാണ് സാധാരണ മാതൃക. Routine purchase-ൽ ചില ഘട്ടങ്ങൾ വളരെ വേഗത്തിൽ നടക്കാം.",
          "Post-purchase behaviour — അനുഭവം പ്രതീക്ഷയുമായി താരതമ്യം ചെയ്താണ് satisfaction ഉണ്ടാകുന്നത്. സംശയം അല്ലെങ്കിൽ cognitive dissonance ഉണ്ടായേക്കാം; വ്യക്തമായ വിവരവും after-sales support-ഉം സഹായകരമാണ്."
        ],
        pointsEn: [
          "Rational & emotional motives — Rational motives rest on logic: price, durability, safety, and utility. Emotional motives stem from pride, joy, belonging, and status. Most purchases blend both.",
          "Product & patronage motives — Product motives explain why a buyer picks a specific product; patronage motives explain why they choose a particular store (convenience, trust, service).",
          "5-stage decision process — Need recognition, information search, evaluation of alternatives, purchase decision, and post-purchase behaviour. Routine buys often compress earlier stages.",
          "Post-purchase behaviour — Satisfaction comes from comparing performance with expectations. Post-purchase doubt (cognitive dissonance) can be eased through clear guidance and responsive after-sales support."
        ],
        example:
          "ഒരു വിദ്യാർത്ഥി laptop വാങ്ങുമ്പോൾ ആദ്യം പഠനാവശ്യം തിരിച്ചറിയുന്നു; reviews നോക്കുന്നു; വിലയും battery-യും താരതമ്യം ചെയ്യുന്നു; വാങ്ങുന്നു; ഉപയോഗിച്ചശേഷം സംതൃപ്തി വിലയിരുത്തുന്നു.",
        exampleEn:
          "A student buying a laptop first recognizes a study need, checks reviews, compares battery life and price, makes the purchase, and evaluates satisfaction afterward.",
        question: "Consumer buying decision process-ന്റെ ഘട്ടങ്ങൾ ഉദാഹരണത്തോടെ വിശദീകരിക്കുക.",
        questionEn: "Explain the stages of the consumer buying decision process with an example."
      },
      {
        id: "2.5",
        title: "Product, Service & Product Mix",
        malayalam: "ഉൽപ്പന്നവും ഉൽപ്പന്ന മിശ്രവും",
        intro:
          "ഒരു ആവശ്യം നിറവേറ്റാൻ വിപണിയിൽ നൽകുന്ന goods, services, ideas, experiences എന്നിവ product എന്ന വിശാല ആശയത്തിൽ ഉൾപ്പെടുന്നു. Product line-ഉം product mix-ഉം സ്ഥാപനത്തിന്റെ offerings ക്രമീകരിക്കാൻ സഹായിക്കുന്നു.",
        introEn:
          "A product is anything offered to a market for attention, acquisition, use, or consumption — including physical goods, services, ideas, and experiences. Product lines and mixes structure what a firm sells.",
        points: [
          "Product levels — Core benefit ഉപഭോക്താവ് നേടുന്ന അടിസ്ഥാന ഗുണം; actual product brand, design, features എന്നിവ; augmented product warranty, delivery, support പോലുള്ള അധിക ഗുണങ്ങൾ. ഒരു phone-ന്റെ core benefit ആശയവിനിമയമാണ്.",
          "Service characteristics — സേവനങ്ങൾ സാധാരണയായി intangible, inseparable, variable, perishable ആണ്. സംഭരിക്കാൻ കഴിയാത്ത hotel room capacity പോലുള്ളവയിൽ demand-capacity management പ്രധാനമാണ്.",
          "Product line — സമാന ഉപയോഗമോ customer group-ഓ ഉള്ള ബന്ധപ്പെട്ട products-ന്റെ കൂട്ടം. Line stretching നിലവിലെ പരിധിക്കു പുറത്തേക്ക് നീട്ടലും line filling നിലവിലെ പരിധിക്കുള്ളിൽ പുതിയ items ചേർക്കലുമാണ്.",
          "Product mix dimensions — Width എന്നത് product lines-ന്റെ എണ്ണം; length എല്ലാ items-ന്റെയും എണ്ണം; depth ഒരു product-ന്റെ variants; consistency lines തമ്മിലുള്ള ബന്ധം. ഇവ പരസ്പരം മാറി എഴുതരുത്."
        ],
        pointsEn: [
          "Product levels — Core benefit (the fundamental need solved), actual product (features, design, quality, brand, packaging), and augmented product (warranty, delivery, support).",
          "Service characteristics — Services are typically intangible, inseparable from delivery, variable in quality, and perishable (cannot be stored, making capacity management critical for hotels or airlines).",
          "Product line decisions — A product line groups closely related items. Line stretching extends upward, downward, or both; line filling adds new items within the current range.",
          "Product mix dimensions — Width = number of product lines; Length = total items across lines; Depth = variants per product (sizes, flavors); Consistency = how closely lines relate in use or channels."
        ],
        example:
          "ഒരു സാങ്കൽപ്പിക brand soaps, shampoos എന്നീ രണ്ട് lines വിൽക്കുന്നു എങ്കിൽ width 2 ആണ്. Shampoo-യുടെ വ്യത്യസ്ത sizes-ഉം fragrances-ഉം depth-നെ സൂചിപ്പിക്കുന്നു.",
        exampleEn:
          "If a personal-care brand sells two product lines — soaps and shampoos — its width is 2, while the different bottle sizes and scents within shampoos represent depth.",
        question: "Product mix-ന്റെ width, length, depth, consistency ഉദാഹരണത്തോടെ വിശദീകരിക്കുക.",
        questionEn: "Explain width, length, depth, and consistency of a product mix with examples."
      },
      {
        id: "2.6",
        title: "New Products & the Product Life Cycle",
        malayalam: "ഉൽപ്പന്നത്തിന്റെ ജീവിതയാത്ര",
        intro:
          "പുതിയ ഉൽപ്പന്നം വികസിപ്പിക്കൽ എന്നത് idea മുതൽ വിപണിയിലെ launch വരെയുള്ള ക്രമബദ്ധമായ പ്രക്രിയയാണ്. Product life cycle ഒരു ഉൽപ്പന്നത്തിന്റെ sales-ഉം profit-ഉം കാലക്രമത്തിൽ മാറുന്നത് മനസ്സിലാക്കാനുള്ള മാതൃകയാണ്; എല്ലാ products-നും ഒരേ രൂപത്തിലുള്ള cycle ഉണ്ടാകണമെന്നില്ല.",
        introEn:
          "New Product Development (NPD) moves systematically from idea generation to commercial launch. The Product Life Cycle (PLC) tracks how sales and profits evolve over time — though not every product follows an identical curve.",
        points: [
          "New product development — Idea generation, idea screening, concept development and testing, marketing strategy, business analysis, product development, test marketing, commercialisation എന്നിവ പ്രധാന ഘട്ടങ്ങൾ. ഓരോ ഘട്ടത്തിലും തെളിവ് പരിശോധിച്ച് അപകടസാധ്യത കുറയ്ക്കുന്നു.",
          "Introduction & growth — Introduction-ൽ sales കുറവും launch ചെലവ് കൂടുതലുമാകാം. Awareness സൃഷ്ടിക്കുക പ്രധാനമാണ്. Growth-ൽ sales ഉയരുകയും പുതിയ competitors വരികയും ചെയ്യാം; quality-യും distribution-ഉം മെച്ചപ്പെടുത്തണം.",
          "Maturity & decline — Maturity-ൽ sales വളർച്ച മന്ദഗതിയിലാകും; differentiation-ഉം efficiency-ഉം പ്രധാനമാണ്. Decline-ൽ demand കുറയാം; reposition, harvest, discontinue തുടങ്ങിയ തീരുമാനങ്ങൾ വിവരങ്ങളുടെ അടിസ്ഥാനത്തിൽ എടുക്കണം.",
          "Product failure — തെറ്റായ customer understanding, മോശം quality, തെറ്റായ price, ദുർബലമായ distribution, launch timing, overestimated demand എന്നിവ കാരണങ്ങളാകാം. Test marketing പരാജയസാധ്യത കുറയ്ക്കാം; വിജയത്തിന് ഉറപ്പ് നൽകില്ല."
        ],
        pointsEn: [
          "New product development — Key stages: idea generation, screening, concept development & testing, marketing strategy, business analysis, product development, test marketing, and commercialization.",
          "Introduction & growth — Introduction sees slow sales and heavy launch spending as awareness builds. Growth brings rising sales and new rivals, requiring quality upgrades and wider distribution.",
          "Maturity & decline — Maturity slows growth, spotlighting differentiation and cost efficiency. Decline sees falling demand, prompting firms to reposition, harvest, or discontinue based on data.",
          "Why new products fail — Misread customer needs, poor quality, wrong pricing, weak distribution, bad timing, or overestimated demand. Test marketing reduces risk but cannot guarantee success."
        ],
        example:
          "ഒരു café പുതിയ millet snack ആരംഭിക്കുന്നതിന് മുമ്പ് ചെറിയ batch taste-test നടത്തുന്നു. Feedback, ചെലവ്, വാങ്ങാനുള്ള സന്നദ്ധത എന്നിവ പരിശോധിച്ച് recipe-യും price-ഉം മാറ്റുന്നത് development risk കുറയ്ക്കുന്നു.",
        exampleEn:
          "Before launching a new millet snack nationwide, a café runs a small tasting trial, checks unit costs and customer feedback, and refines the recipe and price to cut launch risk.",
        question: "Product life cycle-ന്റെ ഘട്ടങ്ങളും ഓരോ ഘട്ടത്തിലെ marketing strategies-ഉം വിശദീകരിക്കുക.",
        questionEn: "Explain the stages of the product life cycle and marketing strategies at each stage."
      },
      {
        id: "2.7",
        title: "Case Lab: STP & Product Decisions",
        malayalam: "STP കേസ് പഠനം",
        practical: true,
        intro:
          "ഈ സാങ്കൽപ്പിക case-ൽ ഒരു campus café പുതിയ snack അവതരിപ്പിക്കുന്നു. Segmentation മുതൽ product mix തീരുമാനം വരെ ആശയങ്ങൾ പ്രയോഗിക്കുകയാണ് ലക്ഷ്യം; ഇവിടെ പറയുന്നത് ഒരു കമ്പനിയുടെ സ്ഥിരീകരിച്ച ഫലങ്ങളല്ല.",
        introEn:
          "In this illustrative case lab, a campus café plans to launch a new snack. The goal is to apply segmentation, targeting, positioning, and product mix decisions end-to-end.",
        points: [
          "Segmentation & targeting — കുറഞ്ഞ വില ആഗ്രഹിക്കുന്നവർ, ആരോഗ്യകരമായ snack തേടുന്നവർ, വേഗത്തിലുള്ള takeaway ആവശ്യമുള്ളവർ എന്നിങ്ങനെ ഗ്രൂപ്പുകൾ തിരിച്ചറിയുക. Size, affordability, competition എന്നിവ അടിസ്ഥാനമാക്കി ഒരു target തിരഞ്ഞെടുക്കുക.",
          "Positioning & product — Target-ന് യോജിച്ച benefit എഴുതുക. Ingredients, portion, packaging, price എന്നിവ ആ വാഗ്ദാനവുമായി പൊരുത്തപ്പെടുത്തുക. രണ്ട് alternative concepts തയ്യാറാക്കി അഭിപ്രായം ശേഖരിക്കാം.",
          "Life cycle & failure analysis — Launch-ൽ trial എങ്ങനെ നേടാം, growth-ൽ capacity എങ്ങനെ കൂട്ടാം, demand കുറഞ്ഞാൽ എന്തുചെയ്യാം എന്ന് നിർദ്ദേശിക്കുക. മോശം taste, high price, low awareness തുടങ്ങിയ സാധ്യതകൾ വേർതിരിക്കുക.",
          "Role play & report — ഒരാൾ marketer, മറ്റൊരാൾ customer, മറ്റൊരാൾ retailer ആയി പ്രവർത്തിക്കുക. Need, offer, objections, evidence, recommendation എന്ന ക്രമത്തിൽ report എഴുതുക; product lines-ന്റെയും variants-ന്റെയും പട്ടിക ചേർക്കുക."
        ],
        pointsEn: [
          "Segmentation & targeting — Group students into budget-conscious buyers, health-focused snackers, and quick-takeaway commuters. Pick one primary target based on size, affordability, and competition.",
          "Positioning & product design — Craft a clear benefit promise and align ingredients, portion size, packaging, and price. Test two alternative concepts for quick feedback.",
          "PLC & failure planning — Map how to spark trial at launch, scale capacity in growth, and respond if demand drops. Separate risks like taste, price, and low awareness.",
          "Role play & report — Role-play as marketer, customer, and retailer, then write a concise report covering need, offer, objections, evidence, recommendation, and product line variants."
        ],
        example:
          "‘Class break-ൽ കിട്ടുന്ന ₹30 filling snack’ എന്ന positioning എടുത്താൽ കുറഞ്ഞ വിലയും വേഗത്തിലുള്ള service-ഉം ഒരുമിച്ച് പാലിക്കണം. വില മാത്രം കുറച്ചാൽ positioning വിജയിക്കണമെന്നില്ല.",
        exampleEn:
          "If the positioning is 'a ₹30 filling snack during class breaks,' both low price and quick counter service must hold true — cheap pricing alone won't sustain the promise.",
        question: "ഒരു പുതിയ campus product-ന് STP strategy-യും product development plan-ഉം തയ്യാറാക്കുക.",
        questionEn: "Develop an STP strategy and product development plan for a new campus product."
      }
    ]
  },
  {
    id: 3,
    title: "Product, Pricing & Distribution Strategies",
    titleMl: "ഉൽപ്പന്നം, വിലനിർണ്ണയം & വിതരണ തന്ത്രങ്ങൾ",
    shortTitle: "From brand to basket",
    shortTitleMl: "ബ്രാൻഡിൽ നിന്ന് ഉപഭോക്താവിലേക്ക്",
    malayalam: "ബ്രാൻഡിൽ നിന്ന് ഉപഭോക്താവിലേക്ക്",
    description: "Brand it, price it, and get it to the right place.",
    descriptionMl: "ശക്തമായ ബ്രാൻഡ് കെട്ടിപ്പടുത്ത് ശരിയായ വിലയും വിതരണവും നിശ്ചയിക്കാം.",
    color: "lavender",
    tags: ["Branding", "Pricing", "+6"],
    tagsMl: ["ബ്രാൻഡിംഗ്", "വിലനിർണ്ണയം", "+6"],
    topics: [
      {
        id: "3.1",
        title: "Branding, Loyalty & Equity",
        malayalam: "ബ്രാൻഡിന്റെ ശക്തി",
        intro:
          "ഒരു seller-ന്റെ ഉൽപ്പന്നത്തെ തിരിച്ചറിയാനും മത്സരിക്കുന്ന offerings-ൽ നിന്ന് വേർതിരിക്കാനും സഹായിക്കുന്ന പേര്, symbol, design തുടങ്ങിയവയുടെ കൂട്ടമാണ് brand. Branding ഈ identity-ക്കും അതുമായി ബന്ധപ്പെട്ട അനുഭവങ്ങൾക്കും അർത്ഥം നൽകുന്ന പ്രക്രിയയാണ്.",
        introEn:
          "A brand is a name, term, sign, symbol, or design that identifies a seller's goods or services and sets them apart from rivals. Branding shapes the meaning and experience customers attach to that identity.",
        points: [
          "Importance & types — തിരിച്ചറിയൽ, differentiation, quality expectations, trust എന്നിവയ്ക്ക് brand സഹായിക്കുന്നു. Manufacturer brands, private labels, individual brands, family brands എന്നിവ വിവിധ രീതികളാണ്.",
          "Brand strategies — Line extension നിലവിലെ category-യിൽ പുതിയ variant; brand extension പുതിയ category-യിൽ നിലവിലെ പേര്; multibrands ഒരേ category-യിൽ പല brand names; new brand പുതിയ identity. Extensions എല്ലായ്പ്പോഴും വിജയിക്കണമെന്നില്ല.",
          "Brand loyalty — ഒരു brand വീണ്ടും തിരഞ്ഞെടുക്കാനുള്ള സ്ഥിരമായ മുൻഗണന. Repeat purchase മാത്രം loyalty തെളിയിക്കില്ല; ലഭ്യതയോ മാറ്റാനുള്ള ബുദ്ധിമുട്ടോ കാരണമാകാം. Satisfaction, trust, service എന്നിവ യഥാർത്ഥ loyalty-യെ പിന്തുണയ്ക്കുന്നു.",
          "Brand equity — brand name ഉൽപ്പന്നത്തിന് നൽകുന്ന അധിക മൂല്യം. Awareness, perceived quality, associations, loyalty എന്നിവ പ്രധാന അടിസ്ഥാനങ്ങളാണ്. Brand equity accounting value-യോട് എല്ലായ്പ്പോഴും തുല്യമല്ല."
        ],
        pointsEn: [
          "Importance & types — Brands aid recognition, differentiation, quality assurance, and trust. Common types include manufacturer brands, private labels, individual brands, and family brands.",
          "Brand strategies — Line extension (new variant in existing category), brand extension (existing brand in new category), multibrands (multiple brands in one category), and new brands. Extensions carry risk if poorly matched.",
          "Brand loyalty — A consistent preference to re-buy a brand. Repeat buying alone isn't true loyalty if caused by habit or lack of alternatives; genuine loyalty rests on trust and satisfaction.",
          "Brand equity — The added commercial and customer value a brand name brings to a product, built on awareness, perceived quality, associations, and loyalty."
        ],
        example:
          "ഒരേ ഗുണമേന്മയുള്ള രണ്ട് backpacks-ൽ പരിചിതവും വിശ്വാസമുള്ളതുമായ brand-ന് കൂടുതൽ പണം നൽകാൻ ഉപഭോക്താവ് തയ്യാറാകുന്നത് customer-based brand equity വിശദീകരിക്കുന്നു.",
        exampleEn:
          "When buyers willingly pay more for one of two identical-quality backpacks because they trust its brand name, that price premium reflects customer-based brand equity.",
        question: "Brand loyalty-ഉം brand equity-ഉം വിശദീകരിച്ച് branding strategies ചർച്ച ചെയ്യുക.",
        questionEn: "Explain brand loyalty and brand equity, and discuss major branding strategies."
      },
      {
        id: "3.2",
        title: "Packaging, Labelling & Warranties",
        malayalam: "പാക്കേജും വിവരങ്ങളും ഉറപ്പും",
        intro:
          "Packaging ഉൽപ്പന്നത്തെ സംരക്ഷിക്കുകയും ഉപയോഗവും ഗതാഗതവും എളുപ്പമാക്കുകയും ചെയ്യുന്നു. Labelling വിവരങ്ങൾ നൽകുന്നു. Warranty നിശ്ചിത നിബന്ധനകളിൽ defect പരിഹരിക്കാനുള്ള വാഗ്ദാനമാണ്.",
        introEn:
          "Packaging protects products and simplifies handling and promotion; labelling delivers essential product information; and warranties assure buyers of repair or replacement under stated terms.",
        points: [
          "Packaging functions — Protection, convenience, storage, transport, differentiation, promotion എന്നിവ. Primary pack ഉൽപ്പന്നവുമായി നേരിട്ട് ബന്ധപ്പെടുന്നു; secondary pack അധിക സംരക്ഷണം; transport packaging bulk movement-ന് സഹായിക്കുന്നു.",
          "Labelling — പേര്, അളവ്, ingredients, ഉപയോഗനിർദ്ദേശം, മുന്നറിയിപ്പുകൾ, തീയതികൾ, വില തുടങ്ങിയ ആവശ്യമായ വിവരങ്ങൾ നൽകുന്നു. കൃത്യമായ ആവശ്യകതകൾ product category-ക്കും ബാധകമായ നിയമങ്ങൾക്കും അനുസരിച്ച് മാറും.",
          "Product warranty — കാലാവധി, coverage, exclusions, claim procedure എന്നിവ വ്യക്തമായിരിക്കണം. Repair അല്ലെങ്കിൽ replacement-ന്റെ നിബന്ധനകൾ വായിക്കണം; warranty എന്നത് എല്ലാ സാഹചര്യത്തിലും unconditional refund എന്നല്ല.",
          "Importance — സുരക്ഷ, informed choice, trust, traceability എന്നിവ മെച്ചപ്പെടുന്നു. അമിത packaging ചെലവും മാലിന്യവും കൂട്ടും; sustainable design ഉപയോഗസൗകര്യവും സംരക്ഷണവും നിലനിർത്തണം."
        ],
        pointsEn: [
          "Packaging functions — Protection, convenience, storage, transport, shelf differentiation, and promotion across primary, secondary, and shipping packaging levels.",
          "Labelling — Communicates product identity, quantity, ingredients, usage instructions, safety warnings, dates, and MRP in line with applicable consumer regulations.",
          "Product warranties — Define duration, coverage, exclusions, and claim procedures. Warranties assure repair or replacement under specific terms rather than unconditional refunds.",
          "Importance & sustainability — Enhances safety, informed buying, trust, and traceability while reminding firms to avoid wasteful over-packaging."
        ],
        example:
          "ഒരു electric kettle-ന്റെ box ഗതാഗത സംരക്ഷണം നൽകുന്നു; label voltage-ഉം safety instructions-ഉം പറയുന്നു; warranty manufacturing defect-ന്റെ പരിഹാര നിബന്ധനകൾ വ്യക്തമാക്കുന്നു.",
        exampleEn:
          "An electric kettle's box protects it in transit, its label lists voltage and safety warnings, and its warranty explains how manufacturing defects are serviced.",
        question: "Packaging, labelling, warranty എന്നിവയുടെ marketing പ്രാധാന്യം വിശദീകരിക്കുക.",
        questionEn: "Explain the marketing importance of packaging, labelling, and warranties."
      },
      {
        id: "3.3",
        title: "Pricing Strategies & Policies",
        malayalam: "വില എങ്ങനെ തീരുമാനിക്കാം?",
        intro:
          "ഉപഭോക്താവിന് ലഭിക്കുന്ന മൂല്യത്തിനായി ആവശ്യപ്പെടുന്ന പണത്തുകയാണ് price. Marketing mix-ൽ നേരിട്ട് വരുമാനം സൃഷ്ടിക്കുന്ന ഘടകമാണിത്; ചെലവ് മാത്രം കൂട്ടി നിശ്ചയിച്ചാൽ customer value-യും competition-ഉം അവഗണിക്കപ്പെടാം.",
        introEn:
          "Price is the money charged for a product or service — the only marketing mix element that directly generates revenue. Setting price solely on cost risks ignoring customer value and competition.",
        points: [
          "Influencing factors — Internal factors: cost, objectives, positioning, capacity. External factors: demand, customer value, competition, economy, legal restrictions. കുറഞ്ഞ price എല്ലായ്പ്പോഴും മികച്ച strategy അല്ല.",
          "Pricing methods — Cost-based pricing ചെലവും markup-ഉം അടിസ്ഥാനമാക്കുന്നു. Value-based pricing ഉപഭോക്താവിന് തോന്നുന്ന മൂല്യം പരിഗണിക്കുന്നു. Competition-based pricing മത്സരിക്കുന്ന offers-ന്റെ വിലയെ reference ആക്കുന്നു.",
          "Skimming vs penetration — Skimming launch-ൽ ഉയർന്ന വിലയിട്ട് ആദ്യം ഉയർന്ന willingness-to-pay ഉള്ളവരെ ലക്ഷ്യമാക്കുന്നു. Penetration കുറഞ്ഞ initial price വഴി adoption-ഉം market share-ഉം നേടാൻ ശ്രമിക്കുന്നു; ആവശ്യമായ scale ലഭിക്കാത്ത അപകടമുണ്ട്.",
          "Other strategies & policies — Psychological pricing, bundle pricing, promotional pricing, geographical pricing, dynamic pricing എന്നിവ. Discount, credit, return, uniform/variable price നയങ്ങൾ സുതാര്യവും നിയമാനുസൃതവുമായിരിക്കണം."
        ],
        pointsEn: [
          "Influencing factors — Internal: cost, marketing objectives, positioning, capacity. External: demand elasticity, perceived value, competitors, economy, and laws. Lowest price is not always best.",
          "Pricing methods — Cost-based (cost + markup), Value-based (anchored in buyer's perceived value), and Competition-based (benchmarking against rival prices).",
          "Skimming vs penetration — Skimming launches high to capture early high-willingness-to-pay buyers; penetration launches low to win rapid adoption and market share.",
          "Other strategies & policies — Psychological, bundle, promotional, geographical, and dynamic pricing, paired with transparent, compliant discount and credit policies."
        ],
        example:
          "₹100 lunch-ഉം ₹40 drink-ഉം വേർതിരിച്ച് വിൽക്കുന്നതിനുപകരം ₹125 combo നൽകുന്നത് bundle pricing ആണ്. Discount പ്രഖ്യാപിക്കുമ്പോൾ കൃത്രിമമായി ഉയർത്തിയ പഴയ വില ഉപയോഗിക്കരുത്.",
        exampleEn:
          "Offering a ₹100 meal and ₹40 drink together as a ₹125 combo is bundle pricing — while fake 'original' prices on discounts are unethical and deceptive.",
        question: "Pricing-നെ സ്വാധീനിക്കുന്ന ഘടകങ്ങളും skimming, penetration strategies-ഉം വിശദീകരിക്കുക.",
        questionEn: "Explain the factors influencing pricing along with skimming and penetration strategies."
      },
      {
        id: "3.4",
        title: "Distribution Channels",
        malayalam: "വിതരണ വഴികൾ",
        intro:
          "ഉൽപ്പന്നം producer-ൽ നിന്ന് ഉപഭോക്താവിലേക്ക് എത്തിക്കാൻ സഹായിക്കുന്ന ബന്ധമുള്ള സ്ഥാപനങ്ങളുടെ കൂട്ടമാണ് marketing channel. Physical distribution അതിന്റെ സംഭരണം, ഗതാഗതം, order fulfilment തുടങ്ങിയ ഭൗതിക പ്രവർത്തനങ്ങളാണ്.",
        introEn:
          "A marketing (distribution) channel is the network of interdependent organizations that make a product available for use or consumption, while physical distribution handles transport, storage, and order fulfilment.",
        points: [
          "Channel levels — Zero level: producer → consumer. One level: producer → retailer → consumer. Two level: producer → wholesaler → retailer → consumer. ഇടനിലക്കാരുടെ എണ്ണം channel levels-നെ നിർണ്ണയിക്കുന്നു.",
          "Channel functions — വിവരം നൽകൽ, promotion, customer contact, assortment, negotiation, financing, risk bearing, physical distribution എന്നിവ. ഇടനിലക്കാർക്ക് ചെലവുണ്ടെങ്കിലും ലഭ്യതയും കാര്യക്ഷമതയും വർധിപ്പിക്കാം.",
          "Channel design — Customer needs പഠിക്കുക, objectives നിശ്ചയിക്കുക, alternatives കണ്ടെത്തുക, cost-control-adaptability വിലയിരുത്തുക. Product nature, market coverage, company resources എന്നിവ തിരഞ്ഞെടുപ്പിനെ ബാധിക്കും.",
          "Distribution intensity — Intensive distribution കഴിയുന്നത്ര outlets; selective distribution തിരഞ്ഞെടുത്ത outlets; exclusive distribution വളരെ പരിമിത dealers. Quality control-നും coverage-നും ഇടയിൽ trade-off ഉണ്ടാകും."
        ],
        pointsEn: [
          "Channel levels — Zero-level (producer → consumer), One-level (producer → retailer → consumer), Two-level (producer → wholesaler → retailer → consumer), determined by intermediary layers.",
          "Channel functions — Market information, promotion, contact, matching/assortment, negotiation, financing, risk taking, and physical distribution.",
          "Channel design — Analyze customer service needs, set channel objectives, identify alternatives, and evaluate economics, control, and adaptability.",
          "Distribution intensity — Intensive (as many outlets as possible), Selective (curated outlets), and Exclusive (very limited dealers), balancing coverage against brand control."
        ],
        example:
          "ഒരു home baker Instagram വഴി order വാങ്ങി നേരിട്ട് deliver ചെയ്യുന്നത് zero-level channel ആണ്. അതേ cake supermarket വഴി വിൽക്കുമ്പോൾ retailer എന്ന ഒരു intermediary ഉണ്ടാകുന്നു.",
        exampleEn:
          "A home baker taking Instagram orders and delivering straight to customers uses a zero-level channel; selling those cakes through a supermarket adds a retailer (one-level).",
        question: "Channel levels, functions, channel design decisions എന്നിവ വിശദീകരിക്കുക.",
        questionEn: "Explain channel levels, channel functions, and channel design decisions."
      },
      {
        id: "3.5",
        title: "Direct Marketing",
        malayalam: "നേരിട്ടുള്ള മാർക്കറ്റിങ്",
        intro:
          "നിശ്ചിത ഉപഭോക്താക്കളുമായി നേരിട്ട് ആശയവിനിമയം നടത്തി ഉടൻ പ്രതികരണമോ ദീർഘകാല ബന്ധമോ നേടാൻ ശ്രമിക്കുന്നതാണ് direct marketing. Direct marketing-ഉം direct distribution-ഉം ഒരേ ആശയമല്ല.",
        introEn:
          "Direct marketing communicates directly with carefully targeted individual consumers to obtain an immediate response and build lasting relationships. It differs from direct physical distribution.",
        points: [
          "Methods — Direct mail, catalogues, telephone, email, SMS, permission-based messaging, direct-response online communication എന്നിവ. ഓരോ method-നും reach, cost, personalisation സാധ്യത വ്യത്യസ്തമാണ്.",
          "Advantages — ലക്ഷ്യഗ്രൂപ്പിനെ കൃത്യമായി സമീപിക്കാം; offer വ്യക്തിഗതമാക്കാം; responses അളക്കാം. Campaign-ന്റെ value ചെലവിനോടും ഫലത്തോടും താരതമ്യം ചെയ്യാൻ സാധിക്കും.",
          "Limitations — Unwanted messages, privacy concerns, fraud, message overload എന്നിവ വിശ്വാസം കുറയ്ക്കാം. ഉപഭോക്താവിന്റെ സമ്മതവും എളുപ്പമുള്ള unsubscribe സംവിധാനവും പ്രധാനമാണ്.",
          "Campaign process — Objective, relevant audience, clear offer, call to action, response tracking, evaluation. Response rate മാത്രം നോക്കാതെ conversion, cost, complaints എന്നിവയും പരിഗണിക്കണം."
        ],
        pointsEn: [
          "Methods — Direct mail, catalogs, telemarketing, email, SMS, permission-based messaging, and direct-response digital ads — each varying in reach, cost, and personalization.",
          "Advantages — Precise targeting, tailored offers, and measurable responses so marketers can directly compare campaign return against spend.",
          "Limitations — Unsolicited spam, privacy worries, fraud risks, and message fatigue erode trust unless opt-in consent and easy unsubscribe options are respected.",
          "Campaign process — Define objective, select audience, craft clear offer and call to action, track responses, and evaluate conversions, cost, and complaints."
        ],
        example:
          "സമ്മതം നൽകിയ ഉപഭോക്താക്കൾക്ക് ഒരു പുസ്തകക്കട പുതിയ arrivals-ന്റെ email അയച്ച് order link നൽകുന്നു. അനുവാദമില്ലാതെ വലിയ തോതിൽ message അയയ്ക്കുന്നത് നല്ല direct marketing practice അല്ല.",
        exampleEn:
          "A bookstore emailing new arrivals with a direct order link to opt-in subscribers is effective direct marketing; blasting unsolicited messages is not.",
        question: "Direct marketing-ന്റെ പ്രധാന methods, benefits, limitations വിശദീകരിക്കുക.",
        questionEn: "Explain the major methods, benefits, and limitations of direct marketing."
      },
      {
        id: "3.6",
        title: "Logistics & Supply Chain",
        malayalam: "ലോജിസ്റ്റിക്സും വിതരണശൃംഖലയും",
        intro:
          "Goods, services, related information എന്നിവയുടെ ഒഴുക്കും സംഭരണവും ആസൂത്രണം ചെയ്ത് നിയന്ത്രിക്കുന്നതാണ് logistics. Suppliers മുതൽ final customer വരെ സ്ഥാപനങ്ങൾക്കിടയിലെ മുഴുവൻ ബന്ധങ്ങളും ഏകോപിപ്പിക്കുന്ന വിശാല ആശയമാണ് supply chain management.",
        introEn:
          "Marketing logistics plans, implements, and controls the physical flow and storage of goods and information. Supply Chain Management (SCM) is the broader coordination of all partners from raw-material suppliers to end customers.",
        points: [
          "Logistics activities — Transportation, warehousing, inventory management, order processing, material handling, packaging, reverse logistics എന്നിവ. ഇവ customer service-നെയും total cost-നെയും ബാധിക്കുന്നു.",
          "Supply chain scope — Procurement, production planning, logistics, supplier relationships, demand forecasting, information sharing എന്നിവ ഉൾപ്പെടുന്നു. Logistics supply chain management-ന്റെ ഭാഗമാണ്.",
          "Importance — ശരിയായ product ശരിയായ സമയത്തും സ്ഥലത്തും condition-ലും എത്തിക്കുക. Stock-outs-ഉം excess stock-ഉം കുറയ്ക്കുകയും waste നിയന്ത്രിക്കുകയും customer satisfaction വർധിപ്പിക്കുകയും ചെയ്യുന്നു.",
          "Trade-offs & resilience — വളരെ കുറവ് stock ചെലവ് കുറയ്ക്കുമെങ്കിലും shortage risk കൂട്ടാം. Multiple suppliers, safety stock, reliable information, contingency planning എന്നിവ തടസ്സങ്ങളെ നേരിടാൻ സഹായിക്കും."
        ],
        pointsEn: [
          "Logistics activities — Transportation, warehousing, inventory control, order processing, materials handling, protective packaging, and reverse logistics.",
          "Supply chain scope — Procurement, production planning, logistics, supplier coordination, demand forecasting, and real-time information sharing — logistics sits inside SCM.",
          "Importance — Delivers the right product at the right time, place, and condition while minimizing stock-outs, excess inventory, and waste.",
          "Trade-offs & resilience — Holding very lean stock cuts storage cost but risks shortages; diversified suppliers, safety stock, and contingency plans build resilience."
        ],
        example:
          "Milk collection, chilling, processing, refrigerated transport, store delivery എന്നിവ ഒരു dairy supply chain-ന്റെ ഭാഗങ്ങളാണ്. Cold chain തകരുമ്പോൾ quality-യും safety-യും ബാധിക്കും.",
        exampleEn:
          "Milk collection, chilling, processing, refrigerated transport, and retail delivery form a dairy supply chain — any break in the cold chain harms product safety and quality.",
        question: "Logistics-ഉം supply chain management-ഉം തമ്മിലുള്ള വ്യത്യാസവും പ്രാധാന്യവും വിശദീകരിക്കുക.",
        questionEn: "Explain the difference between logistics and supply chain management and their importance."
      },
      {
        id: "3.7",
        title: "The Changing Face of Retail",
        malayalam: "ഇന്ത്യയിലെ മാറുന്ന റീട്ടെയിൽ",
        intro:
          "അന്തിമ ഉപഭോക്താവിന് വ്യക്തിഗത ഉപയോഗത്തിനായി goods അല്ലെങ്കിൽ services വിൽക്കുന്നതാണ് retailing. ഇന്ത്യയിൽ ചെറിയ പ്രാദേശിക കടകൾ, സംഘടിത retail, e-commerce, omnichannel models എന്നിവ ഒരുമിച്ച് നിലനിൽക്കുന്നു.",
        introEn:
          "Retailing includes all activities involved in selling goods or services directly to final consumers for personal use. India blends neighborhood kirana stores, organized retail chains, e-commerce, and omnichannel models.",
        points: [
          "Retail formats — Kirana stores, supermarkets, department stores, specialty stores, online marketplaces, direct-to-consumer stores എന്നിവ. Convenience, assortment, price, service എന്നിവയിൽ formats വ്യത്യസ്തമാണ്.",
          "Digital change — UPI payments, online discovery, home delivery, inventory software, social commerce എന്നിവ ഉപഭോക്താവിന്റെ shopping habits മാറ്റുന്നു. എല്ലാ പ്രദേശങ്ങളിലും മാറ്റത്തിന്റെ വേഗം ഒരുപോലെയല്ല.",
          "Omnichannel retail — Store, website, app തുടങ്ങിയ channels തമ്മിൽ ഏകോപിതമായ അനുഭവം. Online order ചെയ്ത് store-ൽ collect ചെയ്യുന്നത് ഉദാഹരണമാണ്. പല channels ഉണ്ടാകുന്നത് മാത്രം integration ഉറപ്പാക്കില്ല.",
          "Challenges — ചെലവ്, competition, returns, last-mile delivery, data privacy, ചെറിയ retailers-ന്റെ digital skills എന്നിവ. Local trust-ഉം personalised service-ഉം പ്രാദേശിക കടകൾക്ക് നേട്ടം നൽകാം."
        ],
        pointsEn: [
          "Retail formats — Kirana stores, supermarkets, department stores, specialty outlets, online marketplaces, and D2C brands, each differing in assortment, price, and convenience.",
          "Digital transformation — UPI payments, online product discovery, hyperlocal delivery, billing software, and social commerce are reshaping shopping habits at varying speeds across regions.",
          "Omnichannel retail — Integrating physical stores, websites, and apps into one seamless journey (such as ordering online for store pickup) rather than operating disconnected silos.",
          "Key challenges — Margin pressure, returns, last-mile delivery cost, data privacy, and digital upskilling for small stores, though local trust remains a major advantage."
        ],
        example:
          "ഒരു local grocery store WhatsApp orders, UPI, nearby delivery എന്നിവ ചേർക്കുന്നത് പരമ്പരാഗത retail-ന്റെ digital adaptation ആണ്. അത് customer relationship നിലനിർത്തിക്കൊണ്ട് convenience കൂട്ടുന്നു.",
        exampleEn:
          "A neighborhood grocery adopting WhatsApp ordering, UPI payments, and local delivery shows how traditional retail adapts digitally while preserving personal trust.",
        question: "ഇന്ത്യയിലെ retailing-ൽ വന്ന പ്രധാന മാറ്റങ്ങൾ വിശദീകരിക്കുക.",
        questionEn: "Explain the major changes and emerging trends in Indian retailing."
      },
      {
        id: "3.8",
        title: "Strategy Lab: Brand to Basket",
        malayalam: "ബ്രാൻഡ് തന്ത്രം തയ്യാറാക്കാം",
        practical: true,
        intro:
          "ഒരു സാങ്കൽപ്പിക local snack brand-ന് branding മുതൽ distribution വരെ ഏകോപിതമായ strategy തയ്യാറാക്കുക. ഇത് syllabus-ലെ field study, packaging, pricing, direct marketing, logistics വിഷയങ്ങളെ ബന്ധിപ്പിക്കുന്നു.",
        introEn:
          "Design an integrated go-to-market plan from branding to distribution for a hypothetical local snack brand, connecting packaging, pricing, direct marketing, and logistics.",
        points: [
          "Brand & package — പേര്, target audience, key promise എന്നിവ നിർണ്ണയിക്കുക. Package sketch-ൽ ആവശ്യമായ label വിവരങ്ങൾ ഉൾപ്പെടുത്തുക. Sustainability claim തെളിവില്ലാതെ ഉപയോഗിക്കരുത്.",
          "Price & channels — Costs-ന്റെ estimate തയ്യാറാക്കി price നിർദ്ദേശിക്കുക. Competitor reference-ഉം customer value-ഉം പരിശോധിക്കുക. Direct selling, local retailers എന്നിവയുടെ trade-offs താരതമ്യം ചെയ്യുക.",
          "Delivery & promotion — Storage, shelf life, transport, returns എന്നിവ ആസൂത്രണം ചെയ്യുക. സമ്മതമുള്ള customer list-ന് clear offer-ഉം opt-out-ഉം ഉള്ള direct marketing message തയ്യാറാക്കുക.",
          "Field observation — പ്രാദേശിക കടകളിലെ pack, price, payment, delivery മാറ്റങ്ങൾ നിരീക്ഷിക്കുക. Findings-ഉം assumptions-ഉം വേർതിരിച്ച് രേഖപ്പെടുത്തുക. Report-ൽ recommendations-നൊപ്പം limitations-ഉം നൽകുക."
        ],
        pointsEn: [
          "Brand & packaging — Choose a brand name, target buyer, and core promise; sketch the pack with compliant label details and avoid unverified eco-claims.",
          "Pricing & channels — Estimate costs, benchmark rival prices, weigh perceived value, and compare direct-to-consumer vs. local retail channels.",
          "Logistics & direct promo — Plan storage, shelf life, transport, and returns; draft an opt-in direct marketing message with clear offer terms and opt-out.",
          "Field observation & report — Observe real store packs, pricing, and digital payments locally, separating verified observations from assumptions in your final report."
        ],
        example:
          "Banana chips-ന്റെ small trial pack, family pack എന്നിവ നിർദ്ദേശിക്കാം. Pack size മാറ്റുമ്പോൾ per-unit cost, shelf life, target user എന്നിവ പരിശോധിച്ച് മാത്രമേ price നിശ്ചയിക്കാവൂ.",
        exampleEn:
          "Offer both a small trial pack and a family pack of banana chips, checking per-unit cost, shelf life, and target user before setting prices.",
        question: "ഒരു പ്രാദേശിക ഉൽപ്പന്നത്തിന് branding, pricing, distribution strategy വികസിപ്പിക്കുക.",
        questionEn: "Develop an integrated branding, pricing, and distribution strategy for a local product."
      }
    ]
  },
  {
    id: 4,
    title: "Promotion Mix",
    titleMl: "പ്രൊമോഷൻ മിക്സ്",
    shortTitle: "Make some (meaningful) noise",
    shortTitleMl: "ലക്ഷ്യബോധത്തോടെ ആശയവിനിമയം നടത്താം",
    malayalam: "നല്ല ആശയം, ശരിയായ പ്രചാരണം",
    description: "Tell the story. Start conversations. Make an impact.",
    descriptionMl: "കഥ വ്യക്തമായി പറയുക, സംവാദങ്ങൾ തുടങ്ങുക, ഉപഭോക്താക്കളിൽ സ്വാധീനം ചെലുത്തുക.",
    color: "blue",
    tags: ["Advertising", "Personal selling", "+2"],
    tagsMl: ["പരസ്യം", "പേഴ്സണൽ സെല്ലിംഗ്", "+2"],
    topics: [
      {
        id: "4.1",
        title: "Promotion Mix & Personal Selling",
        malayalam: "പ്രമോഷനും വ്യക്തിഗത വിൽപ്പനയും",
        intro:
          "ഉപഭോക്താവിനെ അറിയിക്കാനും ബോധ്യപ്പെടുത്താനും ഓർമ്മിപ്പിക്കാനും ഉപയോഗിക്കുന്ന communication tools-ന്റെ കൂട്ടമാണ് promotion mix. Personal selling ഉപഭോക്താവുമായി വ്യക്തിപരമായ two-way interaction വഴി ആവശ്യങ്ങൾ കണ്ടെത്തി പരിഹാരം നിർദ്ദേശിക്കുന്നു.",
        introEn:
          "The promotion mix combines communication tools used to inform, persuade, and remind customers. Personal selling uses direct, two-way interaction to uncover buyer needs and recommend tailored solutions.",
        points: [
          "Promotion tools — Advertising, personal selling, sales promotion, public relations/publicity, direct marketing എന്നിവ. Integrated marketing communication ഇവയുടെ സന്ദേശവും ലക്ഷ്യവും ഏകോപിപ്പിക്കുന്നു.",
          "Relevance of personal selling — സങ്കീർണ്ണമായ, ഉയർന്ന വിലയുള്ള, വിശദീകരണം ആവശ്യമുള്ള products-ൽ പ്രയോജനകരമാണ്. Immediate feedback-ഉം customised explanation-ഉം ലഭിക്കും; cost per contact കൂടുതലാകാം.",
          "Methods — Retail selling, field selling, telephone/video selling, consultative selling എന്നിവ. Consultative selling-ൽ salesperson ആദ്യം customer problem മനസ്സിലാക്കുന്നു; സമ്മർദ്ദം ചെലുത്തി വിൽക്കൽ ലക്ഷ്യമാകരുത്.",
          "Selling process — Prospecting and qualifying, pre-approach, approach, presentation/demonstration, handling objections, closing, follow-up. Follow-up സംതൃപ്തിയും repeat business-ഉം പിന്തുണയ്ക്കുന്നു."
        ],
        pointsEn: [
          "Promotion mix tools — Advertising, personal selling, sales promotion, public relations/publicity, and direct marketing, unified under Integrated Marketing Communication (IMC).",
          "Role of personal selling — Essential for complex, high-value, or customized offerings needing live demonstration and immediate two-way feedback, though cost per contact is higher.",
          "Selling methods — Retail, field, telephone/video, and consultative selling, where salespeople diagnose customer problems first rather than pushing high-pressure sales.",
          "7-step selling process — Prospecting & qualifying, pre-approach, approach, presentation/demonstration, handling objections, closing, and follow-up to ensure satisfaction."
        ],
        example:
          "Laptop salesperson ആദ്യം വിദ്യാർത്ഥിയുടെ course, budget, software requirements എന്നിവ ചോദിക്കുന്നു. അനുയോജ്യമായ model കാണിച്ച് battery, service, price സംബന്ധിച്ച സംശയങ്ങൾ പരിഹരിക്കുന്നത് consultative selling ആണ്.",
        exampleEn:
          "A laptop advisor asking about a student's coursework, software needs, and budget before demonstrating suitable models and answering warranty questions illustrates consultative selling.",
        question: "Personal selling-ന്റെ പ്രസക്തിയും process-ന്റെ ഘട്ടങ്ങളും വിശദീകരിക്കുക.",
        questionEn: "Explain the relevance of personal selling and the steps in the selling process."
      },
      {
        id: "4.2",
        title: "Advertising, Ethics & ASCI",
        malayalam: "പരസ്യവും ഉത്തരവാദിത്വവും",
        intro:
          "തിരിച്ചറിയാവുന്ന sponsor പണം നൽകി നടത്തുന്ന non-personal promotion ആണ് advertising. Publicity സാധാരണയായി media coverage വഴി ലഭിക്കുന്ന ശ്രദ്ധയാണ്; അതിലെ സന്ദേശത്തിലും സമയത്തിലും സ്ഥാപനത്തിന് advertising പോലെ നിയന്ത്രണമുണ്ടാകണമെന്നില്ല.",
        introEn:
          "Advertising is paid, non-personal promotion by an identified sponsor. Publicity is earned media attention where the company has far less control over message framing and timing.",
        points: [
          "Advertising vs publicity — Advertising-ൽ media placement-ന് പണം നൽകുകയും സന്ദേശം നിയന്ത്രിക്കുകയും ചെയ്യുന്നു. Publicity-ൽ coverage-ന് നേരിട്ട് media space വാങ്ങുന്നില്ലെങ്കിലും PR പ്രവർത്തനങ്ങൾക്ക് ചെലവുണ്ടാകാം. Publicity എല്ലായ്പ്പോഴും positive ആയിരിക്കില്ല.",
          "Role — Awareness സൃഷ്ടിക്കുക, product benefits വിശദീകരിക്കുക, brand image വളർത്തുക, reminder നൽകുക, sales efforts പിന്തുണയ്ക്കുക. Advertising മാത്രം മോശം product-നെ ദീർഘകാലം വിജയിപ്പിക്കില്ല.",
          "Limitations & ethics — ചെലവ്, message clutter, കുറഞ്ഞ personal feedback, ഫലം അളക്കാനുള്ള ബുദ്ധിമുട്ട് എന്നിവ. Misleading claims, hidden conditions, harmful stereotypes, കുട്ടികളുടെ ദുർബലത ചൂഷണം ചെയ്യൽ എന്നിവ ഒഴിവാക്കണം.",
          "ASCI — Advertising Standards Council of India ഒരു voluntary self-regulatory body ആണ്; സർക്കാർ regulator അല്ല. Honest and truthful representation, decency, harmful situations ഒഴിവാക്കൽ, fair competition എന്നിവ code-ന്റെ അടിസ്ഥാനങ്ങളാണ്. ബാധകമായ നിയമങ്ങളും വേറെയായി പാലിക്കണം."
        ],
        pointsEn: [
          "Advertising vs publicity — Advertising buys media space with full message control; publicity earns editorial coverage (not always positive) through PR efforts with less direct control.",
          "Role of advertising — Builds awareness, communicates product benefits, strengthens brand image, reminds buyers, and supports sales teams — though ads alone cannot rescue a poor product.",
          "Limitations & ethics — High cost, ad clutter, weak personal feedback, and attribution limits. Ethical advertising avoids misleading claims, hidden terms, harmful stereotypes, and exploiting children.",
          "ASCI — The Advertising Standards Council of India is a voluntary self-regulatory body (not a government court) promoting truthful, decent, safe, and fair ads alongside statutory laws."
        ],
        example:
          "‘ഒരു ആഴ്ചയിൽ ഉറപ്പായ വിജയം’ എന്ന coaching ad-ന് വിശ്വസനീയമായ തെളിവില്ലെങ്കിൽ അത് misleading ആകാം. Sponsored influencer content-ൽ commercial relationship വ്യക്തമായി disclose ചെയ്യണം.",
        exampleEn:
          "A coaching ad claiming 'guaranteed success in one week' without evidence is misleading, and paid influencer posts must clearly disclose their commercial partnership.",
        question: "Advertising-ഉം publicity-ഉം താരതമ്യം ചെയ്ത് advertising ethics-ലുള്ള ASCI-യുടെ പങ്ക് വിശദീകരിക്കുക.",
        questionEn: "Compare advertising and publicity, and explain the role of ASCI in advertising ethics."
      },
      {
        id: "4.3",
        title: "Sales Promotion Tools",
        malayalam: "വിൽപ്പന പ്രോത്സാഹന മാർഗങ്ങൾ",
        intro:
          "വാങ്ങലോ വിൽപ്പനയോ വേഗത്തിലാക്കാൻ നൽകുന്ന short-term incentives ആണ് sales promotion. Advertising സാധാരണയായി ‘എന്തുകൊണ്ട് വാങ്ങണം’ എന്ന് പറയുമ്പോൾ promotion ‘ഇപ്പോൾ വാങ്ങാൻ എന്ത് പ്രേരണ’ എന്ന് നൽകുന്നു.",
        introEn:
          "Sales promotion uses short-term incentives to encourage immediate trial, purchase, or selling. While advertising says 'buy our product,' sales promotion says 'buy it now.'",
        points: [
          "Objectives — Trial പ്രോത്സാഹിപ്പിക്കൽ, repeat purchase, stock movement, retailer support, sales-force motivation എന്നിവ. ലക്ഷ്യം വ്യക്തമായാൽ അനുയോജ്യമായ tool-ഉം അളവുകോലും തിരഞ്ഞെടുക്കാം.",
          "Consumer promotions — Samples, coupons, rebates, price-off, premiums, loyalty rewards, contests എന്നിവ. Terms, validity, eligibility എന്നിവ വ്യക്തമായി അറിയിക്കണം.",
          "Dealer/trade promotions — Trade discounts, display allowances, dealer contests, cooperative advertising, training support. Retailer product stock ചെയ്യാനും പ്രദർശിപ്പിക്കാനും വിൽക്കാനും പ്രേരിപ്പിക്കുന്നു.",
          "Sales-force promotions — Sales contests, bonuses, recognition, incentives എന്നിവ. വിൽപ്പനയുടെ അളവിനൊപ്പം customer satisfaction-ഉം ethical behaviour-ഉം പരിഗണിക്കണം.",
          "Limitations — തുടർച്ചയായ discounts സാധാരണ വിലയിൽ വാങ്ങാനുള്ള സന്നദ്ധത കുറയ്ക്കാം. Offer കാലത്തേക്കുള്ള sales shift യഥാർത്ഥ incremental demand ആയി തെറ്റിദ്ധരിക്കരുത്; cost-ഉം margin-ഉം വിലയിരുത്തണം."
        ],
        pointsEn: [
          "Objectives — Spark product trial, boost repeat buying, clear inventory, win retailer shelf support, and motivate sales teams.",
          "Consumer promotions — Free samples, coupons, rebates, price-off packs, premiums, loyalty rewards, and contests — with clear validity and eligibility terms.",
          "Trade/dealer promotions — Trade discounts, display allowances, dealer contests, cooperative ads, and staff training to encourage retailers to stock and push the brand.",
          "Sales-force promotions — Sales contests, bonuses, and recognition awards balanced with customer satisfaction and ethical selling standards.",
          "Limitations — Excessive discounting erodes brand image and normal-price demand, and temporary spikes should be checked carefully against margins."
        ],
        example:
          "പുതിയ juice-ന്റെ free tasting consumer promotion; കടയിൽ പ്രത്യേക display-ക്ക് നൽകുന്ന allowance dealer promotion; ethical sales target നേടിയ ജീവനക്കാരന് bonus sales-force promotion ആണ്.",
        exampleEn:
          "Free juice tastings for shoppers are a consumer promotion; shelf-display allowances for shopkeepers are a trade promotion; bonuses for hitting ethical targets are a sales-force promotion.",
        question: "Consumer, dealer, sales-force sales promotion tools ഉദാഹരണത്തോടെ വിശദീകരിക്കുക.",
        questionEn: "Explain consumer, dealer, and sales-force sales promotion tools with examples."
      },
      {
        id: "4.4",
        title: "Creative Lab: Ads & Role Play",
        malayalam: "ഒരു പരസ്യം സൃഷ്ടിക്കാം",
        practical: true,
        intro:
          "ഒരു യഥാർത്ഥ customer need-ന് വ്യക്തവും സത്യസന്ധവുമായ message തയ്യാറാക്കുക. Ad copy creation, advertisement analysis, video presentation, personal selling role play എന്നിവയാണ് ഈ practical unit-ന്റെ ശ്രദ്ധാകേന്ദ്രങ്ങൾ.",
        introEn:
          "Craft clear, honest marketing communication around a genuine customer need through ad copywriting, ad analysis, short video storyboarding, and personal selling role-play.",
        points: [
          "Ad copy structure — Headline, customer problem, key benefit, reason to believe, call to action. ഒരു പ്രധാന ആശയം മുൻനിർത്തുക; വ്യക്തമല്ലാത്ത superlatives-നും ഉറപ്പില്ലാത്ത claims-നും പകരം തെളിവ് ഉപയോഗിക്കുക.",
          "Ad analysis — Target audience ആരാണ്, message എന്താണ്, appeal rational ആണോ emotional ആണോ, media choice യോജിച്ചതാണോ എന്ന് പരിശോധിക്കുക. Ethical issues-ഉം omitted conditions-ഉം രേഖപ്പെടുത്തുക.",
          "Video presentation — 30–45 second storyboard തയ്യാറാക്കാം: situation, solution, benefit, evidence, call to action. Copyright ഉള്ള media അനുമതിയില്ലാതെ ഉപയോഗിക്കരുത്; accessibility-യ്ക്ക് captions നൽകുക.",
          "Role play — Salesperson customer need ചോദിക്കുന്നു, product demonstrate ചെയ്യുന്നു, objection കേൾക്കുന്നു, സമ്മർദ്ദമില്ലാതെ മറുപടി നൽകുന്നു, follow-up നിർദ്ദേശിക്കുന്നു. Clarity, listening, honesty, relevance എന്നിവ ഉപയോഗിച്ച് വിലയിരുത്തുക."
        ],
        pointsEn: [
          "Ad copy structure — Headline, customer problem, key benefit, reason to believe, and call to action — focusing on one core idea backed by facts rather than empty superlatives.",
          "Ad analysis — Evaluate target audience, central message, rational vs. emotional appeal, media fit, and any ethical gaps or hidden conditions.",
          "Video storyboard — Build a 30–45 second sequence (situation, solution, benefit, proof, CTA) using licensed assets and captions for accessibility.",
          "Selling role-play — Ask about needs, demonstrate benefits, address objections calmly without pressure, and propose follow-up; assess clarity, listening, and honesty."
        ],
        example:
          "ഒരു reusable bottle-ന് ‘ഓരോ ക്ലാസിനും കൂട്ടായി’ എന്ന headline നൽകാം. Capacity, material, care instructions എന്നിവ കൃത്യമായി പറയുക; തെളിവില്ലാതെ ‘100% eco-friendly’ എന്ന് അവകാശപ്പെടരുത്.",
        exampleEn:
          "For a reusable steel bottle, pair a clear headline like 'Built for every lecture' with exact capacity, material, and care details instead of an unverified '100% eco-friendly' slogan.",
        question: "ഒരു ഉൽപ്പന്നത്തിന് ethical ad copy-യും personal selling role-play script-ഉം തയ്യാറാക്കുക.",
        questionEn: "Prepare an ethical ad copy and a personal selling role-play script for a product."
      }
    ]
  },
  {
    id: 5,
    title: "Teacher-specific Module",
    titleMl: "അധ്യാപകൻ നിർദ്ദേശിക്കുന്ന മൊഡ്യൂൾ",
    shortTitle: "A little extra, from your teacher",
    shortTitleMl: "ക്ലാസ്സ്റൂം പ്രത്യേക പഠനഭാഗം",
    malayalam: "അധ്യാപകൻ നിർദ്ദേശിക്കുന്ന പഠനഭാഗം",
    description: "Your classroom, your context. Follow your teacher’s guidance.",
    descriptionMl: "ക്ലാസ്സിലെ നിർദ്ദേശങ്ങൾക്കനുസരിച്ച് അധ്യാപകൻ നൽകുന്ന പ്രത്യേക വിഷയങ്ങൾ.",
    color: "sand",
    tags: ["Classroom-led", "Teacher-specific"],
    tagsMl: ["ക്ലാസ്സ്റൂം അധിഷ്ഠിതം", "ടീച്ചർ-സ്പെസിഫിക്"],
    topics: []
  }
];

export const allTopics = modules.flatMap((module) =>
  module.topics.map((topic) => ({ ...topic, moduleId: module.id }))
);

export const syllabusSources = [
  {
    label: "Module 1 · Introduction & developments",
    labelMl: "മൊഡ്യൂൾ 1 · ആമുഖവും വികാസങ്ങളും",
    url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-10-28_19-27-51-40DFdSgOkgVQsfU4xmznDyrROTHnFQ.jpg"
  },
  {
    label: "Module 1–2 · Marketing mix & STP",
    labelMl: "മൊഡ്യൂൾ 1–2 · മാർക്കറ്റിംഗ് മിക്സും STP-യും",
    url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-10-28_19-27-55-9qylUxmFutmjFsJ4vRNlOczTiH9ep9.jpg"
  },
  {
    label: "Module 2 · Products & field study",
    labelMl: "മൊഡ്യൂൾ 2 · ഉൽപ്പന്നങ്ങളും ഫീൽഡ് സ്റ്റഡിയും",
    url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-10-28_19-28-15-0NIcHugf7qBX6MkRTRRJcdnFkOK11D.jpg"
  },
  {
    label: "Module 2 · Practical activities (detail)",
    labelMl: "മൊഡ്യൂൾ 2 · പ്രാക്ടിക്കൽ പ്രവർത്തനങ്ങൾ",
    url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-10-28_19-27-59-lsvlTG6dvg5TKjA0LDRztV2FRIHWFm.jpg"
  },
  {
    label: "Module 3 · Brand, pricing & distribution",
    labelMl: "മൊഡ്യൂൾ 3 · ബ്രാൻഡ്, വില, വിതരണം",
    url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-10-28_19-28-03-0PDjOzN6cqWbaJFZDyw1lVZl6mrWGm.jpg"
  },
  {
    label: "Module 4–5 · Promotion & teacher-specific",
    labelMl: "മൊഡ്യൂൾ 4–5 · പ്രൊമോഷനും ടീച്ചർ-സ്പെസിഫിക്കും",
    url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-10-28_19-28-10-6Em0Gy7yUrTGvUzyxUWcboi1hNU6XV.jpg"
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    question: "Marketing-ന്റെ പ്രധാന ശ്രദ്ധ എന്തിലാണ്?",
    questionEn: "What is the primary focus of marketing?",
    options: [
      "നിലവിലുള്ള stock വിറ്റുതീർക്കൽ",
      "ഉപഭോക്താവിന്റെ ആവശ്യവും മൂല്യവും",
      "പരസ്യം മാത്രം",
      "വില കുറയ്ക്കൽ മാത്രം"
    ],
    optionsEn: [
      "Clearing existing factory stock",
      "Customer needs and value creation",
      "Advertising alone",
      "Lowering prices only"
    ],
    answer: 1,
    explanation:
      "Marketing ഉപഭോക്തൃ ആവശ്യത്തിൽ നിന്ന് ആരംഭിച്ച് മൂല്യവും സംതൃപ്തിയും ദീർഘകാല ബന്ധവും സൃഷ്ടിക്കുന്നു.",
    explanationEn:
      "Marketing starts with customer needs and builds value, satisfaction, and long-term relationships.",
    topic: "1.1"
  },
  {
    question: "താഴെപ്പറയുന്നതിൽ macro environment ഘടകം ഏതാണ്?",
    questionEn: "Which of the following is a macro environment factor?",
    options: ["Supplier", "Retailer", "സാമ്പത്തിക സാഹചര്യം", "Competitor"],
    optionsEn: ["Supplier", "Retailer", "Economic conditions", "Competitor"],
    answer: 2,
    explanation:
      "സമ്പദ്‌വ്യവസ്ഥ വിശാലമായ macro ശക്തിയാണ്. Suppliers, retailers, competitors എന്നിവ micro ഘടകങ്ങളാണ്.",
    explanationEn:
      "Economic conditions are broad macro forces; suppliers, retailers, and competitors belong to the micro environment.",
    topic: "1.2"
  },
  {
    question: "Marketing mix-ലെ 4 Ps-ൽ ഉൾപ്പെടാത്തത്?",
    questionEn: "Which of the following is NOT one of the 4 Ps of the marketing mix?",
    options: ["Product", "Price", "Place", "Profit"],
    optionsEn: ["Product", "Price", "Place", "Profit"],
    answer: 3,
    explanation:
      "Product, Price, Place, Promotion എന്നിവയാണ് 4 Ps. Profit ഒരു business outcome ആണ്.",
    explanationEn:
      "The 4 Ps are Product, Price, Place, and Promotion. Profit is a business outcome, not a mix element.",
    topic: "1.6"
  },
  {
    question: "ജീവിതശൈലി അടിസ്ഥാനമാക്കിയ segmentation ഏതാണ്?",
    questionEn: "Segmentation based on lifestyle and values is called:",
    options: ["Geographic", "Demographic", "Psychographic", "Random"],
    optionsEn: ["Geographic", "Demographic", "Psychographic", "Random"],
    answer: 2,
    explanation:
      "Lifestyle, values, personality എന്നിവ psychographic segmentation-ന്റെ അടിസ്ഥാനങ്ങളാണ്.",
    explanationEn:
      "Lifestyle, values, and personality form the core of psychographic segmentation.",
    topic: "2.1"
  },
  {
    question: "ഒരു പ്രത്യേക ചെറിയ segment-ൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്നത്?",
    questionEn: "Focusing marketing efforts on a single small niche segment is:",
    options: [
      "Concentrated marketing",
      "Undifferentiated marketing",
      "Mass marketing",
      "Demarketing"
    ],
    optionsEn: [
      "Concentrated marketing",
      "Undifferentiated marketing",
      "Mass marketing",
      "Demarketing"
    ],
    answer: 0,
    explanation:
      "Concentrated marketing ഒരു niche segment-നെ കേന്ദ്രീകരിക്കുന്നു. വിഭവങ്ങൾ കുറവുള്ള സ്ഥാപനങ്ങൾക്ക് ഇത് അനുയോജ്യമാകാം.",
    explanationEn:
      "Concentrated marketing focuses resources on one niche segment — often effective for smaller firms.",
    topic: "2.2"
  },
  {
    question: "Product mix-ലെ width സൂചിപ്പിക്കുന്നത് എന്ത്?",
    questionEn: "What does the 'width' of a product mix refer to?",
    options: [
      "Pack-ന്റെ വീതി",
      "Product lines-ന്റെ എണ്ണം",
      "ഓരോ product-ന്റെയും variants",
      "ഒരു item-ന്റെ വില"
    ],
    optionsEn: [
      "Physical width of a package",
      "Number of different product lines",
      "Variants of each product",
      "Price of a single item"
    ],
    answer: 1,
    explanation:
      "Width = product lines-ന്റെ എണ്ണം. Depth = variants; length = മൊത്തം items.",
    explanationEn:
      "Width is the number of product lines a firm carries; depth is variants per item; length is total items.",
    topic: "2.5"
  },
  {
    question: "ഒരു brand name നൽകുന്ന അധിക മൂല്യം?",
    questionEn: "The added value a brand name gives to a product is called:",
    options: ["Brand extension", "Brand label", "Brand equity", "Product line"],
    optionsEn: ["Brand extension", "Brand label", "Brand equity", "Product line"],
    answer: 2,
    explanation:
      "Brand equity brand identity മൂലം ഉണ്ടാകുന്ന അധിക മൂല്യമാണ്. Awareness, associations, quality, loyalty എന്നിവ അതിനെ പിന്തുണയ്ക്കുന്നു.",
    explanationEn:
      "Brand equity is the added value generated by brand awareness, associations, perceived quality, and loyalty.",
    topic: "3.1"
  },
  {
    question: "കുറഞ്ഞ initial price വഴി adoption നേടുന്ന strategy?",
    questionEn: "Setting a low initial price to win rapid adoption and market share is:",
    options: [
      "Price skimming",
      "Penetration pricing",
      "Premium pricing",
      "Harvesting"
    ],
    optionsEn: [
      "Price skimming",
      "Penetration pricing",
      "Premium pricing",
      "Harvesting"
    ],
    answer: 1,
    explanation:
      "Penetration pricing കുറഞ്ഞ launch price ഉപയോഗിക്കുന്നു. Skimming ഉയർന്ന initial price-ൽ ആരംഭിക്കുന്നു.",
    explanationEn:
      "Penetration pricing uses a low launch price to build quick share; skimming starts with a high initial price.",
    topic: "3.3"
  },
  {
    question: "Producer നേരിട്ട് consumer-ന് വിൽക്കുന്ന channel?",
    questionEn: "A channel where the producer sells directly to the consumer is:",
    options: ["Zero-level", "One-level", "Two-level", "Three-level"],
    optionsEn: ["Zero-level", "One-level", "Two-level", "Three-level"],
    answer: 0,
    explanation:
      "ഇടനിലക്കാർ ഇല്ലാത്തതിനാൽ direct producer-to-consumer channel zero-level ആണ്.",
    explanationEn:
      "Because there are no intermediaries, a direct producer-to-consumer channel is called zero-level.",
    topic: "3.4"
  },
  {
    question: "Personal selling process-ലെ അവസാന ഘട്ടം?",
    questionEn: "Which is the final step in the personal selling process?",
    options: ["Prospecting", "Approach", "Presentation", "Follow-up"],
    optionsEn: ["Prospecting", "Approach", "Presentation", "Follow-up"],
    answer: 3,
    explanation:
      "വിൽപ്പനയ്ക്ക് ശേഷമുള്ള follow-up satisfaction പരിശോധിക്കാനും support നൽകാനും ബന്ധം നിലനിർത്താനും സഹായിക്കുന്നു.",
    explanationEn:
      "Follow-up after closing confirms customer satisfaction, provides support, and builds repeat relationships.",
    topic: "4.1"
  },
  {
    question: "ASCI എന്താണ്?",
    questionEn: "What is ASCI (Advertising Standards Council of India)?",
    options: [
      "ഒരു സർക്കാർ കോടതി",
      "ഒരു voluntary self-regulatory body",
      "ഒരു advertising agency",
      "ഒരു stock exchange"
    ],
    optionsEn: [
      "A government court",
      "A voluntary self-regulatory body",
      "An advertising agency",
      "A stock exchange"
    ],
    answer: 1,
    explanation:
      "Advertising Standards Council of India advertising standards പിന്തുണയ്ക്കുന്ന voluntary self-regulatory body ആണ്; സർക്കാർ regulator അല്ല.",
    explanationEn:
      "ASCI is a voluntary self-regulatory industry body promoting ethical advertising standards, not a government court.",
    topic: "4.2"
  },
  {
    question: "Free samples ഏത് തരത്തിലുള്ള sales promotion ആണ്?",
    questionEn: "Free product samples fall under which type of sales promotion?",
    options: [
      "Dealer promotion",
      "Sales-force promotion",
      "Consumer promotion",
      "Publicity മാത്രം"
    ],
    optionsEn: [
      "Dealer promotion",
      "Sales-force promotion",
      "Consumer promotion",
      "Publicity only"
    ],
    answer: 2,
    explanation:
      "Free samples ഉപഭോക്താവിനെ ഉൽപ്പന്നം പരീക്ഷിക്കാൻ പ്രേരിപ്പിക്കുന്ന consumer promotion ആണ്.",
    explanationEn:
      "Free samples encourage end buyers to try a product, making them a classic consumer promotion tool.",
    topic: "4.3"
  }
];
