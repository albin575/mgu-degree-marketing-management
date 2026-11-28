import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, FileImage, Info } from "lucide-react";
import { modules, syllabusSources } from "../data/courseContent";
import { useLanguage } from "../context/LanguageContext";

export function SyllabusPage() {
  const { lang, pick } = useLanguage();

  return (
    <div className="syllabus-page page-enter">
      <div className="page-heading">
        <p className="eyebrow">{pick("THE SOURCE OF YOUR STUDY PLAN", "പഠന പദ്ധതിയുടെ ഉറവിടം")}</p>
        <h1>{pick("The syllabus. Nothing mysterious.", "സിലബസ്. എല്ലാം വ്യക്തമായി.")}</h1>
        <p>
          {pick(
            "Your complete Marketing Management study roadmap in both English and Malayalam.",
            "നിങ്ങൾ നൽകിയ ചിത്രങ്ങളിലെ topics അടിസ്ഥാനമാക്കിയ പഠനപാത."
          )}
        </p>
      </div>

      <div className="syllabus-notice">
        <Info size={21} />
        <p>
          {pick(
            "These independent notes follow the Marketing Management syllabus in your six uploaded images. This site is not affiliated with MG University. The images do not establish a course code or regulation year; confirm those with your college.",
            "നിങ്ങൾ നൽകിയ ആറ് സിലബസ് ചിത്രങ്ങളെ അടിസ്ഥാനമാക്കിയുള്ള സ്വതന്ത്ര പഠന കുറിപ്പുകളാണിവ. ഇത് MG യൂണിവേഴ്സിറ്റിയുടെ ഔദ്യോഗിക വെബ്‌സൈറ്റല്ല; കോഴ്സ് കോഡും റെഗുലേഷൻ വർഷവും കോളേജുമായി ഉറപ്പാക്കുക."
          )}
        </p>
      </div>

      <div className="syllabus-list">
        {modules.map((module) => (
          <details key={module.id} open={module.id === 1}>
            <summary>
              <span className={`syllabus-number ${module.color}`}>0{module.id}</span>
              <span>
                <strong>{pick(module.title, module.titleMl)}</strong>
                <small>
                  {module.topics.length
                    ? pick(
                        `${module.topics.length} syllabus units · English & Malayalam notes included`,
                        `${module.topics.length} സിലബസ് യൂണിറ്റുകൾ · മലയാളവും ഇംഗ്ലീഷും നോട്ടുകൾ`
                      )
                    : pick(
                        "Teacher-specific · No topics prescribed in the uploaded images",
                        "ടീച്ചർ-സ്പെസിഫിക് · ചിത്രങ്ങളിൽ പ്രത്യേക topics നൽകിയിട്ടില്ല"
                      )}
                </small>
              </span>
              <span className="syllabus-expand">+</span>
            </summary>

            <div className="syllabus-topics">
              {module.topics.length ? (
                module.topics.map((topic) => (
                  <Link key={topic.id} to={`/modules/${module.id}?topic=${topic.id}`}>
                    <span>{topic.id}</span>
                    <span>
                      {pick(topic.title, topic.malayalam)}
                      <small lang={lang === "ml" ? "en" : "ml"}>
                        {pick(topic.malayalam, topic.title)}
                      </small>
                    </span>
                    {topic.practical && (
                      <span className="practical-tag">{pick("Practical", "പ്രാക്ടിക്കൽ")}</span>
                    )}
                    <ArrowUpRight size={16} />
                  </Link>
                ))
              ) : (
                <p>
                  {pick(
                    "Collect the prescribed topics, readings, and assignments directly from your teacher. We have not fabricated unprescribed topics here.",
                    "ഈ module-ന്റെ topics, readings, assignments എന്നിവ അധ്യാപകനിൽ നിന്ന് ശേഖരിക്കുക. നൽകിയിട്ടില്ലാത്ത പഠനഭാഗങ്ങൾ ഇവിടെ സൃഷ്ടിച്ചിട്ടില്ല."
                  )}
                </p>
              )}
            </div>
          </details>
        ))}
      </div>

      <section className="source-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{pick("YOUR ORIGINAL REFERENCES", "നിങ്ങളുടെ സിലബസ് പേജുകൾ")}</p>
            <h2>{pick("From the pages you shared.", "നൽകിയ സിലബസ് ചിത്രങ്ങളിൽ നിന്ന്.")}</h2>
          </div>
          <BookOpen size={22} />
        </div>
        <div className="source-grid">
          {syllabusSources.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
              <FileImage size={22} />
              <span>
                {pick(source.label, source.labelMl)}
                <small>{pick("View original syllabus image", "യഥാർത്ഥ സിലബസ് ചിത്രം കാണുക")}</small>
              </span>
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
