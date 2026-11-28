import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  GraduationCap,
  Lightbulb,
  List,
  PencilLine,
  Printer,
  Sparkles
} from "lucide-react";
import { allTopics, modules, type Topic } from "../data/courseContent";
import { useLanguage } from "../context/LanguageContext";

export function ModuleReaderPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { lang, pick } = useLanguage();

  const module = modules.find((item) => String(item.id) === id);

  if (!module) {
    return (
      <div className="teacher-empty page-enter">
        <div className="teacher-empty-icon">
          <BookOpen size={40} />
        </div>
        <p className="eyebrow">{pick("MODULE NOT FOUND", "മൊഡ്യൂൾ കണ്ടെത്തിയില്ല")}</p>
        <h1>{pick("We couldn't find that module.", "ഈ മൊഡ്യൂൾ കണ്ടെത്താനായില്ല.")}</h1>
        <Link to="/modules" className="primary-link" style={{ marginTop: "24px" }}>
          <ArrowLeft size={16} /> {pick("Back to all modules", "എല്ലാ മൊഡ്യൂളുകളിലേക്കും")}
        </Link>
      </div>
    );
  }

  const topicId = searchParams.get("topic");
  const topic = topicId
    ? module.topics.find((item) => item.id === topicId)
    : module.topics[0];

  if (!topic) {
    return (
      <div className="teacher-empty page-enter">
        <div className="teacher-empty-icon">
          <GraduationCap size={40} />
        </div>
        <p className="eyebrow">
          {pick("MODULE 05 · TEACHER-SPECIFIC", "മൊഡ്യൂൾ 05 · ടീച്ചർ-സ്പെസിഫിക്")}
        </p>
        <h1>{pick("A little extra, from your teacher.", "അധ്യാപകൻ നിർദ്ദേശിക്കുന്ന പഠനഭാഗം.")}</h1>
        <h2 lang="ml">{pick("നിങ്ങളുടെ ക്ലാസിനുള്ള പ്രത്യേക പഠനഭാഗം", "Your classroom-specific study unit")}</h2>
        <p className="teacher-desc">
          {pick(
            'In the supplied syllabus, Module 5 is listed as "Teacher Specific Module" with no fixed textbook topics. Collect the topics, classroom notes, and assignment guidelines prescribed by your teacher.',
            'നൽകിയ syllabus-ൽ Module 5 “Teacher Specific Module” എന്നാണ് രേഖപ്പെടുത്തിയിരിക്കുന്നത്. പ്രത്യേക topics നൽകിയിട്ടില്ല. അധ്യാപകൻ നിർദ്ദേശിക്കുന്ന വിഷയങ്ങൾ, class notes, assignments എന്നിവയാണ് ഈ ഭാഗത്തിനായി പഠിക്കേണ്ടത്.'
          )}
        </p>
        <div className="teacher-checklist">
          <p>
            <Check size={17} />{" "}
            {pick(
              "Ask your teacher for the prescribed topics",
              "നിർദ്ദേശിച്ച topics അധ്യാപകനോട് ചോദിച്ചറിയുക"
            )}
          </p>
          <p>
            <Check size={17} />{" "}
            {pick(
              "Collect classroom notes and assignment guidelines",
              "ക്ലാസ്സ് നോട്ടുകളും അസൈൻമെന്റ് നിർദ്ദേശങ്ങളും ശേഖരിക്കുക"
            )}
          </p>
          <p>
            <Check size={17} />{" "}
            {pick(
              "Confirm the assessment expectations with your teacher",
              "പരീക്ഷാ/അസസ്സ്മെന്റ് രീതി അധ്യാപകനുമായി ഉറപ്പാക്കുക"
            )}
          </p>
        </div>
        <Link to="/modules" className="primary-link">
          <ArrowLeft size={16} /> {pick("Explore the other modules", "മറ്റു മൊഡ്യൂളുകൾ കാണുക")}
        </Link>
        <p className="content-disclaimer">
          {pick(
            "We haven't invented topics for this module.",
            "ഈ മൊഡ്യൂളിനായി കൃത്രിമ topics സൃഷ്ടിച്ചിട്ടില്ല."
          )}
        </p>
      </div>
    );
  }

  const current = allTopics.findIndex((item) => item.id === topic.id);
  const previous = allTopics[current - 1];
  const next = allTopics[current + 1];
  const linkTo = (item: Topic) => `/modules/${item.id.split(".")[0]}?topic=${item.id}`;

  const points = pick(topic.pointsEn, topic.points);
  const intro = pick(topic.introEn, topic.intro);
  const example = pick(topic.exampleEn, topic.example);
  const question = pick(topic.questionEn, topic.question);

  return (
    <div className="reader page-enter">
      <div className="reader-breadcrumb">
        <Link to="/modules">{pick("Study modules", "പഠന മൊഡ്യൂളുകൾ")}</Link>
        <ChevronRight size={13} />
        <span>{pick(`Module ${module.id}`, `മൊഡ്യൂൾ ${module.id}`)}</span>
        <ChevronRight size={13} />
        <span>{pick(`Unit ${topic.id}`, `യൂണിറ്റ് ${topic.id}`)}</span>
      </div>

      <div className={`reader-banner ${module.color}`}>
        <span className="reader-banner-icon">
          <BookOpen size={27} />
        </span>
        <div>
          <p className="eyebrow">
            {pick(
              `MODULE 0${module.id} · ${module.topics.length} UNITS`,
              `മൊഡ്യൂൾ 0${module.id} · ${module.topics.length} യൂണിറ്റുകൾ`
            )}
          </p>
          <h1>{pick(module.title, module.titleMl)}</h1>
        </div>
        <Link to="/revision" className="text-link">
          {pick("Revise", "റിവിഷൻ")} <Sparkles size={16} />
        </Link>
      </div>

      <div className="reader-layout">
        <aside className="reader-toc">
          <div className="toc-label">
            <List size={16} /> {pick("IN THIS MODULE", "ഈ മൊഡ്യൂളിൽ")}
          </div>
          <nav aria-label={pick("Module topics", "മൊഡ്യൂൾ ടോപ്പിക്കുകൾ")}>
            {module.topics.map((item) => (
              <Link
                key={item.id}
                to={linkTo(item)}
                className={item.id === topic.id ? "active" : ""}
                aria-current={item.id === topic.id ? "page" : undefined}
              >
                <span>{item.id}</span>
                <span>
                  {pick(item.title, item.malayalam)}
                  {item.practical && <small>{pick("PRACTICAL", "പ്രാക്ടിക്കൽ")}</small>}
                </span>
                {item.id === topic.id && <ChevronRight size={14} />}
              </Link>
            ))}
          </nav>
          <div className="toc-note">
            <Lightbulb size={20} />
            <p>
              {pick(
                <>
                  Read to understand.
                  <br />
                  Then explain it in your own words.
                </>,
                <>
                  മനസ്സിലാക്കി വായിക്കുക.
                  <br />
                  സ്വന്തം വാക്കുകളിൽ പറയൂ.
                </>
              )}
            </p>
          </div>
        </aside>

        <article className="note-article">
          <div className="note-meta">
            <span>{pick(`UNIT ${topic.id}`, `യൂണിറ്റ് ${topic.id}`)}</span>
            <span>
              {topic.practical
                ? pick("PRACTICAL GUIDE", "പ്രാക്ടിക്കൽ ഗൈഡ്")
                : pick("DETAILED NOTES", "വിശദമായ നോട്ടുകൾ")}
            </span>
            <button type="button" className="print-button" onClick={() => window.print()}>
              <Printer size={15} /> {pick("Print / Save PDF", "പ്രിന്റ് / PDF")}
            </button>
          </div>

          <h2>{pick(topic.title, topic.malayalam)}</h2>
          <h3 className="note-malayalam-title" lang={lang === "ml" ? "en" : "ml"}>
            {pick(topic.malayalam, topic.title)}
          </h3>

          <div className="note-intro">{intro}</div>

          <div className="note-sections">
            {points.map((point, index) => {
              const separator = point.indexOf(" — ");
              return (
                <section key={point}>
                  <div className="note-section-title">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>
                      {separator >= 0
                        ? point.slice(0, separator)
                        : pick(`Key point ${index + 1}`, `പ്രധാന ആശയം ${index + 1}`)}
                    </h3>
                  </div>
                  <p>{separator >= 0 ? point.slice(separator + 3) : point}</p>
                </section>
              );
            })}
          </div>

          <section className="example-callout">
            <div className="callout-label">
              <Lightbulb size={18} /> {pick("LET'S MAKE IT REAL", "ഉദാഹരണത്തിലൂടെ പഠിക്കാം")}
            </div>
            <h3>{pick("Everyday example", "ഒരു ഉദാഹരണം നോക്കാം")}</h3>
            <p>{example}</p>
            <small>
              {pick(
                "Illustrative learning example · not a verified company case study",
                "പഠനത്തിനായുള്ള ലളിതമായ ഉദാഹരണം · ഒരു കമ്പനിയുടെ ഔദ്യോഗിക കേസ് സ്റ്റഡിയല്ല"
              )}
            </small>
          </section>

          <section className="exam-callout">
            <div className="callout-label">
              <PencilLine size={17} /> {pick("PRACTICE QUESTION", "പരിശീലന ചോദ്യം")}
            </div>
            <p>{question}</p>
            <small>
              {pick(
                "Practice prompt based on this topic, not a past-paper prediction.",
                "ഈ പാഠഭാഗത്തെ ആസ്പദമാക്കിയുള്ള പരിശീലന ചോദ്യം."
              )}
            </small>
            <details>
              <summary>
                {pick("How to structure your answer", "ഉത്തരം എങ്ങനെ എഴുതാം")} <ChevronRight size={14} />
              </summary>
              <p>
                {pick(
                  "Start by defining the core concept clearly. Explain the numbered key points above using clear subheadings, illustrate with a relatable example, and add a brief conclusion. For comparison questions, use a neat table; for practical tasks, follow objectives, method, findings, and suggestions.",
                  "ആദ്യം ആശയം നിർവചിക്കുക. തുടർന്ന് മുകളിലെ പ്രധാന points വ്യക്തമായ headings ഉപയോഗിച്ച് വിശദീകരിക്കുക. അനുയോജ്യമായ ഉദാഹരണം ചേർത്ത് ചെറിയ conclusion എഴുതുക. Compare ചെയ്യാൻ ചോദിച്ചാൽ വ്യത്യാസങ്ങൾ പട്ടികയാക്കാം. Practical question ആണെങ്കിൽ objectives, method, findings, suggestions എന്ന ക്രമം ഉപയോഗിക്കുക."
                )}
              </p>
            </details>
          </section>

          <div className="note-navigation">
            {previous ? (
              <Link to={linkTo(previous)}>
                <ArrowLeft size={17} />
                <span>
                  <small>{pick("PREVIOUS UNIT", "മുമ്പത്തെ യൂണിറ്റ്")}</small>
                  {pick(previous.title, previous.malayalam)}
                </span>
              </Link>
            ) : (
              <Link to="/modules">
                <ArrowLeft size={17} />
                <span>{pick("All modules", "എല്ലാ മൊഡ്യൂളുകളും")}</span>
              </Link>
            )}

            {next ? (
              <Link to={linkTo(next)}>
                <span>
                  <small>{pick("NEXT UNIT", "അടുത്ത യൂണിറ്റ്")}</small>
                  {pick(next.title, next.malayalam)}
                </span>
                <ArrowRight size={17} />
              </Link>
            ) : (
              <Link to="/quiz">
                <span>{pick("Put it into practice", "ക്വിസ് ചെയ്തു നോക്കാം")}</span>
                <ArrowUpRight size={17} />
              </Link>
            )}
          </div>

          <p className="content-disclaimer">
            {pick(
              "Independent educational notes based on the uploaded syllabus. Use alongside prescribed texts and your teacher's guidance.",
              "സിലബസിനെ ആസ്പദമാക്കിയുള്ള സ്വതന്ത്ര പഠന കുറിപ്പുകൾ. പാഠപുസ്തകങ്ങൾക്കും അധ്യാപക നിർദ്ദേശങ്ങൾക്കുമൊപ്പം ഉപയോഗിക്കുക."
            )}
          </p>
        </article>
      </div>
    </div>
  );
}
