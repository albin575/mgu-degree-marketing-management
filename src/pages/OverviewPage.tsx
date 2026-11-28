import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  BookOpen,
  Boxes,
  Check,
  CheckCheck,
  Clock3,
  GraduationCap,
  Lightbulb,
  Megaphone,
  MousePointer2,
  Sparkles,
  Star,
  Target,
  Zap
} from "lucide-react";
import { modules, type CourseModule } from "../data/courseContent";
import { useLanguage } from "../context/LanguageContext";

const moduleIcons = [BookOpen, Target, Boxes, Megaphone, GraduationCap];

export function ModuleCard({ module }: { module: CourseModule }) {
  const { lang, pick } = useLanguage();
  const Icon = moduleIcons[module.id - 1];
  const tags = pick(module.tags, module.tagsMl);

  return (
    <Link to={`/modules/${module.id}`} className={`module-card ${module.color}`}>
      <div className="module-card-top">
        <span className="module-icon">
          <Icon size={23} strokeWidth={1.6} />
        </span>
        <span className="module-label">
          {pick(`MODULE 0${module.id}`, `മൊഡ്യൂൾ 0${module.id}`)}
        </span>
        <ArrowUpRight className="card-arrow" size={20} />
      </div>
      <h3>{pick(module.shortTitle, module.shortTitleMl)}</h3>
      <p className="module-malayalam" lang={lang === "ml" ? "en" : "ml"}>
        {pick(module.malayalam, module.shortTitle)}
      </p>
      <p className="module-description">{pick(module.description, module.descriptionMl)}</p>
      <div className="module-tags">
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="module-card-bottom">
        <span>
          <BookOpen size={13} />
          {module.topics.length
            ? pick(
                `${module.topics.length} syllabus units`,
                `${module.topics.length} സിലബസ് യൂണിറ്റുകൾ`
              )
            : pick("Topics set by your teacher", "അധ്യാപകൻ നിർദ്ദേശിക്കുന്നവ")}
        </span>
        <span>
          {module.topics.length
            ? pick("Explore notes", "നോട്ടുകൾ വായിക്കാം")
            : pick("View details", "വിശദാംശങ്ങൾ")}
          <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

export function OverviewPage() {
  const { pick } = useLanguage();

  return (
    <div className="overview page-enter">
      <section className="welcome">
        <div>
          <p className="eyebrow">
            {pick("YOUR NEXT AHA MOMENT STARTS HERE", "നിങ്ങളുടെ പുതിയ പഠനയാത്ര ഇവിടെ തുടങ്ങുന്നു")}
          </p>
          <h1>
            {pick("Hey, future marketer", "ഹായ്, ഭാവി മാർക്കറ്റർ")}
            <Asterisk className="greeting-spark" size={30} aria-hidden="true" />
          </h1>
          <p lang="ml">
            {pick(
              "Big concepts. Clear English & simple Malayalam. Exam prep made lighter.",
              "വലിയ concepts. ലളിതമായ മലയാളവും ഇംഗ്ലീഷും. പഠനം ഇനി easy."
            )}
          </p>
        </div>
        <span className="syllabus-pill">
          <span />{" "}
          {pick(
            "Based on your MG University syllabus",
            "MG യൂണിവേഴ്സിറ്റി സിലബസ് അടിസ്ഥാനമാക്കിയത്"
          )}
        </span>
      </section>

      <section className="hero">
        <div className="hero-copy">
          <span className="hero-kicker">
            <Star size={11} aria-hidden="true" />{" "}
            {pick("YOUR MARKETING ERA STARTS NOW", "നിങ്ങളുടെ മാർക്കറ്റിംഗ് പഠനം ഇപ്പോൾ തുടങ്ങാം")}
          </span>
          <h2>
            {pick(
              <>
                Marketing,
                <br />
                but make it <span>easy.</span>
              </>,
              <>
                മാർക്കറ്റിംഗ്,
                <br />
                ഇനി <span>എളുപ്പത്തിൽ.</span>
              </>
            )}
          </h2>
          <p>
            {pick(
              <>
                Learn with real clarity in English & Malayalam.
                <br />
                Structured notes, everyday examples & less exam stress.
              </>,
              <>
                മനസ്സിലാക്കി പഠിക്കാം, മലയാളത്തിലും ഇംഗ്ലീഷിലും.
                <br />
                Notes, real-life examples &amp; കുറഞ്ഞ പരീക്ഷാ സമ്മർദ്ദം.
              </>
            )}
          </p>
          <div className="hero-actions">
            <Link to="/modules/1" className="primary-link">
              {pick("Let's start learning", "പഠനം തുടങ്ങാം")} <ArrowUpRight size={18} />
            </Link>
            <Link to="/syllabus" className="text-link">
              {pick("Explore syllabus", "സിലബസ് കാണുക")} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="hero-reassurance">
            <Check size={13} /> {pick("English & Malayalam", "ഇംഗ്ലീഷും മലയാളവും")} <span />{" "}
            {pick("Syllabus-aligned", "സിലബസ് അനുസരിച്ച്")} <span />{" "}
            {pick("Zero overwhelm", "സമ്മർദ്ദമില്ലാതെ")}
          </div>
        </div>

        <div className="hero-art">
          <img
            src="/images/marketing-hero.png"
            alt="Playful green megaphone with floating stars, a speech bubble and a marketing chart"
            className="hero-image"
          />
          <span className="art-sticker sticker-top">
            <Sparkles size={15} /> {pick("Big ideas. Simple notes.", "വലിയ ആശയങ്ങൾ. ലളിതമായ നോട്ടുകൾ.")}
          </span>
          <span className="art-sticker sticker-bottom">
            <MousePointer2 size={16} /> {pick("Your academic comeback.", "വിജയത്തിലേക്കുള്ള പഠനം.")}
          </span>
        </div>
      </section>

      <section className="stats-strip" aria-label={pick("Course at a glance", "കോഴ്സ് സംഗ്രഹം")}>
        <div>
          <span className="stat-icon sage">
            <BookOpen size={21} />
          </span>
          <span>
            <strong>
              05 <small>{pick("modules", "മൊഡ്യൂളുകൾ")}</small>
            </strong>
            <p>{pick("A clear learning path", "വ്യക്തമായ പഠനപാത")}</p>
          </span>
        </div>
        <div>
          <span className="stat-icon peach">
            <Boxes size={21} />
          </span>
          <span>
            <strong>
              26 <small>{pick("syllabus units", "യൂണിറ്റുകൾ")}</small>
            </strong>
            <p>{pick("Concepts to case studies", "ആശയങ്ങൾ മുതൽ കേസ് പഠനം വരെ")}</p>
          </span>
        </div>
        <div>
          <span className="stat-icon lavender language-stat">അ</span>
          <span>
            <strong>
              {pick("EN + മലയാളം", "മലയാളം + EN")} <small>{pick("bilingual", "ദ്വിഭാഷ")}</small>
            </strong>
            <p>{pick("Switch anytime", "ഏത് സമയത്തും മാറ്റാം")}</p>
          </span>
        </div>
        <div>
          <span className="stat-icon blue">
            <CheckCheck size={22} />
          </span>
          <span>
            <strong>
              {pick("Exam", "പരീക്ഷയ്ക്ക്")} <small>{pick("friendly", "അനുയോജ്യം")}</small>
            </strong>
            <p>{pick("Understand. Revise. Repeat.", "മനസ്സിലാക്കുക. ആവർത്തിക്കുക.")}</p>
          </span>
        </div>
      </section>

      <div className="learning-layout">
        <section id="modules" className="modules-section">
          <div className="section-heading">
            <div>
              <div className="section-eyebrow">
                <span /> {pick("THE MAIN CHARACTER: YOUR SYLLABUS", "നിങ്ങളുടെ സിലബസ്")}
              </div>
              <h2>{pick("One module at a time.", "ഒരു സമയം ഒരു മൊഡ്യൂൾ.")}</h2>
              <p>{pick("No rabbit holes. Just what you need to know.", "ആവശ്യമുള്ള കാര്യങ്ങൾ മാത്രം വ്യക്തമായി.")}</p>
            </div>
            <Link to="/modules" className="all-modules">
              {pick("All modules", "എല്ലാ മൊഡ്യൂളുകളും")} <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="module-grid">
            {modules.slice(0, 4).map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>

          <Link className="teacher-module" to="/modules/5">
            <span className="teacher-icon">
              <GraduationCap size={21} />
            </span>
            <div>
              <span className="eyebrow">{pick("MODULE 05", "മൊഡ്യൂൾ 05")}</span>
              <h3>{pick("A little extra, from your teacher", "അധ്യാപകൻ നിർദ്ദേശിക്കുന്ന പഠനഭാഗം")}</h3>
              <p>
                {pick(
                  "Teacher-specific topics · Follow your classroom guidance",
                  "ടീച്ചർ-സ്പെസിഫിക് വിഷയങ്ങൾ · ക്ലാസ്സ് നിർദ്ദേശങ്ങൾ പിന്തുടരുക"
                )}
              </p>
            </div>
            <ArrowUpRight size={20} />
          </Link>
        </section>

        <aside className="study-rail">
          <section className="daily-card">
            <span className="rail-kicker">
              <Lightbulb size={16} /> {pick("THE DAILY AHA", "ഇന്നത്തെ ആശയം")}
            </span>
            <div className="quote-mark">“</div>
            <h3>
              {pick(
                <>
                  Marketing isn&apos;t
                  <br />
                  just selling.
                  <br />
                  <span>It&apos;s understanding.</span>
                </>,
                <>
                  മാർക്കറ്റിംഗ്
                  <br />
                  വിൽപ്പന മാത്രമല്ല.
                  <br />
                  <span>മനസ്സിലാക്കലാണ്.</span>
                </>
              )}
            </h3>
            <p>
              {pick(
                "Great marketing begins by truly understanding what people need and value.",
                "ആളുകൾക്ക് എന്താണ് വേണ്ടതെന്ന് മനസ്സിലാക്കുന്നതാണ് നല്ല മാർക്കറ്റിങ്ങിന്റെ തുടക്കം."
              )}
            </p>
            <div className="daily-bottom">
              <span>{pick("01 / THE FUNDAMENTALS", "01 / അടിസ്ഥാനങ്ങൾ")}</span>
              <Link to="/modules/1?topic=1.1" aria-label={pick("Read about marketing fundamentals", "മാർക്കറ്റിംഗ് അടിസ്ഥാനങ്ങൾ വായിക്കുക")}>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </section>

          <section className="revision-promo">
            <div className="revision-icon">
              <Zap size={23} />
            </div>
            <span className="rail-kicker">{pick("SHORT ON TIME?", "സമയം കുറവാണോ?")}</span>
            <h3>
              {pick(
                <>
                  Big revision.
                  <br />
                  Small bites.
                </>,
                <>
                  വലിയ റിവിഷൻ.
                  <br />
                  ചെറിയ കാർഡുകളിൽ.
                </>
              )}
            </h3>
            <p>
              {pick(
                <>
                  Flip through key concepts.
                  <br />
                  Make the important stuff stick.
                </>,
                <>
                  പ്രധാന ആശയങ്ങൾ മറിച്ചുനോക്കൂ.
                  <br />
                  എളുപ്പത്തിൽ ഓർത്തുവെയ്ക്കാം.
                </>
              )}
            </p>
            <Link to="/revision">
              {pick("Quick revision", "വേഗത്തിലുള്ള റിവിഷൻ")} <ArrowRight size={16} />
            </Link>
            <Asterisk className="revision-star" size={62} strokeWidth={1.5} aria-hidden="true" />
          </section>

          <section className="quiz-promo">
            <span className="quiz-promo-icon">
              <Target size={21} />
            </span>
            <div>
              <h3>{pick("Think you got it?", "പഠിച്ചത് ഉറപ്പിക്കണോ?")}</h3>
              <p>{pick("Give your brain a quick check.", "ഒരു ചെറിയ ക്വിസ് ചെയ്തു നോക്കാം.")}</p>
              <Link to="/quiz">
                {pick("Take a practice quiz", "പരിശീലന ക്വിസ് തുടങ്ങുക")} <ArrowUpRight size={14} />
              </Link>
            </div>
          </section>

          <div className="rail-footnote">
            <Clock3 size={14} />
            <span>{pick("Your pace. Your space. No pressure.", "നിങ്ങളുടെ വേഗതയിൽ. സമ്മർദ്ദമില്ലാതെ.")}</span>
          </div>
        </aside>
      </div>

      <div className="bottom-message">
        <Sparkles size={18} />
        <p>
          {pick(
            <>
              Not another boring study session. <strong>This is your marketing era.</strong>
            </>,
            <>
              ബോറടിപ്പിക്കുന്ന പഠനമല്ല. <strong>ഇത് നിങ്ങളുടെ മാർക്കറ്റിംഗ് പഠനകാലം.</strong>
            </>
          )}
        </p>
        <a href="#main-content" aria-label={pick("Back to top", "മുകളിലേക്ക് പോകുക")}>
          <ArrowDown size={17} />
        </a>
      </div>
    </div>
  );
}
